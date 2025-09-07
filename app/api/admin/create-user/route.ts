// app/api/admin/create-user/route.ts
import { createClient } from '@supabase/supabase-js';
import { NextRequest, NextResponse } from 'next/server';

// Create admin client with service role key
const supabaseAdmin = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.SUPABASE_SERVICE_ROLE_KEY!,
  {
    auth: {
      autoRefreshToken: false,
      persistSession: false
    }
  }
);

export async function POST(request: NextRequest) {
  try {
    console.log('🔍 Starting user creation process...');
    
    // Verify the requesting user is an admin
    const authHeader = request.headers.get('authorization');
    if (!authHeader) {
      console.log('❌ No authorization header found');
      return NextResponse.json({ error: 'No authorization header' }, { status: 401 });
    }

    // Extract token from "Bearer <token>"
    const token = authHeader.replace('Bearer ', '');
    console.log('🔑 Token extracted:', token.substring(0, 20) + '...');
    
    // Verify the session and get user
    const { data: { user }, error: authError } = await supabaseAdmin.auth.getUser(token);
    
    if (authError) {
      console.log('❌ Auth error:', authError);
      return NextResponse.json({ error: 'Invalid token' }, { status: 401 });
    }
    
    if (!user) {
      console.log('❌ No user found');
      return NextResponse.json({ error: 'Invalid token' }, { status: 401 });
    }

    console.log('✅ User authenticated:', user.id, user.email);

    // Check if requesting user is admin
    console.log('🔍 Checking user role for user ID:', user.id);
    
    const { data: profile, error: profileError } = await supabaseAdmin
      .from('users')
      .select('role')
      .eq('auth_id', user.id)
      .single();

    console.log('📊 Profile query result:', { profile, profileError });

    if (profileError) {
      console.log('❌ Profile error:', profileError);
      return NextResponse.json({ 
        error: 'User profile not found',
        details: profileError.message 
      }, { status: 403 });
    }

    if (profile?.role !== 'ADMIN') {
      console.log('❌ User role check failed. Role:', profile?.role);
      return NextResponse.json({ 
        error: 'Admin privileges required',
        userRole: profile?.role 
      }, { status: 403 });
    }

    console.log('✅ Admin privileges confirmed');

    // Parse request body
    const { email, password, firstName, lastName, role } = await request.json();
    console.log('📝 Creating user with email:', email, 'role:', role);

    // Normalize email to lowercase for consistent checking
    const normalizedEmail = email.toLowerCase().trim();
    console.log('📧 Normalized email:', normalizedEmail);

    // Check if user already exists in users table (case-insensitive)
    console.log('🔍 Checking if email exists in users table (case-insensitive)...');
    const { data: existingUsers, error: checkError } = await supabaseAdmin
      .from('users')
      .select('id, email, role, created_at')
      .ilike('email', normalizedEmail); // Case-insensitive check

    if (checkError) {
      console.log('❌ Error checking existing user in users table:', checkError);
      return NextResponse.json({ error: 'Error checking user existence' }, { status: 500 });
    }

    console.log('📊 Found existing users with similar email:', existingUsers);

    if (existingUsers && existingUsers.length > 0) {
      console.log('❌ User already exists in users table:', existingUsers[0]);
      return NextResponse.json({ 
        error: `User with email "${email}" already exists in users table`,
        existingUser: existingUsers[0] 
      }, { status: 400 });
    }

    // Also check with exact match
    const { data: exactMatch, error: exactError } = await supabaseAdmin
      .from('users')
      .select('id, email')
      .eq('email', email)
      .maybeSingle();

    if (exactError) {
      console.log('❌ Error in exact email check:', exactError);
    } else if (exactMatch) {
      console.log('❌ Found exact email match:', exactMatch);
      return NextResponse.json({ 
        error: `User with exact email "${email}" already exists` 
      }, { status: 400 });
    }

    console.log('✅ Email not found in users table, checking auth.users...');

    // Check if user exists in auth.users table
    try {
      const { data: authUsers, error: authListError } = await supabaseAdmin.auth.admin.listUsers();
      
      if (authListError) {
        console.log('❌ Error listing auth users:', authListError);
      } else {
        const existingAuthUser = authUsers.users.find(u => 
          u.email?.toLowerCase().trim() === normalizedEmail
        );
        if (existingAuthUser) {
          console.log('⚠️ Found existing auth user, deleting orphaned record:', {
            id: existingAuthUser.id,
            email: existingAuthUser.email,
            created_at: existingAuthUser.created_at
          });
          const { error: deleteError } = await supabaseAdmin.auth.admin.deleteUser(existingAuthUser.id);
          if (deleteError) {
            console.log('❌ Error deleting orphaned auth user:', deleteError);
            return NextResponse.json({ 
              error: 'Found existing auth user but could not clean up. Please contact support.' 
            }, { status: 500 });
          }
          console.log('✅ Orphaned auth user deleted successfully');
        } else {
          console.log('✅ No existing auth user found');
        }
      }
    } catch (authCheckError) {
      console.log('❌ Error during auth user check:', authCheckError);
    }

    console.log('📧 Creating new auth user with normalized email...');

    // Create user in Supabase Auth using admin.createUser with normalized email
    const { data: authData, error: authError2 } = await supabaseAdmin.auth.admin.createUser({
      email: normalizedEmail, // Use normalized email
      password: password,
      email_confirm: true,
      user_metadata: {
        first_name: firstName,
        last_name: lastName,
        role: role
      }
    });

    if (authError2) {
      console.log('❌ Auth creation error:', {
        message: authError2.message,
        status: authError2.status,
        name: authError2.name
      });
      
      // Handle specific auth errors
      if (authError2.message?.includes('already registered')) {
        return NextResponse.json({ 
          error: 'Email already registered in authentication system' 
        }, { status: 400 });
      }
      
      return NextResponse.json({ error: authError2.message }, { status: 400 });
    }

    if (!authData?.user?.id) {
      console.log('❌ Auth user creation returned no user data');
      return NextResponse.json({ error: 'User creation failed - no user returned' }, { status: 500 });
    }

    console.log('✅ Auth user created successfully:', {
      id: authData.user.id,
      email: authData.user.email
    });

    console.log('📝 Creating user profile in users table...');
    console.log('📝 Profile data to insert:', {
      id: authData.user.id,
      email: normalizedEmail,
      first_name: firstName || null,
      last_name: lastName || null,
      role: role,
    });

    // Create user profile with better error handling using normalized email
    const { data: profileData, error: profileError2 } = await supabaseAdmin
      .from('users')
      .insert({
        id: authData.user.id,
        email: normalizedEmail, // Use normalized email here too
        first_name: firstName || null,
        last_name: lastName || null,
        role: role,
      })
      .select('*')
      .single();

    if (profileError2) {
      console.log('❌ Profile creation error:', {
        message: profileError2.message,
        code: profileError2.code,
        details: profileError2.details,
        hint: profileError2.hint,
        constraint: profileError2.constraint
      });
      
      // Clean up the auth user since profile creation failed
      console.log('🧹 Cleaning up auth user due to profile creation failure...');
      const { error: cleanupError } = await supabaseAdmin.auth.admin.deleteUser(authData.user.id);
      if (cleanupError) {
        console.log('❌ Error during auth user cleanup:', cleanupError);
      }
      
      // Handle specific profile creation errors
      if (profileError2.code === '23505') { // unique_violation
        if (profileError2.constraint === 'users_email_key') {
          return NextResponse.json({ 
            error: `Email "${normalizedEmail}" already exists in the database` 
          }, { status: 400 });
        }
        return NextResponse.json({ 
          error: 'Database constraint violation: User with this email or ID already exists' 
        }, { status: 400 });
      }
      
      return NextResponse.json({ 
        error: `Profile creation failed: ${profileError2.message}` 
      }, { status: 400 });
    }

    console.log('✅ User profile created successfully:', profileData);

    console.log('✅ User profile created successfully');

    return NextResponse.json({ 
      message: 'User created successfully',
      user: authData.user 
    });

  } catch (error: any) {
    console.error('💥 Unexpected error creating user:', error);
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}