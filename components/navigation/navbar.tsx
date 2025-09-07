"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import Image from "next/image"
import { useTranslations, useLocale } from "next-intl"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet"
import { Menu, ShoppingCart, Globe, LogOut } from "lucide-react"
import { useCartStore } from "@/lib/store/cart-store"
import { createClient } from "@/lib/supabase/client"
import { LogoutDialog } from "@/components/ui/logout-dialog"
import { User } from "@supabase/supabase-js"

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false)
  const [isClient, setIsClient] = useState(false)
  const [user, setUser] = useState<User | null>(null)
  const [showLogoutDialog, setShowLogoutDialog] = useState(false)
  const [loading, setLoading] = useState(true)
  const cartItemCount = useCartStore((state) => state.getTotalItems())
  const t = useTranslations("navigation")
  const locale = useLocale()

  // Prevent hydration mismatch by only rendering cart badge on client
  useEffect(() => {
    setIsClient(true)
    
    // Check if user is authenticated
    const supabase = createClient()
    
    const checkUser = async () => {
      try {
        const { data: { session } } = await supabase.auth.getSession()
        setUser(session?.user || null)
      } catch (error) {
        console.error('Error checking user session:', error)
        setUser(null)
      } finally {
        setLoading(false)
      }
    }
    
    checkUser()

    // Listen for auth changes
    const { data: { subscription } } = supabase.auth.onAuthStateChange(
      (event, session) => {
        setUser(session?.user || null)
        setLoading(false)
      }
    )

    return () => subscription.unsubscribe()
  }, [])

  const switchLanguage = (newLocale: string) => {
    // Set the locale cookie
    document.cookie = `locale=${newLocale}; path=/; max-age=31536000`
    
    // Reload the page to apply the new locale
    window.location.reload()
  }

  const handleLogout = () => {
    setShowLogoutDialog(true)
  }

  const handleMobileLogout = () => {
    setShowLogoutDialog(true)
    setIsOpen(false)
  }

  return (
    <nav className="bg-white shadow-sm border-b">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center">
            <Image
              src="/assets/logo-bsociety.jpg"
              alt="B'society Logo"
              width={40}
              height={40}
              className="rounded-full"
            />
            <span className="ml-2 text-xl font-bold text-primary">B'society</span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8 rtl:space-x-reverse">
            <Link
              href="/"
              className="text-gray-700 hover:text-primary transition-colors duration-200"
            >
              {t("home")}
            </Link>
            <Link
              href="/menu"
              className="text-gray-700 hover:text-primary transition-colors duration-200"
            >
              {t("menu")}
            </Link>
            <Link
              href="/reservation"
              className="text-gray-700 hover:text-primary transition-colors duration-200"
            >
              {t("reservation")}
            </Link>
            <Link
              href="/about"
              className="text-gray-700 hover:text-primary transition-colors duration-200"
            >
              {t("about")}
            </Link>
            <Link
              href="/contact"
              className="text-gray-700 hover:text-primary transition-colors duration-200"
            >
              {t("contact")}
            </Link>
          </div>

          {/* Right Side Actions */}
          <div className="flex items-center space-x-4 rtl:space-x-reverse">
            {/* Language Switcher */}
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" size="sm" className="h-8 w-8 p-0">
                  <Globe className="h-4 w-4" />
                  <span className="sr-only">Switch language</span>
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end">
                <DropdownMenuItem 
                  onClick={() => switchLanguage("en")} 
                  className={locale === "en" ? "bg-accent" : ""}
                >
                  <span>English</span>
                </DropdownMenuItem>
                <DropdownMenuItem 
                  onClick={() => switchLanguage("ar")} 
                  className={locale === "ar" ? "bg-accent" : ""}
                >
                  <span>العربية</span>
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>

            {/* Cart */}
            <Link href="/cart" className="relative">
              <Button variant="ghost" size="sm" className="h-8 w-8 p-0">
                <ShoppingCart className="h-4 w-4" />
                <span className="sr-only">{t("cart")}</span>
              </Button>
              {isClient && cartItemCount > 0 && (
                <Badge
                  variant="destructive"
                  className="absolute -top-2 -right-2 rtl:-left-2 rtl:right-auto h-5 w-5 rounded-full p-0 text-xs flex items-center justify-center"
                >
                  {cartItemCount}
                </Badge>
              )}
            </Link>

            {/* Login/Logout - Desktop */}
            {!loading && (
              <>
                {user ? (
                  <Button
                    variant="outline"
                    size="sm"
                    className="hidden md:inline-flex bg-transparent"
                    onClick={handleLogout}
                  >
                    <LogOut className="h-4 w-4 mr-2" />
                    {t("logout") || "Logout"}
                  </Button>
                ) : (
                  <Button asChild variant="outline" size="sm" className="hidden md:inline-flex bg-transparent">
                    <Link href="/auth/login">{t("login")}</Link>
                  </Button>
                )}
              </>
            )}

            {/* Mobile Menu */}
            <Sheet open={isOpen} onOpenChange={setIsOpen}>
              <SheetTrigger asChild>
                <Button variant="ghost" size="sm" className="md:hidden">
                  <Menu className="h-5 w-5" />
                  <span className="sr-only">Open menu</span>
                </Button>
              </SheetTrigger>
              <SheetContent side="right" className="w-[300px] sm:w-[400px]">
                <div className="flex flex-col space-y-4 mt-8">
                  <Link
                    href="/"
                    className="text-lg font-medium text-gray-700 hover:text-primary transition-colors duration-200"
                    onClick={() => setIsOpen(false)}
                  >
                    {t("home")}
                  </Link>
                  <Link
                    href="/menu"
                    className="text-lg font-medium text-gray-700 hover:text-primary transition-colors duration-200"
                    onClick={() => setIsOpen(false)}
                  >
                    {t("menu")}
                  </Link>
                  <Link
                    href="/reservation"
                    className="text-lg font-medium text-gray-700 hover:text-primary transition-colors duration-200"
                    onClick={() => setIsOpen(false)}
                  >
                    {t("reservation")}
                  </Link>
                  <Link
                    href="/about"
                    className="text-lg font-medium text-gray-700 hover:text-primary transition-colors duration-200"
                    onClick={() => setIsOpen(false)}
                  >
                    {t("about")}
                  </Link>
                  <Link
                    href="/contact"
                    className="text-lg font-medium text-gray-700 hover:text-primary transition-colors duration-200"
                    onClick={() => setIsOpen(false)}
                  >
                    {t("contact")}
                  </Link>
                  
                  {/* Cart in Mobile Menu */}
                  <div className="pt-4 border-t">
                    <Link
                      href="/cart"
                      className="flex items-center text-lg font-medium text-gray-700 hover:text-primary transition-colors duration-200"
                      onClick={() => setIsOpen(false)}
                    >
                      <ShoppingCart className="mr-2 h-5 w-5" />
                      {t("cart")}
                      {isClient && cartItemCount > 0 && (
                        <Badge variant="destructive" className="ml-2">
                          {cartItemCount}
                        </Badge>
                      )}
                    </Link>
                  </div>
                  
                  {/* Login/Logout - Mobile */}
                  {!loading && (
                    <div className="pt-4 border-t">
                      {user ? (
                        <Button
                          variant="outline"
                          className="w-full"
                          onClick={handleMobileLogout}
                        >
                          <LogOut className="mr-2 h-4 w-4" />
                          Logout
                        </Button>
                      ) : (
                        <Link
                          href="/auth/login"
                          className="block w-full text-center py-2 px-4 border border-primary text-primary rounded-md hover:bg-primary hover:text-white transition-colors duration-200"
                          onClick={() => setIsOpen(false)}
                        >
                          {t("login")}
                        </Link>
                      )}
                    </div>
                  )}
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </div>

      <LogoutDialog open={showLogoutDialog} onOpenChange={setShowLogoutDialog} />
    </nav>
  )
}