import { Metadata } from "next"
import { CityPage } from "@/components/city-page"

export const metadata: Metadata = {
  title: "مطهر اولاد في عمان | عيادة أبو زيد الشلبي - خدمات متخصصة",
  description: "مطهر اولاد متخصص في عمان - عيادة أبو زيد الشلبي توفر خدمات التطهير الآمنة للأطفال في عمان مع خبرة عائلية تمتد لأكثر من 100 عام",
  keywords: "مطهر اولاد في عمان، مطهر اولاد عمان، تطهير آمن للأطفال عمان، عيادة تطهير عمان، ختان أطفال عمان",
  openGraph: {
    title: "مطهر اولاد في عمان | عيادة أبو زيد الشلبي",
    description: "مطهر اولاد متخصص في عمان - خدمات التطهير الآمنة للأطفال",
    locale: "ar_JO",
    type: "website",
  },
}

export default function AmmanPage() {
  return <CityPage cityName="عمان" cityNameEn="amman" />
}
