"use client"

import { useState } from "react"
import Link from "next/link"
import Image from "next/image"
import { useTranslations, useLocale } from "next-intl"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet"
import { Menu, ShoppingCart, Globe } from "lucide-react"
import { useCartStore } from "@/lib/store/cart-store"

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false)
  const cartItemCount = useCartStore((state) => state.getTotalItems())
  const t = useTranslations("navigation")
  const locale = useLocale()

  const navigationItems = [
    { href: "/", label: t("home") },
    { href: "/menu", label: t("menu") },
    { href: "/reservation", label: t("reservation") },
    { href: "/about", label: t("about") },
    { href: "/contact", label: t("contact") },
  ]

  const switchLanguage = (newLocale: string) => {
    document.cookie = `locale=${newLocale}; path=/; max-age=31536000`
    window.location.reload()
  }

  return (
    <nav className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto px-4">
        <div className="flex h-16 items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex items-center space-x-2 rtl:space-x-reverse">
            <Image src="/assets/logo-bsociety.jpg" alt="B'society Logo" width={40} height={40} className="rounded-lg" />
            <span className="text-xl font-bold text-primary">B'society</span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8 rtl:space-x-reverse">
            {navigationItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="text-sm font-medium transition-colors hover:text-primary"
              >
                {item.label}
              </Link>
            ))}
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
                <DropdownMenuItem onClick={() => switchLanguage("en")} className={locale === "en" ? "bg-accent" : ""}>
                  <span>English</span>
                </DropdownMenuItem>
                <DropdownMenuItem onClick={() => switchLanguage("ar")} className={locale === "ar" ? "bg-accent" : ""}>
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
              {cartItemCount > 0 && (
                <Badge
                  variant="destructive"
                  className="absolute -top-2 -right-2 rtl:-left-2 rtl:right-auto h-5 w-5 rounded-full p-0 text-xs flex items-center justify-center"
                >
                  {cartItemCount}
                </Badge>
              )}
            </Link>

            {/* Login */}
            <Button asChild variant="outline" size="sm" className="hidden md:inline-flex bg-transparent">
              <Link href="/auth/login">{t("login")}</Link>
            </Button>

            {/* Mobile Menu */}
            <Sheet open={isOpen} onOpenChange={setIsOpen}>
              <SheetTrigger asChild>
                <Button variant="ghost" size="sm" className="md:hidden h-8 w-8 p-0">
                  <Menu className="h-4 w-4" />
                  <span className="sr-only">Toggle menu</span>
                </Button>
              </SheetTrigger>
              <SheetContent side={locale === "ar" ? "left" : "right"} className="w-[300px] sm:w-[400px]">
                <div className="flex flex-col space-y-4 mt-8">
                  {navigationItems.map((item) => (
                    <Link
                      key={item.href}
                      href={item.href}
                      className="text-lg font-medium transition-colors hover:text-primary"
                      onClick={() => setIsOpen(false)}
                    >
                      {item.label}
                    </Link>
                  ))}
                  <Button asChild variant="outline" className="w-full mt-4 bg-transparent">
                    <Link href="/auth/login" onClick={() => setIsOpen(false)}>
                      {t("login")}
                    </Link>
                  </Button>
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </div>
    </nav>
  )
}
