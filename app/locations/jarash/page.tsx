import { Metadata } from "next"
import { CityPage } from "@/components/city-page"

export const metadata: Metadata = {
  title: "مطهر اولاد في جرش | عيادة أبو زيد الشلبي - خدمات متخصصة",
  description: "مطهر اولاد متخصص في جرش - عيادة أبو زيد الشلبي توفر خدمات التطهير الآمنة للأطفال في جرش مع خبرة عائلية تمتد لأكثر من 100 عام",
  keywords: "مطهر اولاد الشلبي جرش، مطهر اولاد في جرش، تطهير آمن جرش، عيادة تطهير جرش، ختان أطفال جرش",
  openGraph: {
    title: "مطهر اولاد في جرش | عيادة أبو زيد الشلبي",
    description: "مطهر اولاد متخصص في جرش - خدمات التطهير الآمنة للأطفال",
    locale: "ar_JO",
    type: "website",
  },
}

export default function JarashPage() {
  return <CityPage cityName="جرش" cityNameEn="jarash" />
}
