import { Shield, Sparkles, Heart, Stethoscope, Clock, Users } from "lucide-react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"

const services = [
  {
    icon: Shield,
    title: "ختان آمن للمواليد",
    description: "إجراء متخصص للمواليد الجدد بأحدث الأساليب الطبية الآمنة والمعقمة.",
  },
  {
    icon: Stethoscope,
    title: "فحص طبي شامل",
    description: "فحص دقيق قبل وبعد الإجراء لضمان صحة وسلامة طفلك.",
  },
  {
    icon: Sparkles,
    title: "تعقيم بأعلى المعايير",
    description: "نستخدم أحدث أجهزة التعقيم لضمان بيئة نظيفة وآمنة 100%.",
  },
  {
    icon: Heart,
    title: "رعاية ما بعد الإجراء",
    description: "متابعة مستمرة وتعليمات واضحة للعناية بطفلك حتى الشفاء التام.",
  },
  {
    icon: Clock,
    title: "مواعيد مرنة",
    description: "نستقبلكم بناءً على حجز مسبق لضمان الخصوصية وتقليل وقت الانتظار.",
  },
  {
    icon: Users,
    title: "خبرة عائلية متوارثة",
    description: "أكثر من 100 عام من الخبرة المتوارثة في تقديم هذه الخدمة المتخصصة.",
  },
]

export function ServicesSection() {
  return (
    <section id="services" className="py-16 lg:py-24 bg-card">
      <div className="mx-auto max-w-7xl px-4 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-foreground sm:text-4xl mb-4">خدماتنا المتخصصة</h2>
          <div className="w-24 h-1 bg-primary mx-auto rounded-full" />
          <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto">
            نقدم مجموعة شاملة من الخدمات المتخصصة لضمان راحة طفلك وطمأنينتك
          </p>
        </div>
        
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {services.map((service, index) => (
            <Card key={index} className="group hover:shadow-lg transition-shadow duration-300 border-border">
              <CardHeader>
                <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-primary/10 text-primary mb-4 group-hover:bg-primary group-hover:text-primary-foreground transition-colors duration-300">
                  <service.icon className="h-7 w-7" />
                </div>
                <CardTitle className="text-xl">{service.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-base leading-relaxed">
                  {service.description}
                </CardDescription>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
