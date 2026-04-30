import { Metadata } from "next"
import { CityPage } from "@/components/city-page"

export const metadata: Metadata = {
  title: "مطهر اولاد في المفرق | عيادة أبو زيد الشلبي - خدمات متخصصة",
  description: "مطهر اولاد متخصص في المفرق - عيادة أبو زيد الشلبي توفر خدمات التطهير الآمنة للأطفال في المفرق مع خبرة عائلية تمتد لأكثر من 100 عام",
  keywords: "مطهر اولاد الشلبي المفرق، مطهر اولاد في المفرق، تطهير آمن المفرق، عيادة تطهير المفرق، ختان أطفال المفرق",
  openGraph: {
    title: "مطهر اولاد في المفرق | عيادة أبو زيد الشلبي",
    description: "مطهر اولاد متخصص في المفرق - خدمات التطهير الآمنة للأطفال",
    locale: "ar_JO",
    type: "website",
  },
}

export default function MafraqPage() {
  return <CityPage cityName="المفرق" cityNameEn="mafraq" />
}
