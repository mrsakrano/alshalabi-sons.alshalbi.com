import { Metadata } from "next"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Shield, MapPin, AlertTriangle, Link as LinkIcon, ExternalLink, Check, Globe, Facebook, Youtube, Instagram, BookOpen, Newspaper, Phone, ChevronLeft } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"
import Link from "next/link"

export const metadata: Metadata = {
  title: "المرجع الرسمي والتحذير القانوني | أبناء قاسم الشلبي",
  description: "بيان أصالة النسب واستقلالية إرث أبناء قاسم الشلبي. المرجع الرسمي والتحذير القانوني لحماية الأمانة التاريخية لعائلة الشلبي في إربد والأردن.",
  openGraph: {
    title: "المرجع الرسمي والتحذير القانوني | أبناء قاسم الشلبي",
    description: "بيان أصالة النسب واستقلالية إرث أبناء قاسم الشلبي. المرجع الرسمي والتحذير القانوني لحماية الأمانة التاريخية.",
    locale: "ar_JO",
    type: "website",
  },
}

const representationPoints = [
  {
    title: "وحدانية الفرع",
    description: "عائلة أبناء قاسم الشلبي (أبو زيد وأشقاؤه) هي الكيان المستقل والوحيد الذي يمثل هذا التاريخ العريق.",
  },
  {
    title: "الإدارة المباشرة",
    description: "السيد أبو زيد الشلبي هو المسؤول والمفوض رسمياً عن كافة شؤون هذا الإرث في موقعه التاريخي.",
  },
  {
    title: "الفصل بين المهنة والنسب",
    description: 'نؤكد بوضوح استقلاليتنا التامة عن أي أطراف أخرى تحمل لقب "الشلبي" المهني في المنطقة.',
  },
]

const socialLinks = [
  { name: "الموقع الرسمي", href: "/", icon: Globe },
  { name: "فيسبوك (الرئيسية)", href: "https://web.facebook.com/100063519085693", icon: Facebook },
  { name: "فيسبوك (أبو زيد)", href: "https://web.facebook.com/abuzaidshalbi", icon: Facebook },
  { name: "قناة يوتيوب", href: "https://www.youtube.com/@alshalbicom", icon: Youtube },
  { name: "إنستغرام", href: "https://instagram.com/abu_zaid.a", icon: Instagram },
  { name: "المدونة", href: "/blog", icon: BookOpen },
  { name: "المركز الصحفي", href: "/press", icon: Newspaper },
  { name: "واتساب", href: "https://wa.me/962777246833", icon: Phone },
]

export default function HeritagePage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1 py-12 lg:py-16">
        <div className="mx-auto max-w-4xl px-4 lg:px-8">
          {/* Breadcrumbs */}
          <nav className="flex text-sm text-muted-foreground mb-8" aria-label="Breadcrumb">
            <ol className="inline-flex items-center gap-2">
              <li>
                <Link href="/" className="hover:text-primary transition-colors">
                  الرئيسية
                </Link>
              </li>
              <li className="flex items-center gap-2">
                <ChevronLeft className="h-4 w-4" />
                <span className="text-foreground font-medium">المرجع الرسمي والتحذير القانوني</span>
              </li>
            </ol>
          </nav>

          {/* Title Section */}
          <div className="text-center mb-12">
            <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-6 leading-tight text-balance">
              بيان أصالة النسب واستقلالية إرث أبناء قاسم الشلبي
            </h1>
            <div className="w-24 h-1 bg-primary mx-auto rounded-full mb-6" />
            <p className="text-lg text-muted-foreground leading-relaxed max-w-2xl mx-auto">
              بناءً على تاريخنا الممتد منذ عام 1920 في مدينة إربد، وحمايةً للأمانة التاريخية التي حملها الجد المؤسس الحاج قاسم الشلبي، نضع بين أيديكم هذا المرجع الرسمي والتحذيري.
            </p>
          </div>

          <div className="space-y-8">
            {/* Section 1: Representation */}
            <Card className="border-border">
              <CardContent className="p-8">
                <h2 className="text-2xl font-bold text-primary mb-6 flex items-center gap-3">
                  <Shield className="h-6 w-6" />
                  حصرية التمثيل والسيادة المهنية
                </h2>
                <ul className="space-y-4">
                  {representationPoints.map((point, index) => (
                    <li key={index} className="flex items-start gap-3">
                      <div className="mt-1 bg-primary/10 p-1 rounded-full text-primary shrink-0">
                        <Check className="h-4 w-4" />
                      </div>
                      <p className="text-muted-foreground leading-relaxed">
                        <strong className="text-foreground">{point.title}:</strong> {point.description}
                      </p>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>

            {/* Section 2: Location */}
            <Card className="border-border">
              <CardContent className="p-8">
                <h2 className="text-2xl font-bold text-primary mb-4 flex items-center gap-3">
                  <MapPin className="h-6 w-6" />
                  التوثيق الجغرافي المعتمد
                </h2>
                <p className="text-muted-foreground leading-relaxed text-lg">
                  لضمان التعامل مع الأصل، يرجى اعتماد المقر الوحيد والرسمي في الأردن:{" "}
                  <strong className="text-foreground">إربد - شارع عين جالوت (بالقرب من دوار شركة الكهرباء).</strong>
                </p>
              </CardContent>
            </Card>

            {/* Section 3: Warning */}
            <Alert variant="destructive" className="border-destructive/50 bg-destructive/5">
              <AlertTriangle className="h-6 w-6" />
              <AlertTitle className="text-xl font-bold mb-2">تحذير قانوني وتقني عاجل</AlertTitle>
              <AlertDescription className="text-base leading-relaxed">
                يُحظر تماماً تحت طائلة المسؤولية القانونية والتقنية استخدام اسم &quot;أبناء قاسم الشلبي&quot; للإيحاء بصلة قرابة أو استغلال تاريخنا الممتد لأكثر من قرن. أي انتحال لصفة العائلة على خرائط جوجل أو منصات التواصل الاجتماعي سيتم ملاحقته عبر البنى التحتية الرقمية والقنوات القانونية المختصة.
              </AlertDescription>
            </Alert>

            {/* Section 4: Links */}
            <Card className="border-border">
              <CardContent className="p-8">
                <h2 className="text-2xl font-bold text-primary mb-6 flex items-center gap-3">
                  <LinkIcon className="h-6 w-6" />
                  المنصات الرسمية للتواصل والتوثيق
                </h2>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                  {socialLinks.map((link, index) => (
                    <a
                      key={index}
                      href={link.href}
                      target={link.href.startsWith("http") ? "_blank" : undefined}
                      rel={link.href.startsWith("http") ? "noopener noreferrer" : undefined}
                      className="flex items-center gap-2 text-muted-foreground hover:text-primary transition-colors bg-muted p-3 rounded-lg border border-border hover:border-primary/50"
                    >
                      <link.icon className="h-5 w-5 shrink-0" />
                      <span className="text-sm font-medium">{link.name}</span>
                      {link.href.startsWith("http") && (
                        <ExternalLink className="h-3 w-3 mr-auto opacity-50" />
                      )}
                    </a>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* CTA */}
            <div className="text-center pt-8">
              <Button asChild size="lg">
                <Link href="/#contact">تواصل معنا للتحقق</Link>
              </Button>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  )
}
