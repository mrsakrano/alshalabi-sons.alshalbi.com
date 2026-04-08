"use client"

import { useState } from "react"
import Image from "next/image"
import { Phone, Send, Facebook, MapPin } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"

export function ContactSection() {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    message: "",
  })
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)
    
    // Simulate form submission
    await new Promise(resolve => setTimeout(resolve, 1000))
    
    // Open WhatsApp with the form data
    const text = `مرحباً، أنا ${formData.name}%0Aرقم الهاتف: ${formData.phone}%0A${formData.message ? `الرسالة: ${formData.message}` : "أرغب بحجز موعد"}`
    window.open(`https://wa.me/962777246833?text=${text}`, "_blank")
    
    setIsSubmitting(false)
    setSubmitted(true)
    setFormData({ name: "", phone: "", message: "" })
    
    setTimeout(() => setSubmitted(false), 3000)
  }

  return (
    <section id="contact" className="py-16 lg:py-24 bg-background">
      <div className="mx-auto max-w-7xl px-4 lg:px-8">
        {/* Team section */}
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold text-foreground sm:text-4xl mb-4">فريق العمل</h2>
          <div className="w-24 h-1 bg-primary mx-auto rounded-full mb-8" />
          
          <Card className="max-w-md mx-auto border-border">
            <CardContent className="pt-8">
              <div className="w-32 h-32 rounded-full overflow-hidden border-4 border-primary/20 mx-auto mb-4 shadow-lg">
                <Image
                  src="/images/abu-zaid.png"
                  alt="أبو زيد الشلبي"
                  width={128}
                  height={128}
                  className="object-cover object-top w-full h-full"
                />
              </div>
              <h3 className="text-2xl font-bold text-foreground mb-2">أبو زيد الشلبي</h3>
              <p className="text-muted-foreground mb-6">خبير متخصص في خدمات الختان الآمنة</p>
              
              <Button asChild className="w-full gap-2" style={{ backgroundColor: "#1877F2" }}>
                <a href="https://web.facebook.com/abuzaidshalbi" target="_blank" rel="noopener noreferrer">
                  <Facebook className="h-5 w-5" />
                  تواصل معي عبر فيسبوك
                </a>
              </Button>
            </CardContent>
          </Card>
        </div>

        {/* Contact grid */}
        <div className="grid gap-8 lg:grid-cols-2 border-t border-border pt-16">
          {/* Contact Info */}
          <div className="space-y-6">
            <h2 className="text-3xl font-bold text-foreground">هل لديك أسئلة؟</h2>
            <p className="text-lg text-muted-foreground leading-relaxed">
              نحن هنا للإجابة على كافة استفساراتكم وتقديم الدعم اللازم. يمكنك التواصل معنا مباشرة أو تعبئة نموذج الحجز وسنقوم بالرد عليك في أقرب وقت.
            </p>
            
            <div className="space-y-4">
              <Button 
                asChild 
                size="lg" 
                className="w-full gap-2 text-white"
                style={{ backgroundColor: "#25D366" }}
              >
                <a href="https://wa.me/962777246833" target="_blank" rel="noopener noreferrer">
                  <Phone className="h-5 w-5" />
                  تواصل معنا عبر واتساب
                </a>
              </Button>
              
              <div className="flex items-start gap-3 p-4 rounded-xl bg-muted">
                <MapPin className="h-6 w-6 text-primary shrink-0 mt-0.5" />
                <div>
                  <h4 className="font-semibold text-foreground">موقع العيادة</h4>
                  <p className="text-muted-foreground">إربد - شارع عين جالوت (بالقرب من دوار شركة الكهرباء)</p>
                </div>
              </div>
            </div>
          </div>

          {/* Booking Form */}
          <Card className="border-border">
            <CardHeader>
              <CardTitle className="text-2xl">احجز موعداً</CardTitle>
              <CardDescription>املأ النموذج وسنتواصل معك قريباً</CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label htmlFor="name" className="block text-sm font-medium text-foreground mb-2">
                    الاسم الكامل
                  </label>
                  <Input
                    id="name"
                    type="text"
                    required
                    placeholder="أدخل اسمك الكامل"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  />
                </div>
                
                <div>
                  <label htmlFor="phone" className="block text-sm font-medium text-foreground mb-2">
                    رقم الهاتف
                  </label>
                  <Input
                    id="phone"
                    type="tel"
                    required
                    dir="ltr"
                    placeholder="07xxxxxxxx"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  />
                </div>
                
                <div>
                  <label htmlFor="message" className="block text-sm font-medium text-foreground mb-2">
                    رسالة قصيرة (اختياري)
                  </label>
                  <Textarea
                    id="message"
                    rows={3}
                    placeholder="اكتب أي استفسار أو ملاحظة هنا..."
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  />
                </div>
                
                <Button type="submit" className="w-full gap-2" disabled={isSubmitting}>
                  {isSubmitting ? (
                    "جاري الإرسال..."
                  ) : submitted ? (
                    "تم الإرسال بنجاح!"
                  ) : (
                    <>
                      <Send className="h-5 w-5" />
                      إرسال الطلب
                    </>
                  )}
                </Button>
              </form>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  )
}
