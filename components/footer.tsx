import Link from "next/link"
import { Shield, Facebook, Instagram, Phone, MapPin } from "lucide-react"

const navigation = {
  main: [
    { name: "الرئيسية", href: "/" },
    { name: "خدماتنا", href: "/#services" },
    { name: "تراث العائلة", href: "/heritage" },
    { name: "الصحافة", href: "/press" },
    { name: "المصطلحات العالمية", href: "/terminology" },
  ],
  social: [
    {
      name: "فيسبوك",
      href: "https://web.facebook.com/abuzaidshalbi",
      icon: Facebook,
    },
    {
      name: "إنستغرام",
      href: "https://instagram.com/abu_zaid.a",
      icon: Instagram,
    },
    {
      name: "واتساب",
      href: "https://wa.me/962777246833",
      icon: Phone,
    },
  ],
}

export function Footer() {
  return (
    <footer className="bg-foreground text-background">
      <div className="mx-auto max-w-7xl px-6 py-12 lg:px-8">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
          {/* Brand */}
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <Shield className="h-8 w-8 text-primary" />
              <span className="text-xl font-bold">عيادة أبو زيد الشلبي</span>
            </div>
            <p className="text-sm text-background/70 leading-relaxed">
              خبرة عائلية تمتد لأكثر من 100 عام في تقديم خدمات الختان الآمنة والمتخصصة للأطفال في الأردن.
            </p>
            <div className="flex items-start gap-2 text-sm text-background/70">
              <MapPin className="h-5 w-5 shrink-0 mt-0.5" />
              <span>إربد - شارع عين جالوت (بالقرب من دوار شركة الكهرباء)</span>
            </div>
          </div>

          {/* Links */}
          <div>
            <h3 className="text-sm font-semibold mb-4">روابط سريعة</h3>
            <ul className="space-y-3">
              {navigation.main.map((item) => (
                <li key={item.name}>
                  <Link
                    href={item.href}
                    className="text-sm text-background/70 hover:text-background transition-colors"
                  >
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Social */}
          <div>
            <h3 className="text-sm font-semibold mb-4">تواصل معنا</h3>
            <div className="flex gap-4">
              {navigation.social.map((item) => (
                <a
                  key={item.name}
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex h-10 w-10 items-center justify-center rounded-full bg-background/10 text-background hover:bg-primary hover:text-primary-foreground transition-colors"
                >
                  <span className="sr-only">{item.name}</span>
                  <item.icon className="h-5 w-5" aria-hidden="true" />
                </a>
              ))}
            </div>
            <div className="mt-6">
              <a
                href="tel:+962777246833"
                className="text-lg font-bold hover:text-primary transition-colors"
                dir="ltr"
              >
                +962 777 246 833
              </a>
            </div>
          </div>
        </div>

        <div className="mt-12 border-t border-background/10 pt-8 text-center">
          <p className="text-sm text-background/60">
            جميع الحقوق محفوظة © {new Date().getFullYear()} | عيادة أبو زيد الشلبي
          </p>
        </div>
      </div>
    </footer>
  )
}
