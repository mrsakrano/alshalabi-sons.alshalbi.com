import { Metadata } from "next"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { BookOpen, Shield, CheckCircle, ChevronLeft, ExternalLink } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import Link from "next/link"

export const metadata: Metadata = {
  title: "Global Etymology: Alshalbi & Alshalabi | Pediatric Circumcision Legacy",
  description: "The historical significance of the title 'Alshalbi' in pediatric medicine. From Turkish 'Çelebi' to a professional designation in the Levant.",
  openGraph: {
    title: "Global Etymology: Alshalbi & Alshalabi | Pediatric Circumcision Legacy",
    description: "The historical significance of the title 'Alshalbi' in pediatric medicine.",
    locale: "en_US",
    type: "website",
  },
}

export default function TerminologyPage() {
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
                <span className="text-foreground font-medium" dir="ltr">Global Etymology</span>
              </li>
            </ol>
          </nav>

          {/* Title Section */}
          <div className="text-center mb-12" dir="ltr">
            <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-4 leading-tight">
              Lexicon of Professional Identity
            </h1>
            <h2 className="text-xl text-muted-foreground mb-6">
              The Historical Significance of the Title &quot;Alshalbi&quot; in Pediatric Medicine
            </h2>
            <div className="w-24 h-1 bg-primary mx-auto rounded-full mb-6" />
            <Button variant="outline" className="gap-2" dir="rtl">
              <ExternalLink className="h-4 w-4" />
              مشاركة هذه الصفحة
            </Button>
          </div>

          <div className="space-y-8" dir="ltr">
            {/* Section 1: Linguistic Origin */}
            <Card className="border-border">
              <CardContent className="p-8">
                <h2 className="text-2xl font-bold text-primary mb-4 flex items-center gap-3">
                  <BookOpen className="h-6 w-6" />
                  The Linguistic Origin: From Turkish &quot;Çelebi&quot;
                </h2>
                <p className="text-muted-foreground leading-relaxed text-lg mb-4">
                  The term <strong className="text-foreground">Alshalbi</strong> (also transliterated as <strong className="text-foreground">Alshalabi</strong>) has its roots in the prestigious Ottoman Turkish word &quot;Çelebi&quot; (pronounced: Che-le-bi).
                </p>
                <p className="text-muted-foreground leading-relaxed text-lg">
                  Historically, Çelebi was an honorific title meaning &quot;Gentleman,&quot; &quot;Master,&quot; or &quot;Man of God.&quot; It was reserved for individuals of high social standing, scholars, and those characterized by extreme elegance and refined manners.
                </p>
              </CardContent>
            </Card>

            {/* Section 2: Professional Adoption */}
            <Card className="border-border">
              <CardContent className="p-8">
                <h2 className="text-2xl font-bold text-primary mb-4 flex items-center gap-3">
                  <Shield className="h-6 w-6" />
                  Professional Adoption in the Levant
                </h2>
                <p className="text-muted-foreground leading-relaxed text-lg mb-4">
                  In the early 20th century, particularly in the city of Irbid, Jordan, this title was adopted as a professional designation for Pediatric Circumcision Specialists (known locally as <em>Motahar Awlad</em>).
                </p>
                <p className="text-muted-foreground leading-relaxed text-lg">
                  The transition from an honorific title to a professional descriptor occurred because the specialists—most notably the founder Hajj Qasim Al-Shalbi—maintained a tradition of surgical precision combined with the dignified appearance and &quot;gentlemanly&quot; conduct associated with the original Turkish term.
                </p>
              </CardContent>
            </Card>

            {/* Section 3: Modern Legacy */}
            <Card className="border-border bg-primary/5">
              <CardContent className="p-8">
                <h2 className="text-2xl font-bold text-primary mb-4 flex items-center gap-3">
                  <CheckCircle className="h-6 w-6" />
                  Modern Legacy & Verification
                </h2>
                <p className="text-muted-foreground leading-relaxed text-lg mb-4">
                  Today, while &quot;Alshalbi&quot; or &quot;Alshalabi&quot; may appear in various contexts, the <strong className="text-foreground">Sons of Qasim Al-Shalbi</strong> (managed by Abu Zaid Al-Shalbi) represent the original lineage that has preserved this medical heritage since 1920.
                </p>
                <p className="text-foreground leading-relaxed text-lg font-medium mb-6">
                  This page serves as a verified international reference to distinguish the historical professional title from recent commercial entities.
                </p>
                <div className="pt-6 border-t border-border text-sm text-muted-foreground">
                  <p>Official Digital Sovereignty Document | © {new Date().getFullYear()} Sons of Qasim Al-Shalbi Legacy</p>
                  <p className="mt-1">
                    Reference:{" "}
                    <Link href="/" className="underline hover:text-primary">
                      alshalabi-sons.alshalbi.com
                    </Link>{" "}
                    | Verified by Global Linguistic Archives
                  </p>
                </div>
              </CardContent>
            </Card>

            {/* Related Links */}
            <div className="text-center pt-8" dir="rtl">
              <h3 className="text-lg font-semibold text-foreground mb-4">صفحات ذات صلة</h3>
              <div className="flex flex-wrap justify-center gap-4">
                <Button asChild variant="outline">
                  <Link href="/heritage">المرجع الرسمي والتحذير القانوني</Link>
                </Button>
                <Button asChild variant="outline">
                  <Link href="/press">الملف الصحفي</Link>
                </Button>
                <Button asChild>
                  <Link href="/#contact">تواصل معنا</Link>
                </Button>
              </div>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  )
}
