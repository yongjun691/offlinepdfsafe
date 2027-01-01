import type { PageContent } from "./pages";
import { site } from "./site";

/** Landing pages for the main tool functions. */
export const corePages: PageContent[] = [
  {
    path: "/redact-pdf-offline",
    navLabel: "Redact PDF offline",
    metaTitle: "Redact PDF Offline: Permanent, No Upload",
    metaDescription:
      "Redact a PDF offline in your browser. Draw boxes or auto-detect SSNs, emails and phone numbers, then destroy the hidden text. No upload, no sign-up.",
    h1: "Redact a PDF Offline. Nothing Leaves Your Device.",
    intro:
      "Load this page, switch on airplane mode and redact your document. Covered text is permanently removed, not just hidden behind a black box.",
    defaultTab: "redact",
    guide: {
      title: "How to redact a PDF without going online",
      sections: [
        {
          heading: "Get the page ready",
          body: "Open this page while you are connected, then click the Works Offline badge. When it says you can disconnect, turn on airplane mode or unplug your network cable. The page has everything it needs from that point, so you can choose a file, redact it and save the result with no connection at all.",
        },
        {
          heading: "Cover the private parts",
          body: "Auto-detect is a quick first pass. It finds US Social Security numbers, email addresses, phone numbers and long card or account numbers in selectable text. Names, street addresses, dates of birth and shorter numbers need your own eyes. Drag a box over each one, and go through every page before you export.",
        },
        {
          heading: "Export and check",
          body: "With flattening on, each page is redrawn as an image, the covered areas are painted black and a new PDF is built from the result. Open the download and try to select or search for something you covered. Nothing should come up. Your original file is never changed, so keep it somewhere safe.",
        },
        {
          heading: "Why work offline at all?",
          body: "Unlike cloud-based PDF tools that upload files to remote servers, this one processes your document on your own device. Working offline lets you confirm that for yourself. If there is no connection, there is nowhere for the file to go.",
        },
      ],
    },
    showSisterTool: true,
    faqs: [
      {
        question: "How do I know the PDF stays on my device?",
        answer:
          "Disconnect from the internet after the page has loaded and redact a file. It still works, because your own browser does all the processing. You can also watch the Network tab in your browser's developer tools.",
      },
      {
        question: "Can I redact a scanned PDF?",
        answer:
          "Yes. Draw boxes by hand on scanned pages. Auto-detect needs selectable text, so it cannot find anything in a scan.",
      },
      {
        question: "Do I need to install software?",
        answer: "No. It runs in an up-to-date version of Chrome, Edge, Firefox or Safari, with nothing to install and no account.",
      },
    ],
  },
  {
    path: "/redact-bank-statement-pdf",
    navLabel: "Redact bank statement",
    metaTitle: "Redact a Bank Statement PDF, No Upload",
    metaDescription:
      "Black out account numbers, balances and transactions on a bank statement PDF before you share it. Runs in your browser with no upload.",
    h1: "Redact Account Numbers on a Bank Statement PDF",
    intro:
      "Sending a statement to a landlord, lender or accountant? Cover account numbers, balances and transactions first, without uploading your finances to a website.",
    defaultTab: "redact",
    guide: {
      title: "What to hide on a bank statement",
      sections: [
        {
          heading: "Account and routing numbers",
          body: "Look at the header, the account summary and the payment slip, since the full account number is often printed in more than one place. Auto-detect finds numbers with 12 to 16 digits, including card numbers in groups of four. Many bank account numbers are shorter, and US routing numbers have nine digits, so cover those by hand. Check images at the end of a statement show both numbers along the bottom edge.",
        },
        {
          heading: "Transactions",
          body: "A list of payments can reveal where you shop, which doctor you see and who you send money to. If the recipient only needs to see your salary or rent payments, cover the lines that have nothing to do with the request.",
        },
        {
          heading: "Details to leave visible",
          body: "Recipients often need your name, the bank's name, the statement period and the figures they asked about. Never change an amount. Hiding a line is redaction, but editing a number could be treated as fraud.",
        },
        {
          heading: "Ask what is accepted",
          body: "Landlords and accountants are often fine with a partly redacted statement. Mortgage lenders and visa offices tend to be stricter and may turn it down. Ask before you send it, and say that you removed unrelated details. That usually avoids a second request.",
        },
      ],
    },
    faqs: [
      {
        question: "Will auto-detect find my account number?",
        answer:
          "Only if it has 12 to 16 digits. Many account numbers and all US routing numbers are shorter than that, so check each page and cover those by hand.",
      },
      {
        question: "Can the recipient recover the numbers I covered?",
        answer:
          "Not from the exported file. Each flattened page is a new image with solid black pixels where your boxes were, and the original text layer is left out. Open the download and check it before you send it.",
      },
      {
        question: "Can I leave the last four digits visible?",
        answer:
          "Yes. Draw a box over only the digits you want to hide. If auto-detect covered the whole number, click that box to remove it and draw a smaller one.",
      },
    ],
  },
  {
    path: "/merge-pdf-offline",
    navLabel: "Merge PDF offline",
    metaTitle: "Merge PDF Offline: Combine Files Locally",
    metaDescription:
      "Combine PDF files offline in your browser. Reorder files, keep text sharp and selectable, and strip metadata. No upload, watermark or sign-up.",
    h1: "Merge PDF Files Offline, Right in Your Browser",
    intro:
      "Add your PDFs, put them in order and download one combined file. Text stays sharp and selectable, and nothing is uploaded.",
    defaultTab: "merge",
    guide: {
      title: "How to combine PDFs without uploading them",
      sections: [
        {
          heading: "Add and arrange your files",
          body: "Drop two or more PDFs into the box above, or choose them from your device. Each file appears as a row with its name, page count and size. Use the arrows to move a file up or down, because the finished document follows that order from top to bottom. Remove anything you added by mistake, then click \"Merge & download\".",
        },
        {
          heading: "What happens to quality",
          body: "Pages are copied into the new file instead of being converted to images. Text stays selectable, vector drawings stay sharp and photos are not compressed again. Pages can have different sizes and directions in the same document.",
        },
        {
          heading: "What may not carry over",
          body: "Merging copies pages, not everything around them. Bookmarks and attachments from the original files are left out, and fillable form fields may stop working. Digital signatures will no longer be valid, since the document has changed. Keep the signed originals if you need to prove who signed them.",
        },
        {
          heading: "Clean up before you share",
          body: "The metadata switch is on by default and removes the title, author and software details. Merging does not hide anything on the page itself. If the combined file contains private information, open it in the Redact & Sanitize tab afterward and cover what the recipient should not see. Both steps run on your device.",
        },
      ],
    },
    showSisterTool: true,
    faqs: [
      {
        question: "Does merging reduce quality?",
        answer: "No. Pages are copied as they are, so text, images and vector graphics keep their original quality.",
      },
      {
        question: "Is there a limit on file size or number of files?",
        answer: `There is no fixed limit. Your device's memory is the practical limit, and we recommend keeping each file under ${site.recommendedFileSizeMb} MB.`,
      },
      {
        question: "Can I merge password-protected PDFs?",
        answer: "Not directly. Remove the password in your PDF reader first, then add the unlocked file.",
      },
    ],
  },
  {
    path: "/remove-pdf-metadata",
    navLabel: "Remove PDF metadata",
    metaTitle: "Remove PDF Metadata: Author, Title & More",
    metaDescription:
      "Remove the author, title, software and other hidden metadata from a PDF in your browser. No upload and no sign-up.",
    h1: "Remove PDF Metadata Before You Share",
    intro:
      "A PDF can reveal who wrote it, when, and with what software. Choose a file and download a clean copy with those fields erased. No redaction boxes needed.",
    defaultTab: "redact",
    guide: {
      title: "What a PDF says about you",
      sections: [
        {
          heading: "Details stored behind the page",
          body: "Word processors and scanners add information that you never see on the page. The author field is often filled with your computer account name or your company. Other fields can hold a working title, keywords, the program that made the file, and the dates it was created and last changed. Anyone can read them by opening the document properties in a PDF viewer.",
        },
        {
          heading: "When it matters",
          body: "Metadata can reveal who really wrote an anonymous report, show that a proposal was reused from another client or expose an internal project name. It is worth clearing before you publish a file, answer a tender or send a document to someone you don't know.",
        },
        {
          heading: "How to remove it here",
          body: "Open your PDF, keep \"Strip all PDF metadata\" switched on and click \"Sanitize & download\". To keep the text selectable, turn off \"Flatten all pages\" first. Leave flattening on if you also want to get rid of hidden text, comments and layers.",
        },
        {
          heading: "What to check yourself",
          body: "Removing metadata does not change what is printed on the page, so names in headers, footers and signatures stay visible. Photos inside an unflattened PDF may keep their own camera details. The file name isn't part of the metadata either, so rename the download if it gives something away.",
        },
      ],
    },
    faqs: [
      {
        question: "What metadata does this remove?",
        answer:
          "It clears the title, author, subject, keywords, creator and producer fields. The creation and modification dates and embedded XMP metadata are left out of the new file too.",
      },
      {
        question: "Can I remove metadata and keep the text selectable?",
        answer:
          "Yes. Turn off \"Flatten all pages\" and leave \"Strip all PDF metadata\" on. Pages without redaction boxes are then copied with their text intact.",
      },
      {
        question: "How can I check that the metadata is gone?",
        answer:
          "Open the downloaded file in a PDF viewer and look at its document properties. The title, author and software fields should be empty.",
      },
    ],
  },
];
