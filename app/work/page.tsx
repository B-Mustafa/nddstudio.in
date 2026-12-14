import { pageMetadata, pages } from "@/lib/site";
import WorkClient from "./WorkClient";

export const metadata = pageMetadata("/work", pages["/work"]);

export default function WorkPage() {
  return <WorkClient />;
}
