import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"

const faqs = [
  {
    question: "ما هي أوقات العمل في العيادة؟",
    answer: "نستقبلكم طوال أيام الأسبوع بناءً على حجز مسبق لضمان تقديم أفضل رعاية لطفلك دون انتظار. يرجى التواصل معنا لتحديد الموعد المناسب لك ولطفلك.",
  },
  {
    question: "ما هي فترة التعافي المعتادة بعد إجراء الختان؟",
    answer: "في معظم الحالات، يستغرق التعافي الأولي من 3 إلى 5 أيام، بينما يكتمل الشفاء تماماً خلال أسبوع إلى أسبوعين. سنقوم بتزويدك بكافة التعليمات الطبية اللازمة للعناية بطفلك خلال هذه الفترة لضمان شفاء سريع وآمن.",
  },
  {
    question: "كيف أجهز طفلي للإجراء الطبي؟",
    answer: "ننصح بإطعام الطفل قبل الإجراء بفترة قصيرة ليكون هادئاً، وإحضار ملابس قطنية فضفاضة وحفاضات إضافية. سنقوم بشرح كافة التفاصيل والخطوات لك قبل البدء لضمان راحتك وراحة طفلك وتخفيف أي توتر.",
  },
  {
    question: "كيف يمكنني حجز موعد؟",
    answer: "يمكنك حجز موعد بسهولة من خلال التواصل معنا مباشرة عبر صفحتنا على الفيسبوك أو من خلال أرقام التواصل المتاحة. فريقنا مستعد للرد على استفساراتك وتحديد الوقت الأنسب لك.",
  },
  {
    question: "هل الإجراء آمن؟",
    answer: "نعم، الإجراء آمن تماماً. نستخدم أحدث الأساليب الطبية ونلتزم بأعلى معايير التعقيم والنظافة. خبرتنا الطويلة التي تمتد لأكثر من 100 عام تضمن لك ولطفلك أفضل رعاية ممكنة.",
  },
]

export function FAQSection() {
  return (
    <section id="faq" className="py-16 lg:py-24 bg-card border-t border-border">
      <div className="mx-auto max-w-4xl px-4 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-foreground sm:text-4xl mb-4">الأسئلة الشائعة</h2>
          <div className="w-24 h-1 bg-primary mx-auto rounded-full" />
          <p className="mt-4 text-lg text-muted-foreground">
            إجابات على أكثر الأسئلة شيوعاً حول خدماتنا وإجراءاتنا.
          </p>
        </div>
        
        <Accordion type="single" collapsible className="w-full space-y-4">
          {faqs.map((faq, index) => (
            <AccordionItem 
              key={index} 
              value={`item-${index}`}
              className="border border-border rounded-xl px-6 data-[state=open]:bg-primary/5"
            >
              <AccordionTrigger className="text-right hover:no-underline py-4">
                <span className="font-semibold text-foreground text-base">{faq.question}</span>
              </AccordionTrigger>
              <AccordionContent className="text-muted-foreground leading-relaxed pb-4">
                {faq.answer}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  )
}
