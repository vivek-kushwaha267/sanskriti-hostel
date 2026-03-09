import AdditionalPerks from "./AdditionalPerks";
import Facilitieshero from "./Faclitieshero";
import FitnessRecreation from "./FitnessRecreation";
import FoodDiningSection from "./FoodDiningSection";
import HighSpeedWifi from "./Highspeed";
import HousekeepingLaundry from "./HousekeepingLaundry";
import StudyZone from "./StudyZone";


export default function Page() {
  return (
   <>
   <Facilitieshero/>
   <FoodDiningSection/>
   <HighSpeedWifi/>
   <StudyZone/>
   <FitnessRecreation/>
   <HousekeepingLaundry/>
   <AdditionalPerks/>
   </>
  )
}

