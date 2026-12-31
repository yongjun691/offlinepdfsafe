import { LandingPage } from "@/components/LandingPage";
import { homePage, pageMetadata } from "@/config/pages";

export const metadata = pageMetadata(homePage);

export default function Page() {
  return <LandingPage content={homePage} />;
}
