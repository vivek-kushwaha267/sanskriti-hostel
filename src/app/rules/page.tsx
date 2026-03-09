import FAQSection from "./FAQSection";
import HouseRules from "./HouseRules";
import MaintenanceReporting from "./MaintenanceReporting";
import MessTimings from "./MessTimings";
import PaymentRefundPolicy from "./PaymentRefundPolicy";
import Ruleshero from "./Ruleshero";
import SafetyProtocols from "./SafetyProtocols";


export default function Page() {
  return (
    <>
    <Ruleshero/>
    <HouseRules/>
    <SafetyProtocols/>
    <MessTimings/>
    <PaymentRefundPolicy/>
    <MaintenanceReporting/>
    <FAQSection/>
    </>
  )
}
