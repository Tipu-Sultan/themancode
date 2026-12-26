'use client';

import { useEffect, useRef, useState } from 'react';
import { Button } from '@/components/ui/button';
import { motion } from 'framer-motion';
import { Document, Page, pdfjs } from 'react-pdf';
import {
  Loader2,
  Download,
  ZoomIn,
  ZoomOut,
  ChevronLeft,
  ChevronRight,
  FileWarning,
  ExternalLink,
} from 'lucide-react';
import 'react-pdf/dist/Page/AnnotationLayer.css';
import 'react-pdf/dist/Page/TextLayer.css';

// Set up the worker for react-pdf
pdfjs.GlobalWorkerOptions.workerSrc = `//unpkg.com/pdfjs-dist@${pdfjs.version}/build/pdf.worker.min.mjs`;

const RESUME_FILE = '/assets/MyResume-2025.pdf';
const MIN_SCALE = 0.5;
const MAX_SCALE = 2.0;

const fadeInUp = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6, ease: 'easeOut' },
};

export default function ResumePage() {
  const [numPages, setNumPages] = useState(null);
  const [pageNumber, setPageNumber] = useState(1);
  const [scale, setScale] = useState(1.0);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState(false);
  const [retryKey, setRetryKey] = useState(0);
  const [containerWidth, setContainerWidth] = useState(null);
  const previewRef = useRef(null);

  // Measure the preview column so the PDF page fits it exactly on any
  // screen instead of rendering at a fixed desktop width and overflowing.
  useEffect(() => {
    const el = previewRef.current;
    if (!el) return;
    const update = () => setContainerWidth(el.clientWidth);
    update();
    if (typeof ResizeObserver === 'undefined') {
      window.addEventListener('resize', update);
      return () => window.removeEventListener('resize', update);
    }
    const observer = new ResizeObserver(update);
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const onDocumentLoadSuccess = ({ numPages: total }) => {
    setNumPages(total);
    setPageNumber((prev) => Math.min(prev, total));
    setLoadError(false);
    setLoading(false);
  };

  const onDocumentLoadError = (error) => {
    console.error('Error loading PDF:', error);
    setLoadError(true);
    setLoading(false);
  };

  const handleRetry = () => {
    setLoadError(false);
    setLoading(true);
    setRetryKey((prev) => prev + 1);
  };

  const handleZoomIn = () =>
    setScale((prev) => Math.min(Math.round((prev + 0.2) * 10) / 10, MAX_SCALE));
  const handleZoomOut = () =>
    setScale((prev) => Math.max(Math.round((prev - 0.2) * 10) / 10, MIN_SCALE));

  // Page width follows the container (capped for readability); zoom scales
  // from there and the panel scrolls horizontally only when zoomed in.
  const pageWidth = containerWidth
    ? Math.min(containerWidth, 820) * scale
    : undefined;

  const downloadButton = (
    <Button
      asChild
      className="h-11 rounded-full bg-emerald-700 px-6 font-semibold text-white transition hover:bg-emerald-800 dark:bg-emerald-600 dark:hover:bg-emerald-500"
    >
      <a href={RESUME_FILE} download className="flex items-center gap-2">
        <Download className="h-4 w-4" aria-hidden="true" />
        Download PDF
      </a>
    </Button>
  );

  return (
    <section className="bg-[#FAF9F6] py-12 text-neutral-900 dark:bg-neutral-950 dark:text-white md:py-16">
      <div className="container mx-auto max-w-4xl px-4 sm:px-6">
        {/* Header */}
        <motion.div variants={fadeInUp} initial="initial" animate="animate" className="mb-8">
          <p className="flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.22em] text-stone-500 dark:text-neutral-500">
            <span className="h-2 w-2 rounded-full bg-emerald-600" aria-hidden="true" />
            Resume
            <span className="h-px w-10 bg-stone-300 dark:bg-neutral-700" aria-hidden="true" />
          </p>
          <h1 className="mt-4 text-3xl font-extrabold tracking-tight sm:text-4xl">
            My Resume<span className="text-emerald-600">.</span>
          </h1>
          <p className="mt-3 max-w-xl text-sm leading-relaxed text-stone-600 dark:text-neutral-400 md:text-base">
            Preview my skills and experience below, or download the full PDF.
          </p>
        </motion.div>

        {/* Controls */}
        <motion.div
          variants={fadeInUp}
          initial="initial"
          animate="animate"
          transition={{ delay: 0.15 }}
          className="mb-6 flex flex-wrap items-center justify-between gap-4"
        >
          <div className="flex items-center gap-2">
            <Button
              variant="outline"
              size="icon"
              onClick={handleZoomOut}
              disabled={scale <= MIN_SCALE || loadError}
              aria-label="Zoom out"
              className="rounded-full border-stone-300 bg-white hover:border-emerald-700 hover:text-emerald-700 dark:border-neutral-700 dark:bg-neutral-900 dark:hover:border-emerald-500 dark:hover:text-emerald-400"
            >
              <ZoomOut className="h-4 w-4" aria-hidden="true" />
            </Button>
            <span
              className="min-w-[3.5rem] text-center text-sm font-medium tabular-nums text-stone-600 dark:text-neutral-400"
              aria-live="polite"
              aria-label={`Zoom level ${Math.round(scale * 100)} percent`}
            >
              {Math.round(scale * 100)}%
            </span>
            <Button
              variant="outline"
              size="icon"
              onClick={handleZoomIn}
              disabled={scale >= MAX_SCALE || loadError}
              aria-label="Zoom in"
              className="rounded-full border-stone-300 bg-white hover:border-emerald-700 hover:text-emerald-700 dark:border-neutral-700 dark:bg-neutral-900 dark:hover:border-emerald-500 dark:hover:text-emerald-400"
            >
              <ZoomIn className="h-4 w-4" aria-hidden="true" />
            </Button>
          </div>
          {downloadButton}
        </motion.div>

        {/* Resume Preview */}
        <motion.div
          variants={fadeInUp}
          initial="initial"
          animate="animate"
          transition={{ delay: 0.3 }}
          className="overflow-hidden rounded-2xl border border-stone-200 bg-white shadow-sm dark:border-neutral-800 dark:bg-neutral-900"
        >
          <div className="border-b border-stone-100 px-5 py-4 dark:border-neutral-800">
            <h2 className="text-base font-bold tracking-tight md:text-lg">
              Resume Preview
            </h2>
          </div>

          <div className="p-3 sm:p-4">
            <div
              ref={previewRef}
              className="relative max-h-[75vh] w-full overflow-auto rounded-lg bg-stone-100 dark:bg-neutral-950"
            >
              {loadError ? (
                <div className="flex min-h-[320px] flex-col items-center justify-center px-6 py-14 text-center">
                  <FileWarning className="h-10 w-10 text-stone-400 dark:text-neutral-500" aria-hidden="true" />
                  <p className="mt-4 text-base font-semibold">
                    The preview could not be loaded.
                  </p>
                  <p className="mt-2 max-w-sm text-sm leading-relaxed text-stone-600 dark:text-neutral-400">
                    You can still download the PDF, or open it in a new tab.
                  </p>
                  <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
                    {downloadButton}
                    <Button
                      asChild
                      variant="outline"
                      className="h-11 rounded-full border-stone-300 bg-white px-6 font-semibold hover:border-emerald-700 hover:text-emerald-700 dark:border-neutral-700 dark:bg-transparent dark:hover:border-emerald-500 dark:hover:text-emerald-400"
                    >
                      <a
                        href={RESUME_FILE}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-2"
                      >
                        <ExternalLink className="h-4 w-4" aria-hidden="true" />
                        Open PDF
                      </a>
                    </Button>
                    <Button
                      variant="ghost"
                      onClick={handleRetry}
                      className="h-11 rounded-full px-5 font-semibold text-emerald-700 hover:bg-emerald-50 hover:text-emerald-800 dark:text-emerald-400 dark:hover:bg-emerald-950"
                    >
                      Try preview again
                    </Button>
                  </div>
                </div>
              ) : (
                <>
                  {loading && (
                    <div
                      className="flex min-h-[320px] items-center justify-center"
                      role="status"
                      aria-label="Loading resume preview"
                    >
                      <Loader2 className="h-8 w-8 animate-spin text-emerald-700 dark:text-emerald-400" aria-hidden="true" />
                    </div>
                  )}
                  <Document
                    key={retryKey}
                    file={RESUME_FILE}
                    onLoadSuccess={onDocumentLoadSuccess}
                    onLoadError={onDocumentLoadError}
                    loading={null}
                    error={null}
                    className={loading ? 'hidden' : 'flex justify-center py-4'}
                  >
                    <Page
                      pageNumber={pageNumber}
                      width={pageWidth}
                      renderTextLayer
                      renderAnnotationLayer
                      className="shadow-md"
                      loading={null}
                    />
                  </Document>
                </>
              )}
            </div>

            {numPages > 1 && !loadError && (
              <div className="mt-4 flex items-center justify-center gap-4">
                <Button
                  variant="outline"
                  onClick={() => setPageNumber((prev) => Math.max(prev - 1, 1))}
                  disabled={pageNumber <= 1}
                  aria-label="Previous page"
                  className="rounded-full border-stone-300 bg-white hover:border-emerald-700 hover:text-emerald-700 dark:border-neutral-700 dark:bg-transparent dark:hover:border-emerald-500 dark:hover:text-emerald-400"
                >
                  <ChevronLeft className="mr-1 h-4 w-4" aria-hidden="true" />
                  Previous
                </Button>
                <span
                  className="text-sm tabular-nums text-stone-600 dark:text-neutral-400"
                  aria-live="polite"
                >
                  Page {pageNumber} of {numPages}
                </span>
                <Button
                  variant="outline"
                  onClick={() =>
                    setPageNumber((prev) => Math.min(prev + 1, numPages))
                  }
                  disabled={pageNumber >= numPages}
                  aria-label="Next page"
                  className="rounded-full border-stone-300 bg-white hover:border-emerald-700 hover:text-emerald-700 dark:border-neutral-700 dark:bg-transparent dark:hover:border-emerald-500 dark:hover:text-emerald-400"
                >
                  Next
                  <ChevronRight className="ml-1 h-4 w-4" aria-hidden="true" />
                </Button>
              </div>
            )}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
