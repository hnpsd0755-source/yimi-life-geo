import { permanentRedirect } from "next/navigation";
import { clinicalThermometersHref } from "@/data/thermometerModels";

export default function WearableTemperaturePatchPage() {
  permanentRedirect(clinicalThermometersHref);
}
