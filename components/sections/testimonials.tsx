import { Star, Quote } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"

const testimonials = [
  {
    content: "تجربة رائعة جداً. أسلوب محترف ونظافة عالية. أنصح بها كل الآباء الباحثين عن خدمة موثوقة لأطفالهم.",
    author: "أبو محمد",
    role: "والد طفل",
    initials: "أ.م",
  },
  {
    content: "أنصح بشدة بعيادة أبو زيد الشلبي. نظافة، تعقيم، ومتابعة مستمرة بعد الإجراء. شكراً لكم على جهودكم واهتمامكم بأدق التفاصيل.",
    author: "أبو أحمد",
    role: "والد طفل",
    initials: "أ.أ",
  },
  {
    content: "كنت متخوفة جداً من الإجراء لطفلي، ولكن أبو زيد طمأننا وشرح لنا كل الخطوات. تمت العملية بسلاسة تامة. بارك الله فيكم.",
    author: "أم يوسف",
    role: "والدة طفل",
    initials: "أ.ي",
  },
]

export function TestimonialsSection() {
  return (
    <section id="testimonials" className="py-16 lg:py-24 bg-background">
      <div className="mx-auto max-w-7xl px-4 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-foreground sm:text-4xl mb-4">آراء عملائنا</h2>
          <div className="w-24 h-1 bg-primary mx-auto rounded-full" />
          <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto">
            ثقة الآباء والأمهات هي أغلى ما نملك. إليكم بعض آرائهم حول تجربتهم معنا.
          </p>
        </div>
        
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {testimonials.map((testimonial, index) => (
            <Card key={index} className="relative border-border">
              <CardContent className="pt-8 pb-6">
                <div className="absolute top-6 left-6 text-primary/20">
                  <Quote className="h-10 w-10" />
                </div>
                
                <div className="flex gap-1 mb-4">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="h-5 w-5 fill-accent text-accent" />
                  ))}
                </div>
                
                <p className="text-muted-foreground leading-relaxed mb-6 relative z-10 text-base">
                  {`"${testimonial.content}"`}
                </p>
                
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/10 text-primary font-bold">
                    {testimonial.initials}
                  </div>
                  <div>
                    <h4 className="font-semibold text-foreground">{testimonial.author}</h4>
                    <p className="text-sm text-muted-foreground">{testimonial.role}</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
