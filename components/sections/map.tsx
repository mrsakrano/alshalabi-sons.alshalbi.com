import { MapPin, Navigation } from "lucide-react"
import { Button } from "@/components/ui/button"

export function MapSection() {
  return (
    <section className="py-16 lg:py-24 bg-card border-t border-border">
      <div className="mx-auto max-w-6xl px-4 lg:px-8">
        <div className="text-center mb-10">
          <h2 className="text-3xl font-bold text-foreground sm:text-4xl mb-4">موقع العيادة</h2>
          <div className="w-24 h-1 bg-primary mx-auto rounded-full" />
          <p className="mt-4 text-lg text-muted-foreground">
            إربد - شارع عين جالوت (بالقرب من دوار شركة الكهرباء)
          </p>
        </div>
        
        <div className="rounded-3xl overflow-hidden border border-border shadow-sm">
          <iframe 
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3364.7!2d35.8497!3d32.5556!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x151c77e4ad52f!2sIrbid!5e0!3m2!1sen!2sjo!4v1635000000000!5m2!1sar!2sjo"
            width="100%"
            height="400"
            style={{ border: 0 }}
            allowFullScreen
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            title="موقع العيادة على الخريطة"
            className="w-full"
          />
        </div>
        
        <div className="mt-6 flex flex-col sm:flex-row items-center justify-center gap-4">
          <div className="flex items-center gap-2 text-muted-foreground">
            <MapPin className="h-5 w-5 text-primary" />
            <span>إربد، الأردن</span>
          </div>
          <Button asChild variant="outline" className="gap-2">
            <a 
              href="https://maps.google.com/?q=32.5556,35.8497" 
              target="_blank" 
              rel="noopener noreferrer"
            >
              <Navigation className="h-4 w-4" />
              الحصول على الاتجاهات
            </a>
          </Button>
        </div>
      </div>
    </section>
  )
}
