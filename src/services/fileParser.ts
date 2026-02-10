import mammoth from 'mammoth';
import { createWorker } from 'tesseract.js';

// pdfjs-dist is imported dynamically to avoid SSR issues (DOMMatrix not defined)

export const extractTextFromFile = async (file: File): Promise<string> => {
  const fileType = file.type;

  // PDF Extraction
  if (fileType === 'application/pdf') {
    return extractTextFromPdf(file);
  }
  // DOCX Extraction
  else if (
    fileType === 'application/vnd.openxmlformats-officedocument.wordprocessingml.document' ||
    file.name.endsWith('.docx')
  ) {
    return extractTextFromDocx(file);
  }
  // Image Extraction (OCR)
  else if (fileType.startsWith('image/')) {
    return extractTextFromImage(file);
  }
  else {
    throw new Error(`Unsupported file type: ${fileType}. Please upload a PDF, DOCX, or Image file.`);
  }
};

const extractTextFromPdf = async (file: File): Promise<string> => {
  try {
    // Dynamically import pdfjs-dist
    const pdfjsLib = await import('pdfjs-dist');

    // Set worker source
    pdfjsLib.GlobalWorkerOptions.workerSrc = 'https://esm.sh/pdfjs-dist@5.4.624/build/pdf.worker.min.mjs';

    const arrayBuffer = await file.arrayBuffer();
    // Load the document
    const pdf = await pdfjsLib.getDocument({ data: arrayBuffer }).promise;
    let fullText = '';

    // Iterate over all pages for standard text extraction
    for (let i = 1; i <= pdf.numPages; i++) {
      const page = await pdf.getPage(i);
      const textContent = await page.getTextContent();

      const pageText = textContent.items
        .map((item: any) => item.str)
        .join(' ');

      fullText += pageText + '\n';
    }

    // Check if the extracted text is too short (indicating a scanned PDF)
    if (fullText.trim().length < 50) {
      console.log("Detected scanned PDF (low text content). Attempting OCR...");
      return await performOcrOnPdf(pdf);
    }

    return fullText;
  } catch (error) {
    console.error("Error parsing PDF:", error);
    throw new Error("Failed to extract text from PDF. The file might be corrupted or password protected.");
  }
};

const performOcrOnPdf = async (pdf: any): Promise<string> => {
  const worker = await createWorker('eng');
  let fullText = '';

  try {
    for (let i = 1; i <= pdf.numPages; i++) {
      const page = await pdf.getPage(i);
      const viewport = page.getViewport({ scale: 2.0 }); // Higher scale for better OCR accuracy

      const canvas = document.createElement('canvas');
      const context = canvas.getContext('2d');
      if (!context) continue;

      canvas.height = viewport.height;
      canvas.width = viewport.width;

      // Render PDF page to canvas
      await page.render({ canvasContext: context, viewport: viewport }).promise;

      // Run OCR on the canvas
      const ret = await worker.recognize(canvas);
      fullText += ret.data.text + '\n';
    }
  } catch (e) {
    console.error("OCR Error on PDF:", e);
    throw new Error("Failed to perform OCR on the scanned PDF.");
  } finally {
    await worker.terminate();
  }

  return fullText;
};

const extractTextFromDocx = async (file: File): Promise<string> => {
  try {
    const arrayBuffer = await file.arrayBuffer();
    const result = await mammoth.extractRawText({ arrayBuffer });
    return result.value;
  } catch (error) {
    console.error("Error parsing DOCX:", error);
    throw new Error("Failed to extract text from Word document.");
  }
};

const extractTextFromImage = async (file: File): Promise<string> => {
  try {
    const worker = await createWorker('eng');
    const ret = await worker.recognize(file);
    await worker.terminate();
    return ret.data.text;
  } catch (error) {
    console.error("Error parsing Image:", error);
    throw new Error("Failed to perform OCR on image.");
  }
};