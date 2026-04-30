import Image from "next/image"
import { Shield, Phone, Award, Clock, CheckCircle } from "lucide-react"
import { Button } from "@/components/ui/button"

export function HeroSection() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-primary/5 to-background py-16 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-8 items-center">
          {/* Content */}
          <div className="space-y-8">
            <div className="inline-flex items-center gap-2 rounded-full bg-primary/10 px-4 py-2 text-sm font-medium text-primary">
              <Award className="h-4 w-4" />
              <span>خبرة عائلية منذ 1920</span>
            </div>
            
            <h1 className="text-4xl font-bold tracking-tight text-foreground sm:text-5xl lg:text-6xl text-balance">
              خدمات الختان الآمنة
              <span className="block text-primary mt-2">لراحة طفلك وطمأنينتك</span>
            </h1>
            
            <p className="text-lg text-muted-foreground leading-relaxed max-w-xl">
              نقدم خدمات الختان المتخصصة للأطفال بأعلى معايير النظافة والتعقيم، مع رعاية طبية متكاملة ومتابعة مستمرة حتى الشفاء التام.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4">
              <Button size="lg" asChild className="gap-2">
                <a href="https://wa.me/962777246833" target="_blank" rel="noopener noreferrer">
                  <Phone className="h-5 w-5" />
                  احجز موعدك الآن
                </a>
              </Button>
              <Button size="lg" variant="outline" asChild>
                <a href="#services">تعرف على خدماتنا</a>
              </Button>
            </div>
            
            {/* Stats */}
            <div className="grid grid-cols-3 gap-4 pt-4 border-t border-border">
              <div className="text-center">
                <div className="text-3xl font-bold text-primary">100+</div>
                <div className="text-sm text-muted-foreground">عام من الخبرة</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-primary">5000+</div>
                <div className="text-sm text-muted-foreground">طفل تمت خدمتهم</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-primary">100%</div>
                <div className="text-sm text-muted-foreground">رضا العملاء</div>
              </div>
            </div>
          </div>
          
          {/* Visual */}
          <div className="relative">
            {/* Abu Zaid Image */}
            <div className="relative mx-auto mb-8 w-64 h-64 lg:w-80 lg:h-80">
              <div className="absolute inset-0 rounded-full bg-gradient-to-br from-primary/30 to-accent/30 blur-xl" />
              <div className="relative overflow-hidden rounded-full border-4 border-card shadow-2xl">
                <Image
                  src="/images/abu-zaid.png"
                  alt="أبو زيد الشلبي - أخصائي ختان الأطفال"
                  width={320}
                  height={320}
                  className="object-cover object-top"
                  priority
                />
              </div>
              {/* Badge */}
              <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 rounded-full bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground shadow-lg">
                أبو زيد الشلبي
              </div>
            </div>

            <div className="relative rounded-3xl bg-gradient-to-br from-primary/20 to-primary/5 p-6 lg:p-8">
              <div className="grid gap-3">
                {/* Feature cards */}
                {[
                  { icon: Shield, title: "أعلى معايير التعقيم", desc: "بيئة معقمة ونظيفة 100%" },
                  { icon: Clock, title: "إجراء سريع وآمن", desc: "خبرة طويلة تضمن السرعة والدقة" },
                  { icon: CheckCircle, title: "متابعة مستمرة", desc: "رعاية ما بعد الإجراء حتى الشفاء" },
                ].map((feature, index) => (
                  <div
                    key={index}
                    className="flex items-start gap-4 rounded-2xl bg-card p-4 shadow-sm border border-border"
                  >
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
                      <feature.icon className="h-6 w-6" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-foreground">{feature.title}</h3>
                      <p className="text-sm text-muted-foreground">{feature.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            
            {/* Decorative elements */}
            <div className="absolute -top-4 -right-4 h-24 w-24 rounded-full bg-accent/30 blur-2xl" />
            <div className="absolute -bottom-4 -left-4 h-32 w-32 rounded-full bg-primary/20 blur-3xl" />
          </div>
        </div>
      </div>
    </section>
  )
}
