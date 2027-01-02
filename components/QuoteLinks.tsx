import Link from "next/link";
import { enquiryPath, whatsappLink, type Enquiry } from "@/data/enquiries";

export default function QuoteLinks({ service, label = "Request a quote", source }: {
  service: Enquiry; label?: string; source?: string;
}) {
  return (
    <div className="mt-6 flex flex-wrap gap-x-5 gap-y-2 items-center text-sm">
      <Link href={enquiryPath(service, source)} className="inline-block rounded-lg bg-orange text-void font-semibold px-5 py-3 hover:underline">
        {label} <span aria-hidden="true">→</span>
      </Link>
      <a href={whatsappLink(service)} target="_blank" rel="noopener noreferrer"
        className="py-3 font-medium underline underline-offset-4 decoration-orange hover:decoration-current">
        Ask on WhatsApp <span aria-hidden="true">→</span>
      </a>
    </div>
  );
}
