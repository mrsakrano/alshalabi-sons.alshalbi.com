import Image from "next/image"
import Link from "next/link"
import { Shield, Clock, Heart, CheckCircle, Phone, MapPin } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"

interface CityPageProps {
  cityName: string
  cityNameEn: string
}

const features = [
  {
    icon: Shield,
    title: "خدمات متخصصة",
    description: "خدمات تطهير آمنة وموثوقة باستخدام أحدث التقنيات الطبية"
  },
  {
    icon: Clock,
    title: "فريق متخصص",
    description: "فريق طبي ذو خبرة عالية في مجال التطهير والعناية بالأطفال"
  },
  {
    icon: Heart,
    title: "رعاية شاملة",
    description: "متابعة دقيقة وشاملة للأطفال بعد العملية"
  }
]

const benefits = [
  "خدمات تطهير آمنة وموثوقة للأطفال",
  "فريق طبي متخصص بخبرة عالية",
  "استخدام أحدث التقنيات والمعدات الطبية",
  "متابعة شاملة بعد العملية",
  "رضا العملاء 100%"
]

export function CityPage({ cityName, cityNameEn }: CityPageProps) {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1">
        {/* Hero Section */}
        <section className="relative bg-gradient-to-br from-primary via-primary to-primary/80 text-primary-foreground py-20 lg:py-28 overflow-hidden">
          {/* Background Pattern */}
          <div className="absolute inset-0 opacity-10">
            <div className="absolute top-0 left-0 w-96 h-96 bg-white rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2" />
            <div className="absolute bottom-0 right-0 w-96 h-96 bg-accent rounded-full blur-3xl translate-x-1/2 translate-y-1/2" />
          </div>
          
          <div className="container mx-auto px-4 relative z-10">
            <div className="max-w-4xl mx-auto text-center">
              {/* Location Badge */}
              <div className="inline-flex items-center gap-2 bg-white/20 backdrop-blur-sm rounded-full px-4 py-2 mb-6">
                <MapPin className="h-4 w-4" />
                <span className="text-sm font-medium">{cityName}، الأردن</span>
              </div>
              
              <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-6 text-balance">
                مطهر اولاد متخصص في {cityName}
              </h1>
              <p className="text-lg md:text-xl opacity-90 mb-8 max-w-2xl mx-auto text-pretty">
                خدمات التطهير الآمنة للأطفال من عيادة أبو زيد الشلبي - خبرة عائلية تمتد لأكثر من 100 عام
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button size="lg" variant="secondary" className="text-primary font-semibold" asChild>
                  <Link href="https://wa.me/962777246833" target="_blank">
                    <Phone className="ml-2 h-5 w-5" />
                    احجز موعداً الآن
                  </Link>
                </Button>
                <Button size="lg" variant="outline" className="border-white text-white hover:bg-white hover:text-primary" asChild>
                  <Link href="/#services">
                    تعرف على خدماتنا
                  </Link>
                </Button>
              </div>
            </div>
          </div>
        </section>

        {/* About Section */}
        <section className="py-16 lg:py-24 bg-background">
          <div className="container mx-auto px-4">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              {/* Image */}
              <div className="relative order-2 lg:order-1">
                <div className="relative mx-auto w-64 h-64 lg:w-80 lg:h-80">
                  <div className="absolute inset-0 rounded-full bg-gradient-to-br from-primary/30 to-accent/30 blur-xl" />
                  <div className="relative overflow-hidden rounded-full border-4 border-card shadow-2xl">
                    <Image
                      src="/images/abu-zaid.png"
                      alt="أبو زيد الشلبي - أخصائي ختان الأطفال"
                      width={320}
                      height={320}
                      className="object-cover object-top"
                    />
                  </div>
                  <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 rounded-full bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground shadow-lg">
                    أبو زيد الشلبي
                  </div>
                </div>
              </div>
              
              {/* Content */}
              <div className="order-1 lg:order-2">
                <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-6">
                  مطهر اولاد في {cityName}
                </h2>
                <p className="text-muted-foreground mb-4 leading-relaxed">
                  تبحث عن مطهر اولاد موثوق وآمن في {cityName}؟ عيادة أبو زيد الشلبي توفر خدمات التطهير الآمنة والمتخصصة للأطفال في {cityName} وجميع المناطق المحيطة.
                </p>
                <p className="text-muted-foreground mb-6 leading-relaxed">
                  نحن من عائلة أبناء قاسم الشلبي العريقة بخبرة عائلية تمتد لأكثر من 100 سنة في مجال الخدمات الطبية والصحية. فريقنا الطبي المتخصص يضمن أفضل رعاية وأمان للأطفال.
                </p>
                
                {/* Stats */}
                <div className="grid grid-cols-3 gap-4">
                  <div className="text-center p-4 rounded-xl bg-primary/5">
                    <div className="text-2xl font-bold text-primary">100+</div>
                    <div className="text-sm text-muted-foreground">عام خبرة</div>
                  </div>
                  <div className="text-center p-4 rounded-xl bg-primary/5">
                    <div className="text-2xl font-bold text-primary">50,000+</div>
                    <div className="text-sm text-muted-foreground">حالة ناجحة</div>
                  </div>
                  <div className="text-center p-4 rounded-xl bg-primary/5">
                    <div className="text-2xl font-bold text-primary">100%</div>
                    <div className="text-sm text-muted-foreground">رضا العملاء</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Features Section */}
        <section className="py-16 lg:py-24 bg-muted/30">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-4">
                خدماتنا في {cityName}
              </h2>
              <p className="text-muted-foreground max-w-2xl mx-auto">
                نقدم أفضل خدمات الختان الآمنة للأطفال مع رعاية متكاملة
              </p>
            </div>
            
            <div className="grid md:grid-cols-3 gap-6">
              {features.map((feature, index) => (
                <Card key={index} className="border-r-4 border-r-primary bg-card">
                  <CardContent className="pt-6">
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-primary mb-4">
                      <feature.icon className="h-6 w-6" />
                    </div>
                    <h3 className="text-lg font-semibold text-foreground mb-2">
                      {feature.title}
                    </h3>
                    <p className="text-muted-foreground">
                      {feature.description}
                    </p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Why Choose Us */}
        <section className="py-16 lg:py-24 bg-background">
          <div className="container mx-auto px-4">
            <div className="max-w-3xl mx-auto">
              <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-6 text-center">
                لماذا تختار عيادة أبو زيد الشلبي في {cityName}؟
              </h2>
              <p className="text-muted-foreground mb-8 text-center">
                عيادة أبو زيد الشلبي هي الخيار الأول للعائلات في {cityName} للبحث عن مطهر اولاد آمن وموثوق. نحن نقدم:
              </p>
              
              <div className="space-y-3">
                {benefits.map((benefit, index) => (
                  <div key={index} className="flex items-center gap-3 p-4 rounded-lg bg-muted/50">
                    <CheckCircle className="h-5 w-5 text-primary shrink-0" />
                    <span className="text-foreground">{benefit}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-16 lg:py-24 bg-gradient-to-br from-primary to-primary/80 text-primary-foreground">
          <div className="container mx-auto px-4">
            <div className="max-w-3xl mx-auto text-center">
              <h2 className="text-2xl md:text-3xl font-bold mb-4">
                هل تريد حجز موعد في {cityName}؟
              </h2>
              <p className="text-lg opacity-90 mb-8">
                تواصل معنا الآن للحصول على أفضل خدمات التطهير الآمنة للأطفال
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button size="lg" variant="secondary" className="text-primary font-semibold" asChild>
                  <Link href="https://wa.me/962777246833" target="_blank">
                    <Phone className="ml-2 h-5 w-5" />
                    احجز عبر واتساب
                  </Link>
                </Button>
                <Button size="lg" variant="outline" className="border-white text-white hover:bg-white hover:text-primary" asChild>
                  <Link href="tel:+962777246833">
                    اتصل الآن: 0777246833
                  </Link>
                </Button>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  )
}
