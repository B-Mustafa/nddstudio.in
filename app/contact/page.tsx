import { pageMetadata, pages } from "@/lib/site";
import ContactClient from "./ContactClient";

export const metadata = pageMetadata("/contact", pages["/contact"]);

export default function ContactPage() {
  return <ContactClient />;
}
