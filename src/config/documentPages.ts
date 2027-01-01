import type { PageContent } from "./pages";
import { site } from "./site";

/** Landing pages for specific documents. Add an entry plus a route folder to create one. */
export const documentPages: PageContent[] = [
  {
    path: "/redact-w2-form-pdf",
    navLabel: "Redact W-2 form",
    metaTitle: "Redact a W-2 PDF: Hide SSN and EIN",
    metaDescription:
      "Black out the Social Security number, EIN and other private boxes on a W-2 PDF before sharing it. Runs in your browser, with no upload.",
    h1: "Redact Your SSN and EIN on a W-2 PDF",
    intro: "Sharing a W-2 as proof of income? Cover the numbers an identity thief would want first, without uploading the form anywhere.",
    defaultTab: "redact",
    disclaimer: {
      title: "Not affiliated with the IRS or any government agency.",
      body: "For informational and document-preparation utility only; not tax or legal advice.",
    },
    guide: {
      title: "What to cover on a W-2",
      sections: [
        {
          heading: "Start with boxes a and b",
          body: "Box a holds your full Social Security number, and box b holds your employer's identification number (EIN). Auto-detect finds an SSN written as 123-45-6789. An EIN has a different pattern, 12-3456789, so draw a box over it by hand. Do the same for the state ID number in box 15 and the control number in box d.",
        },
        {
          heading: "Check for repeated copies",
          body: "Many payroll providers print several copies of the W-2 on one page or across a few pages. Your SSN may appear on each one. Go through every page and make sure each copy is covered, not just the first.",
        },
        {
          heading: "Leave what the recipient needs",
          body: "A landlord or lender checking your income usually wants your name, your employer's name, the tax year and the wages in box 1. Box 12 can reveal retirement contributions and the cost of your health coverage, so consider covering it if nobody asked for it.",
        },
        {
          heading: "When not to redact",
          body: "Don't send a redacted W-2 to your tax preparer, the IRS or a state tax agency. They need the complete form. Keep your original file untouched and share only the redacted download. If you're unsure what a recipient accepts, ask before you send it, because some lenders only take unaltered documents.",
        },
      ],
    },
    faqs: [
      {
        question: "Does auto-detect cover the EIN on a W-2?",
        answer:
          "No. It looks for SSNs, emails, phone numbers and 12 to 16 digit numbers. An EIN has nine digits in a different format, so drag a box over box b yourself.",
      },
      {
        question: "Can I show only the last four digits of my SSN?",
        answer: "Yes. Draw a box over the first five digits and leave the last four visible. If auto-detect covered the whole number, click that box to remove it first.",
      },
      {
        question: "Can someone recover my SSN from the redacted W-2?",
        answer:
          "Not from the exported file if the number was fully covered. The page is rebuilt as an image with black pixels where your box was, and the original text is left out. Open the download and check it before sharing.",
      },
    ],
  },
  {
    path: "/redact-pay-stub-pdf",
    navLabel: "Redact pay stub",
    metaTitle: "Redact a Pay Stub PDF for Rent or Loans",
    metaDescription:
      "Hide your SSN, bank account and employee ID on a pay stub PDF before sending it to a landlord or lender. No upload, no sign-up.",
    h1: "Redact a Pay Stub PDF Before You Send It",
    intro: "Landlords and lenders want proof of income, not your bank details. Cover the rest in your browser and share a safer copy.",
    defaultTab: "redact",
    guide: {
      title: "Preparing a pay stub for a rental or loan application",
      sections: [
        {
          heading: "Cover these first",
          body: "Look for your Social Security number, employee ID, home address and direct deposit details. Some pay stubs show only the last digits of your SSN or bank account, while others print them in full. Check the header, the footer and any tear-off section, because the same details are often repeated there.",
        },
        {
          heading: "Look closely at deductions",
          body: "The deductions list can say more about you than your salary does. It may show health insurance, union dues, retirement savings, child support or wage garnishments. If the recipient only needs your gross or net pay, you may want to cover individual lines.",
        },
        {
          heading: "Keep the proof of income readable",
          body: "Most reviewers look for your name, your employer's name, the pay period, the pay date, and the gross, net and year-to-date totals. Leave those visible so your application isn't delayed. Never change a figure. Redaction hides information, but altering an amount could be treated as fraud.",
        },
        {
          heading: "Ask before you apply",
          body: "Rules differ. Many landlords accept a pay stub with the SSN and account numbers hidden. Mortgage and personal loan lenders are often stricter and may ask for the full document through a secure portal. A quick question up front can save you a second round of paperwork. Keep the original in case they need it later.",
        },
      ],
    },
    faqs: [
      {
        question: "Is it okay to redact a pay stub for a landlord?",
        answer:
          "Many landlords accept it when your name, employer, pay dates and income stay visible. Policies vary, so ask the landlord or property manager which details they need.",
      },
      {
        question: "Will auto-detect find my direct deposit account?",
        answer:
          "Only if the number has 12 to 16 digits. Many bank account numbers are shorter, and routing numbers have nine digits, so check that section and cover them by hand.",
      },
      {
        question: "Can I redact several pay stubs at once?",
        answer:
          "Yes. Combine them in the Merge PDFs tab first, then open the merged file in the Redact & Sanitize tab. You can move between pages and export one redacted PDF.",
      },
    ],
  },
  {
    path: "/redact-tax-return-pdf",
    navLabel: "Redact tax return",
    metaTitle: "Redact a Tax Return PDF (Form 1040)",
    metaDescription:
      "Hide SSNs, dependents and bank details on a Form 1040 PDF before you share your tax return. Works in your browser with no upload.",
    h1: "Redact Personal Details on a Form 1040 PDF",
    intro: "A tax return puts your whole family's details in one file. Remove what the recipient doesn't need before it leaves your computer.",
    defaultTab: "redact",
    disclaimer: {
      title: "Not affiliated with the IRS or any government agency.",
      body: "For informational and document-preparation utility only; not tax or legal advice.",
    },
    guide: {
      title: "Where private details appear on Form 1040",
      sections: [
        {
          heading: "The top of page one",
          body: "This section lists your name, address and Social Security number. On a joint return it also has your spouse's SSN, and the dependents area adds an SSN for each child or relative. Tax software sometimes prints these numbers without dashes or with wide gaps, and auto-detect can miss those. Check each one yourself.",
        },
        {
          heading: "The refund and signature sections",
          body: "If you chose direct deposit, the refund section shows your bank routing and account numbers. Near the signatures you may find an Identity Protection PIN, your occupation, phone number and email address, along with your tax preparer's details.",
        },
        {
          heading: "Schedules and attachments",
          body: "Your name and SSN are repeated at the top of most schedules. Schedule C can include a business address and EIN, and attached W-2s or 1099s carry their own ID numbers. If the recipient only asked for the 1040, share just those pages instead of the full return.",
        },
        {
          heading: "Know when a full copy is required",
          body: "Mortgage lenders commonly verify income with the IRS directly, so they may need your SSN and an unredacted return. For a rental application, a financial aid question or a private agreement, a redacted copy may be enough. Ask first. Never file a redacted return with the IRS or your state, and always keep the original.",
        },
      ],
    },
    faqs: [
      {
        question: "Will auto-detect find every SSN on my tax return?",
        answer:
          "Not always. It finds SSNs written as 123-45-6789 in selectable text. Numbers without dashes, split into separate boxes or inside a scan can be missed, so review every page.",
      },
      {
        question: "Does the SSN appear on more than one page?",
        answer: "Usually, yes. Most schedules and supporting forms repeat it near the top, so check each page rather than only the first.",
      },
      {
        question: "Is my tax return uploaded while I redact it?",
        answer: "No. The file is opened and saved by your own browser. You can load this page, disconnect from the internet and redact the return offline.",
      },
    ],
  },
  {
    path: "/redact-medical-records-pdf",
    navLabel: "Redact medical records",
    metaTitle: "Redact Medical Records PDF: No Upload",
    metaDescription:
      "Cover patient names, record numbers and insurance IDs in a medical records PDF. Everything runs in your browser, so the file is never uploaded.",
    h1: "Redact Patient Details in Medical Records",
    intro: "Health records are about as private as documents get. Cover patient numbers and personal details without sending the file to a server.",
    defaultTab: "redact",
    disclaimer: {
      title: "Not HIPAA-Certified / No BAA:",
      body: `${site.name} is a client-side utility and does not act as a HIPAA Business Associate. Verify compliance with your organization's policies before handling protected health information (PHI).`,
    },
    guide: {
      title: "Finding identifiers in medical records",
      sections: [
        {
          heading: "Check headers and footers on every page",
          body: "Most records repeat the patient's name, date of birth and medical record number (MRN) at the top or bottom of each page. Auto-detect does not look for names, dates or MRNs, so cover these by hand. Move through the file one page at a time, because the layout often changes between visit notes, lab results and billing pages.",
        },
        {
          heading: "Other details that identify a patient",
          body: "Look for insurance member and group numbers, account numbers, addresses, phone numbers, email addresses, emergency contacts and barcodes. A barcode or QR code can hold the same number you just covered. Provider names, visit dates and rare conditions can also point to one person when they are combined.",
        },
        {
          heading: "Scans and images",
          body: "Older records are often scanned or faxed. Auto-detect cannot read them, and neither can text search, so handwritten notes and stamps need a careful look. X-rays and other images may have the patient's name printed in a corner.",
        },
        {
          heading: "If you handle records for work",
          body: "This tool removes what you cover, but it does not decide what must be removed. HIPAA and similar laws set specific rules for de-identifying health information. Covering a few fields does not make a document compliant. Follow your organization's policy, and have a second person review the result before it is released.",
        },
      ],
    },
    faqs: [
      {
        question: "Does this tool make medical records HIPAA compliant?",
        answer:
          "No tool can promise that by itself. It permanently removes the areas you cover and does not upload the file, but you are responsible for finding every identifier and following the rules that apply to you.",
      },
      {
        question: "Can auto-detect find a medical record number?",
        answer:
          "Not reliably. MRN formats differ between providers, and most are shorter than the 12 to 16 digits auto-detect looks for. Cover them by hand on each page.",
      },
      {
        question: "Can I redact scanned or faxed records?",
        answer: "Yes. Draw boxes over the private areas on each page. The exported file has black pixels in those places, just like a digital document.",
      },
    ],
  },
  {
    path: "/redact-lease-agreement-pdf",
    navLabel: "Redact lease agreement",
    metaTitle: "Redact a Lease Agreement PDF Online",
    metaDescription:
      "Hide signatures, phone numbers and emails on a lease agreement PDF before you share it. Works locally in your browser with no upload.",
    h1: "Redact Signatures and Contacts on a Lease PDF",
    intro: "Need to show a lease as proof of address or ask for advice about a clause? Cover signatures and contact details first.",
    defaultTab: "redact",
    guide: {
      title: "What to hide in a lease agreement",
      sections: [
        {
          heading: "Signatures and initials",
          body: "A clear signature can be copied from a PDF and pasted into another document. Cover the full signatures on the last pages, then look for initials, which are often placed at the bottom of every page or next to individual clauses. Auto-detect does not recognize signatures, so draw these boxes yourself.",
        },
        {
          heading: "Contact and payment details",
          body: "Auto-detect can find most typed phone numbers and email addresses for tenants, landlords and property managers. Check the notice section, the emergency contact list and any guarantor pages as well. Leases may also include bank details for rent payments, a driver's license number, vehicle plates, or door and alarm codes.",
        },
        {
          heading: "Other people's information",
          body: "A lease usually names several people. Roommates, co-signers and your landlord may not want their details shared, so cover what the recipient has no reason to see.",
        },
        {
          heading: "E-signed leases",
          body: "Files signed online often end with a certificate or audit page that lists names, email addresses, IP addresses and signing times. Cover or leave out that page. Flattening also removes any digital signature data, so the redacted copy cannot be used to verify the signing. Keep the original signed lease as your legal record.",
        },
        {
          heading: "What to leave visible",
          body: "For proof of address, recipients typically look for the tenant's name, the property address, the lease dates and evidence that it was signed. Ask whether a covered signature is acceptable before you send it.",
        },
      ],
    },
    showSisterTool: true,
    faqs: [
      {
        question: "Can this tool detect signatures automatically?",
        answer: "No. Signatures are drawings or images, so you need to cover them by dragging a box over each one. Remember to check for initials on every page.",
      },
      {
        question: "Is a redacted lease still valid?",
        answer:
          "Redacting makes a separate copy and does not change your original agreement. Keep the original, since the redacted copy may not be accepted where a complete signed lease is required.",
      },
      {
        question: "Can I share only part of my lease?",
        answer:
          "This tool keeps every page of the file. You can cover whole sections with large boxes, or use your PDF viewer's print to PDF option to save selected pages before opening them here.",
      },
    ],
  },
  {
    path: "/flatten-pdf-offline",
    navLabel: "Flatten PDF offline",
    metaTitle: "Flatten a PDF Offline: Stop Text Copying",
    metaDescription:
      "Turn PDF pages into images in your browser so text can't be selected or copied. Flattens forms, comments and layers with no upload.",
    h1: "Flatten a PDF Offline So Text Can't Be Copied",
    intro: "Turn every page into a high-resolution image. Text, form fields, comments and layers become plain pixels, and your file stays on your device.",
    defaultTab: "redact",
    guide: {
      title: "What flattening does to your PDF",
      sections: [
        {
          heading: "How to flatten a file",
          body: "Open your PDF above, leave \"Flatten all pages\" switched on and click \"Sanitize & download\". You don't need to draw any boxes. Your browser draws each page as an image at twice its normal size and builds a new PDF from those images.",
        },
        {
          heading: "What it removes",
          body: "The new file has no text layer, so nobody can select, copy or search the words. Filled-in form fields can no longer be edited. Comments, links, bookmarks, attachments and hidden layers are not carried over as separate objects. Anything that was visible on the page stays visible as part of the picture.",
        },
        {
          heading: "What it can't prevent",
          body: "Flattening stops ordinary copy and paste, but it isn't encryption. Someone can still retype the page, take a screenshot or run text recognition (OCR) on it. If a detail must stay private, cover it with a redaction box before you export. A covered area contains only black pixels, so there is nothing for OCR to read.",
        },
        {
          heading: "Trade-offs to consider",
          body: "Image pages can make a text document larger, and very small print looks softer when you zoom in. Screen readers can't read a flattened file, so keep an accessible version for anyone who needs it. Save your original too, because flattening can't be reversed. It works best on a final copy that you're ready to share.",
        },
      ],
    },
    faqs: [
      {
        question: "Does flattening a PDF stop all copying?",
        answer:
          "It stops people from selecting and copying the text directly. It does not stop screenshots, retyping or OCR software, so redact anything that must stay private.",
      },
      {
        question: "Can I undo flattening?",
        answer: "No. The original text and form fields are not stored in the new file. Your original PDF is not changed, so keep it if you may need to edit it later.",
      },
      {
        question: "Can I flatten a PDF without an internet connection?",
        answer:
          "Yes. Load this page once and wait until the Works Offline badge says you can disconnect. After that, you can open, flatten and download files offline.",
      },
    ],
  },
];
