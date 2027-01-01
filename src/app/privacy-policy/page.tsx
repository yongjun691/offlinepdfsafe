import { CookiePreferencesButton } from "@/components/CookiePreferencesButton";
import { InfoPage } from "@/components/InfoPage";
import { infoPages } from "@/config/infoPages";
import { pageMetadata } from "@/config/pages";
import { site } from "@/config/site";

export const metadata = pageMetadata(infoPages.privacy);

export default function Page() {
  const email = <a href={`mailto:${site.email}`}>{site.email}</a>;
  return (
    <InfoPage title="Privacy Policy" updated="January 1, 2027">
      <p>
        This policy explains what happens to your information when you use {site.name} at {site.domain}. In short, your PDF files stay on
        your device, analytics is off unless you accept it, and advertising is handled separately from your documents.
      </p>

      <h2>Local PDF Processing</h2>
      <p>
        The PDF files you open, including their contents, file names and metadata, are processed only in your browser&apos;s memory. They
        are never sent to or stored on a server, so we cannot see, keep or recover them. The file is cleared from the tool when you close
        or reload the page. The copy you download is saved only where your browser puts it.
      </p>

      <h2>Storage the Site Needs</h2>
      <p>
        To work offline, the site saves its own code, fonts and pages in your browser&apos;s cache. It also saves your cookie choice in
        local storage so we don&apos;t ask on every visit. Neither includes your PDFs. You can clear both in your browser settings.
      </p>

      <h2>Hosting</h2>
      <p>
        The site is hosted on Cloudflare. When you load a page, Cloudflare processes technical data such as your IP address, browser type
        and the page requested in order to deliver the site and protect it from abuse. We rely on our legitimate interest in running a
        secure website for this. See the <a href="https://www.cloudflare.com/privacypolicy/">Cloudflare Privacy Policy</a>.
      </p>

      <h2>Google Analytics &amp; Cookies</h2>
      <p>
        We may use Google Analytics 4 to understand how the site is used. It loads only after you click &quot;Accept Analytics&quot;. Until
        then, its script is not requested and no usage events are sent. If you accept, Google Analytics sets cookies with a random
        identifier and collects information such as pages visited, approximate location, device and browser type. We see combined usage
        statistics and don&apos;t use them to identify you.
      </p>
      <p>
        We also count five actions: opening the sample PDF, downloading a redacted PDF, downloading a merged PDF, clicking our storage
        recommendation and clicking a link to our sister site, including where on the page that link was. These events contain no file names
        or document contents.
      </p>
      <p>
        You can change your mind at any time. Open the preferences below or use the Cookie Preferences link in the footer, then choose
        &quot;Reject Non-Essential&quot;. This stops analytics and deletes its cookies from this site. Google describes its own use of the
        data on <a href="https://policies.google.com/technologies/partner-sites">its partner sites page</a>.
      </p>
      <p className="font-medium text-brand-700 underline">
        <CookiePreferencesButton label="Open Cookie Preferences" />
      </p>

      <h2>Google AdSense &amp; Third-Party Advertising</h2>
      <p>We may show ads through Google AdSense to keep the tool free.</p>
      <ul>
        <li>
          Third-party vendors, including Google, use cookies to serve ads based on a user&apos;s prior visits to this website or other
          websites.
        </li>
        <li>
          Google&apos;s use of advertising cookies enables it and its partners to serve ads to you based on your visits to this site and
          other sites on the internet.
        </li>
        <li>
          You can opt out of personalized advertising in <a href="https://adssettings.google.com">Google Ads Settings</a>. You can also opt
          out of some other vendors&apos; use of cookies for personalized advertising at{" "}
          <a href="https://optout.aboutads.info/">optout.aboutads.info</a>.
        </li>
      </ul>
      <p>We never pass your files or anything in them to advertisers.</p>

      <h2>Affiliate Links Disclosure</h2>
      <p>
        Some links on this site may be affiliate links. If you click one, the partner may set its own cookies to record that you came from
        our site, and we may earn a commission if you sign up, at no additional cost to you. The partner&apos;s own privacy policy applies
        on its site.
      </p>

      <h2>GDPR Rights (EEA and UK)</h2>
      <p>
        If you are in the European Economic Area or the UK, we rely on your consent for analytics cookies. You have the right to access,
        correct or delete your personal data, to receive a copy of it, to restrict or object to its use, and to withdraw consent at any
        time. Withdrawing consent does not affect earlier use. You can also complain to your local data protection authority. Google and
        Cloudflare may process data in the United States and other countries under the safeguards described in their policies.
      </p>

      <h2>CCPA/CPRA Rights (California)</h2>
      <p>
        California residents can ask what personal information we have collected about them, request that it be corrected or deleted, and
        opt out of its sale or sharing. We will not treat you differently for using these rights. We don&apos;t sell personal information
        for money. Some uses of advertising or analytics cookies may count as &quot;sharing&quot; under California law. To opt out, open Your
        Privacy Choices in the footer and choose &quot;Reject Non-Essential&quot;. If your browser sends a Global Privacy Control signal, we
        treat it as a rejection of non-essential cookies unless you choose otherwise here.
      </p>
      <p>
        To make any privacy request, email {email}. We may need to ask for details to confirm the request is yours. Because we never
        receive your PDFs, we have no documents to provide or delete.
      </p>

      <h2>When You Email Us</h2>
      <p>
        We receive your email address and whatever you include. We use it to reply and to fix the problem you report. Please don&apos;t send
        us confidential documents.
      </p>

      <h2>Children&apos;s Privacy</h2>
      <p>
        This site is not intended for children under 13, or under 16 in EEA countries where that is the age of digital consent. We do not
        knowingly collect their personal information. If you believe a child has given us personal information, email us and we will delete
        it.
      </p>

      <h2>Changes and Contact</h2>
      <p>
        If this policy changes, we will update this page and the date at the top. Questions? Email {email} or see our{" "}
        <a href="/contact">contact page</a>.
      </p>
    </InfoPage>
  );
}
