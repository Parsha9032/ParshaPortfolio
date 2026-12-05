import { QRCodeSVG } from 'qrcode.react';
import Seo from '../components/Seo';
import Header from '../components/Header';
import Footer from '../components/Footer';
import site from '../../data/site.json';

const portfolioUrl = (
  process.env.NEXT_PUBLIC_SITE_URL || 'https://parsha9032.github.io/ParshaPortfolio/'
).replace(/\/$/, '');
const resumeUrl = (site.resumePdf || '/resume.pdf').startsWith('/')
  ? `${process.env.BASE_PATH || ''}${site.resumePdf}`
  : site.resumePdf;

export default function Resume() {
  return (
    <>
      <Seo title={`${site.name} — Resume`} path="/resume/" />

      <div className="print:hidden">
        <Header />
      </div>

      <main id="main-content" className="container-page section py-8 sm:py-10">
        <div className="mx-auto flex max-w-5xl flex-col gap-4 rounded-2xl border border-ink-200/70 bg-white p-4 shadow-sm dark:border-ink-800 dark:bg-ink-900/80 sm:p-6">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.2em] text-ink-400">
                Resume
              </p>
              <h1 className="font-display text-2xl font-semibold text-ink-900 dark:text-white">
                {site.name}
              </h1>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <a
                href={portfolioUrl}
                className="flex items-center gap-3 rounded-lg border border-ink-200 bg-white p-2 text-ink-900 dark:border-ink-700 dark:bg-ink-900 dark:text-white"
                aria-label="Open my portfolio"
              >
                <QRCodeSVG
                  value={portfolioUrl}
                  size={96}
                  level="M"
                  fgColor="#111827"
                  bgColor="#ffffff"
                  title="Portfolio QR code"
                />
                <span className="pr-2 text-xs font-semibold uppercase tracking-[0.12em] text-ink-500 dark:text-ink-300">
                  Portfolio
                </span>
              </a>

              <a
                href={resumeUrl}
                target="_blank"
                rel="noreferrer"
                className="btn-secondary print:hidden"
              >
                Open PDF
              </a>
              <a href={resumeUrl} download className="btn-primary print:hidden">
                Download resume
              </a>
            </div>
          </div>

          <div className="overflow-hidden rounded-xl border border-ink-200 bg-ink-50 dark:border-ink-800 dark:bg-ink-950">
            <iframe
              src={resumeUrl}
              title={`${site.name} resume`}
              className="min-h-[75vh] w-full"
              loading="lazy"
            />
          </div>
        </div>
      </main>

      <div className="print:hidden">
        <Footer />
      </div>
    </>
  );
}
