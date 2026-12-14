import { pageMetadata, pages } from "@/lib/site";
import ServicesClient from "./ServicesClient";

export const metadata = pageMetadata("/services", pages["/services"]);

export default function ServicesPage() {
  return <ServicesClient />;
}
