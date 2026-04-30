import { Metadata } from "next"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Award, Calendar, Users, TrendingUp, Heart, Target, Handshake, Play } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import Link from "next/link"

export const metadata: Metadata = {
  title: "عائلة أبناء قاسم الشلبي | تاريخ عريق منذ 1920",
  description: "تعرف على تاريخ عائلة أبناء قاسم الشلبي وإرثهم الطبي العريق الذي يمتد لأكثر من 100 سنة في الأردن.",
  openGraph: {
    title: "عائلة أبناء قاسم الشلبي - تاريخ عريق منذ 1920",
    description: "تعرف على تاريخ عائلة أبناء قاسم الشلبي وإرثهم الطبي العريق الذي يمتد لأكثر من 100 سنة في الأردن.",
    locale: "ar_JO",
    type: "website",
  },
}

const timeline = [
  {
    year: "1920",
    text: "تأسيس عائلة أبناء قاسم الشلبي وبدء تقديم الخدمات الطبية الأولى",
  },
  {
    year: "1950",
    text: "توسع الخدمات الطبية وزيادة الثقة المجتمعية بالعائلة",
  },
  {
    year: "1980",
    text: "تحديث المرافق الطبية واستخدام أحدث التقنيات الطبية",
  },
  {
    year: "2000",
    text: "تخصص العيادة في خدمات التطهير الآمنة للأطفال",
  },
  {
    year: "2026",
    text: "استمرار التميز والابتكار في تقديم الخدمات الصحية",
  },
]

const values = [
  {
    icon: Heart,
    title: "الرعاية والعناية",
    description: "نضع صحة وراحة مرضانا في المقام الأول دائماً",
  },
  {
    icon: Target,
    title: "الاحترافية",
    description: "فريق متخصص بخبرة عالية في مجال الخدمات الطبية",
  },
  {
    icon: Handshake,
    title: "الثقة والأمانة",
    description: "بناء علاقات قوية مع مرضانا على أساس الثقة",
  },
]

const achievements = [
  { number: "100+", text: "سنة من الخبرة", icon: Calendar },
  { number: "5000+", text: "طفل تم خدمتهم", icon: Users },
  { number: "100%", text: "رضا المرضى", icon: TrendingUp },
  { number: "10+", text: "سنوات تخصص", icon: Award },
]

