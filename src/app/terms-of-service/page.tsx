import { InfoPage } from "@/components/InfoPage";
import { infoPages } from "@/config/infoPages";
import { pageMetadata } from "@/config/pages";
import { site } from "@/config/site";

export const metadata = pageMetadata(infoPages.terms);

const OPEN_SOURCE = [
  { name: "pdfjs-dist (PDF.js)", url: "https://github.com/mozilla/pdf.js", notice: "Copyright Mozilla Foundation and contributors. Apache-2.0 License." },
  { name: "pdf-lib", url: "https://github.com/Hopding/pdf-lib", notice: "Copyright (c) 2019 Andrew Dillon. MIT License." },
  {
    name: "lucide-react",
    url: "https://github.com/lucide-icons/lucide",
    notice: "Copyright (c) Lucide Icons and Contributors. ISC License. Some icons are from Feather, copyright (c) Cole Bemis, MIT License.",
  },
];

export default function Page() {
  return (
    <InfoPage title="Terms of Service" updated="January 1, 2027">
      <p>
        These terms apply when you use {site.name} at {site.domain}. By using the site, you agree to them. If you don&apos;t agree, please
        don&apos;t use the site.
      </p>

      <h2>What the Service Does</h2>
      <p>
        {site.name} is a free tool for redacting, sanitizing, flattening and merging PDF files. It runs in your browser. We don&apos;t
        receive your files, so we can&apos;t check, back up or restore them. Keep a copy of every original.
      </p>

      <h2>As-Is / No Warranty</h2>
      <p>
        The software and the site are provided &quot;as is&quot; and &quot;as available&quot;, without warranties of any kind, whether express
        or implied. This includes any implied warranties of merchantability, fitness for a particular purpose and non-infringement. We
        don&apos;t promise that the tool will be free of errors, always available or able to detect all sensitive information.
      </p>
      <p>
        <strong>You are solely responsible for checking the final PDF</strong> before you share, file or publish it. At a minimum:
      </p>
      <ul>
        <li>Open the downloaded file and review every page.</li>
        <li>Confirm that everything private is fully covered. Automatic detection misses some information.</li>
        <li>Try to select, search and copy the text you meant to remove.</li>
        <li>Make sure the recipient accepts a redacted, flattened or merged copy.</li>
      </ul>

      <h2>Limitation of Liability</h2>
      <p>
        To the fullest extent allowed by law, we are not liable for any indirect, incidental, special or consequential damages arising from
        your use of the site or your inability to use it. This includes damages caused by missed or incomplete redaction, browser or device
        errors, lost or corrupted files, or the disclosure or leak of information, even if we were told such damages were possible.
      </p>
      <p>
        Some places don&apos;t allow these limits, so parts of this section may not apply to you. Nothing in these terms limits liability or
        consumer rights that cannot be limited by law.
      </p>

      <h2>Not Legal, Tax, or Compliance Advice</h2>
      <p>
        Nothing on this site is legal, tax, medical or compliance advice. We are not affiliated with the IRS or any government agency, and we
        don&apos;t act as a HIPAA Business Associate. We don&apos;t promise that a document made with this tool meets the requirements of a
        court, an agency or a law such as HIPAA or the GDPR. Ask a qualified professional if you are unsure.
      </p>

      <h2>Acceptable Use</h2>
      <p>
        Only use documents that you have the right to use. Don&apos;t use the tool to break the law, to commit fraud or to hide information
        that you are required to disclose. Don&apos;t try to disrupt the site or misuse its ads.
      </p>

      <h2>Ads, Affiliate Links and Other Websites</h2>
      <p>
        The site may show ads and affiliate links. We may earn a commission if you sign up through an affiliate link, at no additional cost
        to you. We don&apos;t control other companies&apos; services and aren&apos;t responsible for them. The{" "}
        <a href="/privacy-policy">Privacy Policy</a> explains the cookies involved.
      </p>

      <h2>Open-Source Software Notices</h2>
      <p>This site is built with open-source software, including:</p>
      <ul>
        {OPEN_SOURCE.map(({ name, url, notice }) => (
          <li key={name}>
            <a href={url}>{name}</a>: {notice}
          </li>
        ))}
      </ul>
      <p>
        Read the full license texts for these and other included packages in our{" "}
        <a href="/third-party-licenses.txt">third-party license file</a>. Product names belong to their owners and don&apos;t imply
        endorsement.
      </p>

      <h2>Changes and Contact</h2>
      <p>
        We may update the site or these terms. The date at the top shows the latest version, and using the site after a change means you
        accept it. Send questions to <a href={`mailto:${site.email}`}>{site.email}</a>.
      </p>
    </InfoPage>
  );
}
