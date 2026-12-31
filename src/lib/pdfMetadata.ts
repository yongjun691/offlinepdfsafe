import { PDFDict, PDFName, PDFRef, PDFStream, type PDFDocument } from "pdf-lib";

/** Blanks the document info fields and removes embedded XMP / editor data. */
export function stripMetadata(doc: PDFDocument) {
  doc.setTitle("");
  doc.setAuthor("");
  doc.setSubject("");
  doc.setKeywords([]);
  doc.setProducer("");
  doc.setCreator("");

  // Pages, images and form objects can carry their own XMP packets. pdf-lib
  // writes orphaned objects too, so the referenced object must be deleted as well.
  const doomed = new Set<PDFRef>();
  for (const [, object] of doc.context.enumerateIndirectObjects()) {
    const dict = object instanceof PDFStream ? object.dict : object;
    if (!(dict instanceof PDFDict)) continue;
    for (const key of ["Metadata", "PieceInfo", "LastModified"]) {
      const name = PDFName.of(key);
      const value = dict.get(name);
      if (!value) continue;
      if (value instanceof PDFRef) doomed.add(value);
      dict.delete(name);
    }
  }
  doomed.forEach((ref) => doc.context.delete(ref));
}
