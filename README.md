# B'society Coffee Shop

A modern, bilingual coffee shop web application built with Next.js 15, featuring room reservations, online ordering, and a comprehensive admin dashboard.

![B'society Coffee Shop](https://img.shields.io/badge/Next.js-15-black?style=for-the-badge&logo=next.js)
![TypeScript](https://img.shields.io/badge/TypeScript-5.0-blue?style=for-the-badge&logo=typescript)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-3.4-38B2AC?style=for-the-badge&logo=tailwind-css)
![Supabase](https://img.shields.io/badge/Supabase-2.38-3ECF8E?style=for-the-badge&logo=supabase)

## 🌟 Features

### 🏠 **Homepage**
- Hero section with stunning visuals
- Featured sections showcasing premium coffee, elegant ambiance, and fresh desserts
- Responsive design with smooth animations
- Bilingual support (English/Arabic)

### ☕ **Menu System**
- Comprehensive product catalog with categories (Drinks, Cakes, Sandwiches)
- Advanced filtering and search functionality
- Shopping cart with persistent storage
- Product cards with detailed information and pricing
- Featured items highlighting

### 🏢 **Room Reservations**
- Interactive room selection with detailed information
- Real-time availability checking
- Flexible booking options (Full Day/Half Day)
- Reservation form with customer details
- Toast notifications for booking confirmations

### 🛒 **Shopping Cart**
- Add/remove items with quantity management
- Real-time price calculations
- Customer information form
- Order summary and checkout process
- Persistent cart storage using Zustand

### 👨‍💼 **Admin Dashboard**
- Order management with status updates
- Reservation management system
- Real-time data visualization
- User-friendly interface for staff

### 📞 **Contact & About**
- Contact form with validation
- Company information and story
- FAQ section
- Interactive map placeholder
- Multiple contact methods

### 🌐 **Internationalization**
- Full Arabic and English support
- RTL (Right-to-Left) layout for Arabic
- Dynamic language switching
- Localized content and messaging

## 🚀 Tech Stack

### **Frontend**
- **Next.js 15** - React framework with App Router
- **TypeScript** - Type-safe development
- **Tailwind CSS** - Utility-first CSS framework
- **Radix UI** - Accessible component primitives
- **Lucide React** - Beautiful icon library
- **next-intl** - Internationalization

### **State Management**
- **Zustand** - Lightweight state management
- **React Hooks** - Local component state

### **Backend & Database**
- **Supabase** - Backend-as-a-Service
- **PostgreSQL** - Database
- **Row Level Security** - Data protection

### **Development Tools**
- **ESLint** - Code linting
- **Prettier** - Code formatting
- **TypeScript** - Static type checking

## 📁 Project Structure

```
bsociety/
├── app/                          # Next.js App Router
│   ├── about/                   # About Us page
│   ├── admin/                   # Admin dashboard
│   │   ├── orders/             # Order management
│   │   └── reservations/       # Reservation management
│   ├── auth/                   # Authentication
│   │   └── login/              # Login page
│   ├── cart/                   # Shopping cart
│   ├── contact/                # Contact page
│   ├── menu/                   # Menu page
│   ├── reservation/            # Room reservations
│   ├── globals.css             # Global styles
│   └── layout.tsx              # Root layout
├── components/                  # Reusable components
│   ├── admin/                  # Admin-specific components
│   ├── menu/                   # Menu components
│   ├── navigation/             # Navigation components
│   ├── reservation/            # Reservation components
│   └── ui/                     # UI component library
├── hooks/                      # Custom React hooks
│   └── use-toast.ts           # Toast notification hook
├── lib/                        # Utility libraries
│   ├── data/                  # Static data
│   ├── store/                 # State management
│   ├── supabase/              # Database client
│   └── utils/                 # Utility functions
├── messages/                   # Internationalization
│   ├── en.json                # English translations
│   └── ar.json                # Arabic translations
├── public/                     # Static assets
│   └── assets/                # Images and media
│       ├── rooms/             # Room images
│       ├── drinks/            # Drink images
│       ├── cakes/             # Cake images
│       └── sandwiches/        # Sandwich images
└── scripts/                    # Database scripts
    ├── 001_create_tables.sql  # Table creation
    └── 002_seed_data.sql      # Sample data
```

## 🛠️ Installation & Setup

### Prerequisites
- Node.js 18+ (recommended: Node.js 20+)
- npm, yarn, pnpm, or bun
- Supabase account

### 1. Clone the Repository
```bash
git clone https://github.com/yourusername/bsociety-coffee-shop.git
cd bsociety-coffee-shop
```

### 2. Install Dependencies
```bash
npm install
# or
yarn install
# or
pnpm install
```

### 3. Environment Setup
Create a `.env.local` file in the root directory:

```env
# Supabase Configuration
NEXT_PUBLIC_SUPABASE_URL=your_supabase_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
SUPABASE_SERVICE_ROLE_KEY=your_service_role_key

# Next.js Configuration
NEXTAUTH_SECRET=your_nextauth_secret
NEXTAUTH_URL=http://localhost:3000
```

### 4. Database Setup
1. Create a new Supabase project
2. Run the SQL scripts in the `scripts/` directory:
   ```sql
   -- Run 001_create_tables.sql
   -- Run 002_seed_data.sql
   ```

### 5. Start Development Server
```bash
npm run dev
# or
yarn dev
# or
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000) to view the application.

## 🎨 Design System

### **Color Palette**
- **Primary**: Coffee brown (#8B4513)
- **Secondary**: Cream (#F5F5DC)
- **Accent**: Gold (#FFD700)
- **Neutral**: Various grays for text and backgrounds

### **Typography**
- **Font Family**: Geist Sans (primary), Geist Mono (code)
- **Responsive**: Mobile-first approach
- **RTL Support**: Full Arabic language support

### **Components**
- **Cards**: Consistent shadow and border radius
- **Buttons**: Multiple variants (primary, secondary, outline)
- **Forms**: Accessible input fields with validation
- **Modals**: Overlay dialogs for important actions

## 🌍 Internationalization

The application supports two languages:
- **English** (LTR) - Default language
- **Arabic** (RTL) - Right-to-left layout

### Adding New Translations
1. Add new keys to `messages/en.json`
2. Add corresponding translations to `messages/ar.json`
3. Use the `useTranslations` hook in components

## 📱 Responsive Design

- **Mobile**: 320px - 768px
- **Tablet**: 768px - 1024px
- **Desktop**: 1024px+

All components are built with mobile-first approach and scale beautifully across devices.

## 🔧 Available Scripts

```bash
# Development
npm run dev          # Start development server
npm run build        # Build for production
npm run start        # Start production server
npm run lint         # Run ESLint

# Database
npm run db:reset     # Reset database (if configured)
npm run db:seed      # Seed database with sample data
```

## 🚀 Deployment

### Vercel (Recommended)
1. Connect your GitHub repository to Vercel
2. Set environment variables in Vercel dashboard
3. Deploy automatically on push to main branch

### Other Platforms
- **Netlify**: Compatible with Next.js
- **Railway**: Easy deployment with database
- **DigitalOcean**: VPS deployment option

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

### Development Guidelines
- Follow TypeScript best practices
- Use meaningful commit messages
- Test your changes thoroughly
- Update documentation as needed

## 📋 Roadmap

### Phase 1 ✅ (Current)
- [x] Basic website structure
- [x] Menu system with cart
- [x] Room reservation system
- [x] Admin dashboard
- [x] Bilingual support

### Phase 2 🔄 (In Progress)
- [ ] User authentication
- [ ] Payment integration
- [ ] Email notifications
- [ ] Advanced admin features

### Phase 3 📅 (Planned)
- [ ] Mobile app
- [ ] Loyalty program
- [ ] Analytics dashboard
- [ ] API documentation

## 🐛 Known Issues

- Toast notifications may not work in some browsers
- RTL layout needs testing on various devices
- Image optimization can be improved

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 👥 Team

- **Frontend Development**: Next.js, React, TypeScript
- **Backend Development**: Supabase, PostgreSQL
- **UI/UX Design**: Tailwind CSS, Radix UI
- **Internationalization**: next-intl

## 📞 Support

For support, email info@bsociety.com or create an issue in the GitHub repository.

## 🙏 Acknowledgments

- [Next.js](https://nextjs.org/) for the amazing framework
- [Supabase](https://supabase.com/) for the backend services
- [Tailwind CSS](https://tailwindcss.com/) for the styling system
- [Radix UI](https://www.radix-ui.com/) for accessible components
- [Lucide](https://lucide.dev/) for beautiful icons

---

**Made with ❤️ for coffee lovers everywhere**
