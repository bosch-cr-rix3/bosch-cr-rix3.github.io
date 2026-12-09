import { Box, IconButton, Stack, Tooltip, Typography } from "@mui/material";
import ChevronLeftIcon from "mdi-material-ui/ChevronLeft";
import ChevronRightIcon from "mdi-material-ui/ChevronRight";
import DownloadIcon from "mdi-material-ui/Download";
import { useEffect, useState } from "react";
import { Document, Page, pdfjs } from "react-pdf";
import "react-pdf/dist/Page/AnnotationLayer.css";
import "react-pdf/dist/Page/TextLayer.css";

pdfjs.GlobalWorkerOptions.workerSrc = new URL(
  "pdfjs-dist/build/pdf.worker.min.mjs",
  import.meta.url,
).toString();

interface PdfViewerProps {
  url: string;
}

function PdfViewerContent({ url }: PdfViewerProps) {
  const [container, setContainer] = useState<HTMLDivElement | null>(null);
  const [width, setWidth] = useState(0);
  const [pageNumber, setPageNumber] = useState(1);
  const [pageCount, setPageCount] = useState(0);

  useEffect(() => {
    if (!container) return;
    const observer = new ResizeObserver(([entry]) =>
      setWidth(entry.contentRect.width),
    );
    observer.observe(container);
    return () => observer.disconnect();
  }, [container]);

  return (
    <Stack
      spacing={3}
      sx={{ width: "100%", maxWidth: 1024, alignSelf: "center" }}
    >
      <Stack
        direction="row"
        sx={{
          position: "sticky",
          top: "calc(var(--topbar-height, 65px) + 8px)",
          zIndex: 10,
          width: "100%",
          alignItems: "center",
          gap: 1,
          p: 1,
          bgcolor: "rgba(255, 255, 255, 0.6)",
          backdropFilter: "blur(8px)",
          border: 1,
          borderColor: "divider",
          borderRadius: 1,
        }}
      >
        <IconButton
          aria-label="Previous page"
          title="Previous page"
          disabled={pageNumber <= 1}
          onClick={() => setPageNumber(pageNumber - 1)}
          sx={{ border: 1, borderColor: "divider", borderRadius: 1 }}
        >
          <ChevronLeftIcon />
        </IconButton>
        <Typography
          aria-live="polite"
          variant="body2"
          sx={{ minWidth: "7.5rem", textAlign: "center", fontWeight: 600 }}
        >
          {pageCount ? `Page ${pageNumber} of ${pageCount}` : "Loading PDF"}
        </Typography>
        <IconButton
          aria-label="Next page"
          title="Next page"
          disabled={!pageCount || pageNumber >= pageCount}
          onClick={() => setPageNumber(pageNumber + 1)}
          sx={{ border: 1, borderColor: "divider", borderRadius: 1 }}
        >
          <ChevronRightIcon />
        </IconButton>
        <Tooltip title="Download PDF">
          <IconButton
            component="a"
            href={url}
            download
            aria-label="Download PDF"
            color="primary"
            size="small"
            sx={{
              ml: "auto",
              border: 1,
              borderColor: "primary.main",
              borderRadius: 1,
            }}
          >
            <DownloadIcon />
          </IconButton>
        </Tooltip>
      </Stack>
      <Box ref={setContainer} sx={{ width: "100%" }}>
        <Document
          file={url}
          onLoadSuccess={({ numPages }) => setPageCount(numPages)}
          loading={<Typography>Loading PDF...</Typography>}
          error={
            <Typography>
              Unable to load the PDF. Use the download link to open it.
            </Typography>
          }
        >
          {width > 0 && <Page pageNumber={pageNumber} width={width} />}
        </Document>
      </Box>
    </Stack>
  );
}

function PdfViewer({ url }: PdfViewerProps) {
  return <PdfViewerContent key={url} url={url} />;
}

export default PdfViewer;
