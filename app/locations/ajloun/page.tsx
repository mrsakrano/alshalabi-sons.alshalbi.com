import { Metadata } from "next"
import { CityPage } from "@/components/city-page"

export const metadata: Metadata = {
  title: "مطهر اولاد في عجلون | عيادة أبو زيد الشلبي - خدمات متخصصة",
  description: "مطهر اولاد متخصص في عجلون - عيادة أبو زيد الشلبي توفر خدمات التطهير الآمنة للأطفال في عجلون مع خبرة عائلية تمتد لأكثر من 100 عام",
  keywords: "مطهر اولاد في عجلون، مطهر اولاد عجلون، تطهير آمن عجلون، عيادة تطهير عجلون، ختان أطفال عجلون",
  openGraph: {
    title: "مطهر اولاد في عجلون | عيادة أبو زيد الشلبي",
    description: "مطهر اولاد متخصص في عجلون - خدمات التطهير الآمنة للأطفال",
    locale: "ar_JO",
    type: "website",
  },
}

export default function AjlounPage() {
  return <CityPage cityName="عجلون" cityNameEn="ajloun" />
}
