import { LandingPage } from "@/components/LandingPage";
import { getLandingPage, pageMetadata } from "@/config/pages";

const content = getLandingPage("/remove-pdf-metadata");

export const metadata = pageMetadata(content);

export default function Page() {
  return <LandingPage content={content} />;
}
