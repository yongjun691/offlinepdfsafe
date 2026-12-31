import { LandingPage } from "@/components/LandingPage";
import { getLandingPage, pageMetadata } from "@/config/pages";

const content = getLandingPage("/redact-medical-records-pdf");

export const metadata = pageMetadata(content);

export default function Page() {
  return <LandingPage content={content} />;
}