export default function PressPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1">
        {/* Hero Section */}
        <section className="relative overflow-hidden bg-gradient-to-br from-primary to-primary/80 py-20 lg:py-28">
          <div className="absolute top-0 right-0 w-96 h-96 bg-white/10 rounded-full -translate-y-1/2 translate-x-1/2" />
          <div className="mx-auto max-w-4xl px-4 lg:px-8 text-center relative z-10">
            <h1 className="text-4xl font-bold text-primary-foreground sm:text-5xl lg:text-6xl mb-6 text-balance">
              عائلة أبناء قاسم الشلبي
            </h1>
            <p className="text-xl text-primary-foreground/90 mb-4">
              إرث عريق يمتد لأكثر من 100 سنة
            </p>
            <div className="inline-flex items-center gap-2 bg-accent text-accent-foreground px-6 py-3 rounded-full font-bold">
              <Award className="h-5 w-5" />
              منذ عام 1920
            </div>
          </div>
        </section>

        {/* History Section */}
        <section className="py-16 lg:py-24 bg-background">
          <div className="mx-auto max-w-4xl px-4 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-foreground sm:text-4xl mb-4">تاريخنا العريق</h2>
              <div className="w-24 h-1 bg-primary mx-auto rounded-full" />
            </div>
            
            <p className="text-lg text-muted-foreground leading-relaxed mb-12 text-center">
              عائلة أبناء قاسم الشلبي عائلة عريقة بخبرة تمتد لأكثر من 100 سنة في مجال الخدمات الطبية والصحية. بدأت رحلتنا عام 1920 في إربد، الأردن، بتقديم خدمات طبية متميزة للمجتمع المحلي.
            </p>
            
            {/* Timeline */}
            <div className="relative">
              <div className="absolute right-4 top-0 bottom-0 w-0.5 bg-primary/20" />
              <div className="space-y-8">
                {timeline.map((item, index) => (
                  <div key={index} className="relative pr-12">
                    <div className="absolute right-0 top-1 w-8 h-8 bg-primary rounded-full border-4 border-accent flex items-center justify-center">
                      <div className="w-2 h-2 bg-primary-foreground rounded-full" />
                    </div>
                    <Card className="border-border hover:shadow-md transition-shadow">
                      <CardContent className="p-6">
                        <div className="font-bold text-primary text-xl mb-2">{item.year}</div>
                        <p className="text-muted-foreground">{item.text}</p>
                      </CardContent>
                    </Card>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Video Section */}
        <section className="py-16 lg:py-24 bg-card border-t border-border">
          <div className="mx-auto max-w-4xl px-4 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-foreground sm:text-4xl mb-4">فيديو عن عائلتنا</h2>
              <div className="w-24 h-1 bg-primary mx-auto rounded-full" />
              <p className="mt-4 text-lg text-muted-foreground">
                شاهد قصة عائلتنا العريقة وإرثنا الطبي المتميز
              </p>
            </div>
            
            <div className="relative aspect-video rounded-2xl overflow-hidden shadow-xl border border-border bg-muted">
              <iframe
                src="https://files.manuscdn.com/user_upload_by_module/session_file/310519663225552700/yhgfCKaLzaZEuydd.mp4"
                className="absolute inset-0 w-full h-full"
                allowFullScreen
                title="فيديو عن عائلة الشلبي"
              />
            </div>
            
            <div className="mt-8 text-center">
              <Button variant="outline" className="gap-2">
                <Play className="h-4 w-4" />
                مشاركة الفيديو
              </Button>
            </div>
          </div>
        </section>

        {/* Values Section */}
        <section className="py-16 lg:py-24 bg-background">
          <div className="mx-auto max-w-6xl px-4 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-foreground sm:text-4xl mb-4">قيمنا الأساسية</h2>
              <div className="w-24 h-1 bg-primary mx-auto rounded-full" />
            </div>
            
            <div className="grid gap-6 md:grid-cols-3">
              {values.map((value, index) => (
                <Card key={index} className="border-t-4 border-t-primary hover:shadow-lg transition-shadow">
                  <CardContent className="pt-8 pb-6 text-center">
                    <div className="flex h-16 w-16 items-center justify-center rounded-full bg-primary/10 text-primary mx-auto mb-4">
                      <value.icon className="h-8 w-8" />
                    </div>
                    <h3 className="text-xl font-bold text-foreground mb-2">{value.title}</h3>
                    <p className="text-muted-foreground">{value.description}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Achievements Section */}
        <section className="py-16 lg:py-24 bg-card border-t border-border">
          <div className="mx-auto max-w-6xl px-4 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-foreground sm:text-4xl mb-4">إنجازاتنا</h2>
              <div className="w-24 h-1 bg-primary mx-auto rounded-full" />
            </div>
            
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {achievements.map((achievement, index) => (
                <Card key={index} className="bg-primary text-primary-foreground border-none hover:-translate-y-1 transition-transform">
                  <CardContent className="pt-8 pb-6 text-center">
                    <achievement.icon className="h-8 w-8 mx-auto mb-4 text-accent" />
                    <div className="text-4xl font-bold text-accent mb-2">{achievement.number}</div>
                    <div className="text-sm font-medium">{achievement.text}</div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-16 lg:py-24 bg-gradient-to-br from-primary to-primary/80">
          <div className="mx-auto max-w-4xl px-4 lg:px-8 text-center">
            <h2 className="text-3xl font-bold text-primary-foreground sm:text-4xl mb-6">تواصل معنا</h2>
            <p className="text-lg text-primary-foreground/90 mb-8">
              هل تريد معرفة المزيد عن خدماتنا أو حجز موعد؟
            </p>
            <Button asChild size="lg" className="bg-accent text-accent-foreground hover:bg-accent/90">
              <Link href="/#contact">اتصل بنا الآن</Link>
            </Button>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  )
}
