import Link from 'next/link';
import site from '../../data/site.json';

const resumeUrl = (site.resumePdf || '/resume.pdf').startsWith('/')
  ? `${process.env.BASE_PATH || ''}${site.resumePdf}`
  : site.resumePdf;

export default function Hero() {
  return (
    <section className="pb-8 pt-8 sm:pb-10 sm:pt-10">
      <div className="container-page">
        <div className="grid items-center gap-8 lg:grid-cols-[1.08fr_0.92fr] lg:gap-10">
          <div className="animate-fadeUp">
            <h1 className="font-display text-4xl font-bold text-ink-900 sm:text-5xl dark:text-white">
              {site.name}
            </h1>
            <p className="mt-3 font-display text-xl font-medium text-ink-600 dark:text-ink-200">
              Java, Spring Boot &amp; GenAI
            </p>
            <p className="mt-1 text-sm font-medium text-ink-400 dark:text-ink-500">
              {site.location}
            </p>
            <p className="mt-5 max-w-prose text-base leading-relaxed text-ink-600 sm:text-lg dark:text-ink-300">
              I build resilient insurance platforms, modernize legacy systems, and bring practical
              GenAI into software delivery.
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-3">
              <Link href="/#projects" className="btn-primary">
                Explore projects
              </Link>
              <a
                href={resumeUrl}
                className="btn-secondary"
                download
                target="_blank"
                rel="noreferrer"
              >
                Download resume
              </a>
            </div>
          </div>

          <aside
            aria-label="Core engineering strengths"
            className="animate-fadeUp rounded-lg border border-ink-200 bg-ink-50 shadow-card dark:border-ink-800 dark:bg-ink-900"
          >
            <div className="border-b border-ink-200 px-5 py-4 dark:border-ink-800 sm:px-6">
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-brand-600 dark:text-brand-300">
                Core expertise
              </p>
              <h2 className="mt-1 font-display text-xl font-semibold text-ink-900 dark:text-white">
                Built for complex, regulated systems
              </h2>
            </div>

            <dl className="divide-y divide-ink-200 dark:divide-ink-800">
              <div className="grid grid-cols-[2.5rem_1fr] gap-3 px-5 py-4 sm:px-6">
                <dt className="font-display text-lg font-semibold text-brand-600 dark:text-brand-300">
                  01
                </dt>
                <dd>
                  <p className="font-semibold text-ink-900 dark:text-white">Platform engineering</p>
                  <p className="mt-1 text-sm leading-relaxed text-ink-600 dark:text-ink-300">
                    Java and Spring Boot services for life and health insurance platforms.
                  </p>
                </dd>
              </div>
              <div className="grid grid-cols-[2.5rem_1fr] gap-3 px-5 py-4 sm:px-6">
                <dt className="font-display text-lg font-semibold text-brand-600 dark:text-brand-300">
                  02
                </dt>
                <dd>
                  <p className="font-semibold text-ink-900 dark:text-white">Modernization</p>
                  <p className="mt-1 text-sm leading-relaxed text-ink-600 dark:text-ink-300">
                    Legacy-to-microservices migration, batch processing, and delivery at scale.
                  </p>
                </dd>
              </div>
              <div className="grid grid-cols-[2.5rem_1fr] gap-3 px-5 py-4 sm:px-6">
                <dt className="font-display text-lg font-semibold text-brand-600 dark:text-brand-300">
                  03
                </dt>
                <dd>
                  <p className="font-semibold text-ink-900 dark:text-white">Applied GenAI</p>
                  <p className="mt-1 text-sm leading-relaxed text-ink-600 dark:text-ink-300">
                    Security remediation and JIRA explainer agents that improve engineering
                    delivery.
                  </p>
                </dd>
              </div>
            </dl>
          </aside>
        </div>

        <div
          aria-label="Professional certifications"
          className="mt-7 grid gap-3 border-t border-ink-100 pt-5 sm:grid-cols-2 dark:border-ink-800"
        >
          <Link
            href="/#certifications"
            className="group flex items-center justify-between rounded-lg border border-ink-200 bg-white px-4 py-3 transition-colors hover:border-brand-300 hover:bg-brand-50 dark:border-ink-800 dark:bg-ink-900 dark:hover:border-brand-700 dark:hover:bg-brand-900/20"
          >
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-ink-400 dark:text-ink-500">
                AWS Certification
              </p>
              <p className="mt-1 font-display text-sm font-semibold text-ink-900 dark:text-white">
                AWS Certified AI Practitioner
              </p>
            </div>
            <span
              className="ml-3 text-brand-600 transition-transform group-hover:translate-x-0.5 dark:text-brand-300"
              aria-hidden="true"
            >
              →
            </span>
          </Link>
          <Link
            href="/#certifications"
            className="group flex items-center justify-between rounded-lg border border-ink-200 bg-white px-4 py-3 transition-colors hover:border-brand-300 hover:bg-brand-50 dark:border-ink-800 dark:bg-ink-900 dark:hover:border-brand-700 dark:hover:bg-brand-900/20"
          >
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-ink-400 dark:text-ink-500">
                SAFe Certification
              </p>
              <p className="mt-1 font-display text-sm font-semibold text-ink-900 dark:text-white">
                Certified SAFe 6 Practitioner
              </p>
            </div>
            <span
              className="ml-3 text-brand-600 transition-transform group-hover:translate-x-0.5 dark:text-brand-300"
              aria-hidden="true"
            >
              →
            </span>
          </Link>
        </div>

        <dl className="mt-5 grid grid-cols-2 gap-y-5 border-t border-ink-100 pt-5 sm:grid-cols-4 sm:gap-4 dark:border-ink-800">
          <div>
            <dt className="text-sm text-ink-500 dark:text-ink-400">Engineering experience</dt>
            <dd className="mt-1 font-display text-2xl font-semibold text-ink-900 dark:text-white">
              9+ <span className="text-base font-medium text-ink-500 dark:text-ink-400">years</span>
            </dd>
          </div>
          <div>
            <dt className="text-sm text-ink-500 dark:text-ink-400">Microservices delivered</dt>
            <dd className="mt-1 font-display text-2xl font-semibold text-ink-900 dark:text-white">
              12
            </dd>
          </div>
          <div>
            <dt className="text-sm text-ink-500 dark:text-ink-400">Mainframe modules modernized</dt>
            <dd className="mt-1 font-display text-2xl font-semibold text-ink-900 dark:text-white">
              3
            </dd>
          </div>
          <div>
            <dt className="text-sm text-ink-500 dark:text-ink-400">Legacy systems migrated</dt>
            <dd className="mt-1 font-display text-2xl font-semibold text-ink-900 dark:text-white">
              9
            </dd>
          </div>
        </dl>
      </div>
    </section>
  );
}
