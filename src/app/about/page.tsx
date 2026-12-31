import { InfoPage } from "@/components/InfoPage";
import { infoPages } from "@/config/infoPages";
import { pageMetadata } from "@/config/pages";
import { site } from "@/config/site";

export const metadata = pageMetadata(infoPages.about);

export default function Page() {
  return (
    <InfoPage title={`About ${site.name}`}>
      <p>
        People redact a document because it contains something private. Unlike cloud-based PDF tools that upload files to remote servers,{" "}
        {site.name} processes the document on your own device.
      </p>

      <h2>Your browser does the work</h2>
      <p>
        Modern browsers can open, draw and write PDF files by themselves. This site gives your browser the code to do that, and your file
        never has to leave your device. There is no account, no upload and no database of documents. Once the page is ready, you can
        disconnect from the internet and keep working.
      </p>

      <h2>Why a black box isn&apos;t enough</h2>
      <p>
        A PDF page is a set of instructions: put this text here, draw that line there. When you add a black rectangle in an ordinary
        editor, the instruction for the text underneath often stays in the file. Selecting the area and copying it can be enough to
        reveal the words.
      </p>

      <h2>How rasterization removes the text</h2>
      <p>When you export with flattening on, your browser does the following:</p>
      <ul>
        <li>It draws each page as an image at twice the normal size.</li>
        <li>It replaces every pixel inside your boxes with solid black.</li>
        <li>It creates an empty PDF and places the finished images in it.</li>
      </ul>
      <p>
        The new file is never given the original text, so there is nothing to uncover beneath the black areas. The document&apos;s title,
        author and software details are cleared as well.
      </p>

      <h2>What it can&apos;t do</h2>
      <p>
        The tool removes what you cover, but it can&apos;t know everything that is private to you. Automatic detection looks for a few common
        patterns and misses names, addresses and scanned text. Flattened pages also lose searchable text and can&apos;t be read by screen
        readers. Always check the result before you share it.
      </p>

      <h2>How it stays free</h2>
      <p>
        The site may be supported by ads and partner links, which we keep away from the upload and download buttons. The{" "}
        <a href="/privacy-policy">Privacy Policy</a> explains the cookies involved. If you have a question or an idea, please{" "}
        <a href="/contact">get in touch</a>.
      </p>
    </InfoPage>
  );
}
