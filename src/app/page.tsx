import ContactSection from "@/components/home/ContactSection";
import Hero from "@/components/home/Hero";
import RoomsSection from "@/components/home/RoomsSection";
import SafetyPromise from "@/components/home/SafetyPromise";
import SocialWall from "@/components/home/SocialWall";
import Testimonials from "@/components/home/Testimonials";
import TheVibe from "@/components/home/TheVibe";

export default function Page() {
  return (
   <>
   <Hero/>
   
   <TheVibe/>
   <SafetyPromise/>
   <RoomsSection/>
   <Testimonials/>
   <SocialWall/>
   <ContactSection/>
   </>
  )
}
