import { pageMetadata, pages } from "@/lib/site";
import AboutClient from "./AboutClient";

export const metadata = pageMetadata("/about", pages["/about"]);

export default function AboutPage() {
  return <AboutClient />;
}
