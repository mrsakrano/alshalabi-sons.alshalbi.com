import { Metadata } from "next"
import Link from "next/link"
import { MapPin, ArrowLeft } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"

export const metadata: Metadata = {
  title: "مناطق الخدمة | عيادة أبو زيد الشلبي",
  description: "نقدم خدمات الختان الآمنة في جميع محافظات الأردن - عمان، إربد، المفرق، جرش، عجلون وغيرها",
  keywords: "مطهر اولاد الأردن، ختان أطفال الأردن، خدمات تطهير الأردن",
}

const locations = [
  {
    name: "عمان",
    slug: "amman",
    description: "العاصمة الأردنية - نقدم خدماتنا لجميع مناطق عمان"
  },
  {
    name: "إربد",
    slug: "/",
    description: "موقع العيادة الرئيسي - شارع عين جالوت",
    isMain: true
  },
  {
    name: "المفرق",
    slug: "mafraq",
    description: "خدمات متخصصة لمحافظة المفرق والمناطق المحيطة"
  },
  {
    name: "جرش",
    slug: "jarash",
    description: "خدمات ختان آمنة لأهالي جرش"
  },
  {
    name: "عجلون",
    slug: "ajloun",
    description: "نصل إلى عجلون وجميع القرى المحيطة"
  }
]

export default function LocationsPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1">
        {/* Hero */}
        <section className="bg-gradient-to-br from-primary to-primary/80 text-primary-foreground py-16 lg:py-24">
          <div className="container mx-auto px-4 text-center">
            <div className="inline-flex items-center gap-2 bg-white/20 backdrop-blur-sm rounded-full px-4 py-2 mb-6">
              <MapPin className="h-4 w-4" />
              <span className="text-sm font-medium">مناطق الخدمة</span>
            </div>
            <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-6 text-balance">
              نخدم جميع محافظات الأردن
            </h1>
            <p className="text-lg md:text-xl opacity-90 max-w-2xl mx-auto">
              عيادة أبو زيد الشلبي تقدم خدمات الختان الآمنة والمتخصصة في جميع أنحاء المملكة
            </p>
          </div>
        </section>

        {/* Locations Grid */}
        <section className="py-16 lg:py-24 bg-background">
          <div className="container mx-auto px-4">
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {locations.map((location) => (
                <Link
                  key={location.slug}
                  href={location.slug === "/" ? "/" : `/locations/${location.slug}`}
                >
                  <Card className={`h-full transition-all hover:shadow-lg hover:-translate-y-1 cursor-pointer ${location.isMain ? "border-primary border-2" : ""}`}>
                    <CardContent className="pt-6">
                      <div className="flex items-start justify-between mb-4">
                        <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-primary">
                          <MapPin className="h-6 w-6" />
                        </div>
                        {location.isMain && (
                          <span className="text-xs bg-primary text-primary-foreground px-2 py-1 rounded-full">
                            المقر الرئيسي
                          </span>
                        )}
                      </div>
                      <h2 className="text-xl font-bold text-foreground mb-2">
                        {location.name}
                      </h2>
                      <p className="text-muted-foreground mb-4">
                        {location.description}
                      </p>
                      <div className="flex items-center text-primary font-medium">
                        <span>عرض التفاصيل</span>
                        <ArrowLeft className="h-4 w-4 mr-2" />
                      </div>
                    </CardContent>
                  </Card>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="py-16 bg-muted/30">
          <div className="container mx-auto px-4 text-center">
            <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-4">
              لا تجد منطقتك؟
            </h2>
            <p className="text-muted-foreground mb-6 max-w-2xl mx-auto">
              نحن نخدم جميع مناطق الأردن. تواصل معنا وسنرتب لك موعداً مناسباً
            </p>
            <Link
              href="https://wa.me/962777246833"
              target="_blank"
              className="inline-flex items-center justify-center rounded-full bg-primary px-8 py-3 text-primary-foreground font-semibold hover:bg-primary/90 transition-colors"
            >
              تواصل معنا عبر واتساب
            </Link>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  )
}
