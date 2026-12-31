const status = document.getElementById("pdf-status");
const pages = document.getElementById("pdf-pages");
const url = pages.dataset.pdf;

try {
  const pdfjs = await import("./pdfjs/pdf.min.js");
  pdfjs.GlobalWorkerOptions.workerSrc = new URL("./pdfjs/pdf.worker.min.js", import.meta.url).href;
  const pdf = await pdfjs.getDocument(url).promise;

  for (let number = 1; number <= pdf.numPages; number++) {
    const page = await pdf.getPage(number);
    const size = page.getViewport({ scale: 1 });
    // Render above the displayed size so the text stays sharp when zoomed
    const viewport = page.getViewport({ scale: 2.5 });

    const sheet = document.createElement("div");
    sheet.style.cssText = "position: relative; margin-bottom: 1rem; box-shadow: 0 0 6px rgba(0,0,0,0.25);";
    const canvas = document.createElement("canvas");
    canvas.width = viewport.width;
    canvas.height = viewport.height;
    canvas.style.cssText = "display: block; width: 100%;";
    sheet.append(canvas);
    pages.append(sheet);
    await page.render({ canvasContext: canvas.getContext("2d"), viewport }).promise;

    // A canvas has no links, so put clickable areas over it
    for (const annotation of await page.getAnnotations()) {
      if (!annotation.url) continue;
      const [x1, y1, x2, y2] = size.convertToViewportRectangle(annotation.rect);
      const link = document.createElement("a");
      link.href = annotation.url;
      link.setAttribute("aria-label", annotation.url);
      link.style.cssText = `position: absolute;
        left: ${100 * Math.min(x1, x2) / size.width}%;
        top: ${100 * Math.min(y1, y2) / size.height}%;
        width: ${100 * Math.abs(x2 - x1) / size.width}%;
        height: ${100 * Math.abs(y2 - y1) / size.height}%;`;
      sheet.append(link);
    }
  }
  status.remove();
} catch (error) {
  console.error(error);
  status.textContent = "The preview could not be loaded. Use the download button.";
}
