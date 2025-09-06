"use client"

import Image from "next/image"
import Link from "next/link"
import { useTranslations } from "next-intl"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"

export default function HomePage() {
  const t = useTranslations("home")

  return (
    <div className="bg-background">
      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <Image
            src="/assets/rooms/room1.jpeg"
            alt="B'society Coffee Shop Interior"
            fill
            className="object-cover"
            priority
          />
          <div className="absolute inset-0 bg-black/40" />
        </div>

        <div className="relative z-10 text-center text-white max-w-4xl mx-auto px-4">
          <div className="mb-8">
            <Image
              src="/assets/logo-bsociety.jpg"
              alt="B'society Logo"
              width={120}
              height={120}
              className="mx-auto mb-6 rounded-xl"
            />
          </div>
          <h1 className="text-5xl md:text-7xl font-bold mb-6 text-balance">{t("hero.title")}</h1>
          <p className="text-xl md:text-2xl mb-8 text-balance leading-relaxed">{t("hero.description")}</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button asChild size="lg" className="bg-primary hover:bg-primary/90">
              <Link href="/menu">{t("hero.exploreMenu")}</Link>
            </Button>
            <Button
              asChild
              variant="outline"
              size="lg"
              className="border-white text-white hover:bg-white hover:text-foreground bg-transparent"
            >
              <Link href="/reservation">{t("hero.bookRoom")}</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Featured Sections */}
      <section className="py-16 px-4">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 text-balance">{t("features.title")}</h2>

          <div className="grid md:grid-cols-3 gap-8">
            {/* Premium Beverages */}
            <Card className="overflow-hidden">
              <div className="relative h-64">
                <Image src="/assets/drinks/drink1.jpeg" alt="Premium Beverages" fill className="object-cover" />
              </div>
              <CardContent className="p-6">
                <h3 className="text-xl font-semibold mb-3">{t("features.premiumCoffee.title")}</h3>
                <p className="text-muted-foreground leading-relaxed">{t("features.premiumCoffee.description")}</p>
              </CardContent>
            </Card>

            {/* Elegant Desserts */}
            <Card className="overflow-hidden">
              <div className="relative h-64">
                <Image src="/assets/cakes/cake1.jpeg" alt="Elegant Desserts" fill className="object-cover" />
              </div>
              <CardContent className="p-6">
                <h3 className="text-xl font-semibold mb-3">{t("features.freshDesserts.title")}</h3>
                <p className="text-muted-foreground leading-relaxed">{t("features.freshDesserts.description")}</p>
              </CardContent>
            </Card>

            {/* Comfortable Spaces */}
            <Card className="overflow-hidden">
              <div className="relative h-64">
                <Image src="/assets/rooms/room2.jpeg" alt="Comfortable Spaces" fill className="object-cover" />
              </div>
              <CardContent className="p-6">
                <h3 className="text-xl font-semibold mb-3">{t("features.elegantAmbiance.title")}</h3>
                <p className="text-muted-foreground leading-relaxed">{t("features.elegantAmbiance.description")}</p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-16 bg-muted">
        <div className="max-w-4xl mx-auto text-center px-4">
          <h2 className="text-3xl md:text-4xl font-bold mb-6 text-balance">{t("gallery.title")}</h2>
          <p className="text-lg mb-8 text-muted-foreground leading-relaxed">{t("gallery.description")}</p>
          <Button asChild size="lg" className="bg-primary hover:bg-primary/90">
            <Link href="/contact">Visit Us Today</Link>
          </Button>
        </div>
      </section>
    </div>
  )
}
