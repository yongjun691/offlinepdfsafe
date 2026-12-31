import { InfoPage } from "@/components/InfoPage";
import { infoPages } from "@/config/infoPages";
import { pageMetadata } from "@/config/pages";
import { site } from "@/config/site";

export const metadata = pageMetadata(infoPages.contact);

export default function Page() {
  return (
    <InfoPage title="Contact us">
      <p>
        Questions, feedback and bug reports are welcome. Email us at <a href={`mailto:${site.email}`}>{site.email}</a>.
      </p>

      <h2>Reporting a bug</h2>
      <p>These details help us find the problem faster:</p>
      <ul>
        <li>What you were trying to do, and what happened instead</li>
        <li>The exact error message, if there was one</li>
        <li>Your browser and device, such as Chrome on Windows or Safari on iPhone</li>
        <li>The approximate file size and number of pages</li>
        <li>Whether the same thing happens with the sample bank statement</li>
      </ul>
      <p>
        <a href={`mailto:${site.email}?subject=${encodeURIComponent("Bug report")}`}>Email a bug report</a>
      </p>

      <h2>Please don&apos;t send private documents</h2>
      <p>
        We never need your actual file. If a screenshot would help, cover any personal details first. If you think redacted information can
        be recovered from an exported PDF, tell us the steps and use a file with made-up data.
      </p>

      <h2>Before you write</h2>
      <p>
        We can&apos;t recover a lost file or undo a redaction, because your documents never reach us. Go back to your original PDF if you need
        the hidden information again.
      </p>
    </InfoPage>
  );
}
