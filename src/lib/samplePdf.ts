export const SAMPLE_FILENAME = "sample_bank_statement.pdf";

const DETAILS = [
  ["Account Holder", "John Doe"],
  ["SSN", "123-45-6789"],
  ["Account Number", "4532 8910 2234 5678"],
  ["Email", "john.doe@example.com"],
  ["Phone", "(415) 555-0198"],
];

const TRANSACTIONS = [
  ["06/01", "Rent payment - Maple Street Apartments", "-$1,850.00", "$3,412.18"],
  ["06/05", "Payroll deposit - Acme Corp", "+$2,640.50", "$6,052.68"],
  ["06/12", "Grocery store purchase", "-$96.24", "$5,956.44"],
  ["06/18", "Electric utility bill", "-$74.10", "$5,882.34"],
];

/** Builds a one-page fake US bank statement in the browser. Nothing is fetched. */
export async function createSampleStatement(): Promise<File> {
  const { PDFDocument, StandardFonts, rgb } = await import("pdf-lib");
  const doc = await PDFDocument.create();
  doc.setTitle("Sample bank statement (fake data)");
  doc.setAuthor("John Doe");
  const page = doc.addPage([612, 792]);
  const regular = await doc.embedFont(StandardFonts.Helvetica);
  const bold = await doc.embedFont(StandardFonts.HelveticaBold);

  const ink = rgb(0.12, 0.16, 0.23);
  const muted = rgb(0.39, 0.45, 0.55);
  const navy = rgb(0.09, 0.25, 0.46);
  const text = (value: string, x: number, y: number, { size = 11, font = regular, color = ink } = {}) =>
    page.drawText(value, { x, y, size, font, color });
  const rightText = (value: string, right: number, y: number, font = regular) =>
    text(value, right - font.widthOfTextAtSize(value, 11), y, { font });
  const rule = (y: number) =>
    page.drawLine({ start: { x: 54, y }, end: { x: 558, y }, thickness: 0.75, color: rgb(0.8, 0.84, 0.89) });

  page.drawRectangle({ x: 0, y: 776, width: 612, height: 16, color: navy });
  text("MONTHLY BANK STATEMENT (SAMPLE - FAKE DATA)", 54, 722, { size: 16, font: bold, color: navy });
  text("Statement period: June 1 - June 30", 54, 700, { color: muted });
  rule(682);

  DETAILS.forEach(([label, value], i) => {
    const y = 654 - i * 26;
    text(`${label}:`, 54, y, { font: bold });
    text(value, 190, y);
  });

  text("Transactions", 54, 496, { size: 13, font: bold, color: navy });
  text("Date", 54, 470, { font: bold });
  text("Description", 110, 470, { font: bold });
  rightText("Amount", 460, 470, bold);
  rightText("Balance", 558, 470, bold);
  rule(461);
  TRANSACTIONS.forEach(([date, description, amount, balance], i) => {
    const y = 440 - i * 26;
    text(date, 54, y);
    text(description, 110, y);
    rightText(amount, 460, y);
    rightText(balance, 558, y);
  });
  rule(350);
  text("Every name, number and transaction on this page is made up for demonstration.", 54, 328, { size: 9, color: muted });

  return new File([(await doc.save()) as BlobPart], SAMPLE_FILENAME, { type: "application/pdf" });
}
