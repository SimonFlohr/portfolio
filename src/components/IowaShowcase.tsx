import { ArrowUpRight, X } from 'lucide-react'
import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import { useEffect, useId, useRef, useState, type KeyboardEvent } from 'react'
import {
  iowa,
  iowaDax,
  iowaFindings,
  iowaHighlights,
  iowaModel,
  iowaQuirks,
  iowaReportPages,
  iowaTabs,
  type IowaReportPageId,
  type IowaTabId,
} from '../data/portfolioData'
import { RevealOnScroll } from './ui/RevealOnScroll'

type Shot = {
  src: string
  srcSet: string
  width: number
  height: number
  caption: string
  alt: string
}

export function IowaShowcase() {
  const reduce = useReducedMotion()
  const [tab, setTab] = useState<IowaTabId>('report')
  const [page, setPage] = useState<IowaReportPageId>('overview')
  const [lightbox, setLightbox] = useState<Shot | null>(null)
  const lightboxTitleId = useId()
  const closeLightboxRef = useRef<HTMLButtonElement>(null)
  const activePage = iowaReportPages.find((item) => item.id === page) ?? iowaReportPages[0]

  function onTabKeyDown(event: KeyboardEvent<HTMLDivElement>) {
    const index = iowaTabs.findIndex((item) => item.id === tab)
    if (event.key !== 'ArrowRight' && event.key !== 'ArrowLeft') return
    event.preventDefault()
    const direction = event.key === 'ArrowRight' ? 1 : -1
    const next = iowaTabs[(index + direction + iowaTabs.length) % iowaTabs.length]
    setTab(next.id)
  }

  useEffect(() => {
    if (!lightbox) return

    const previous = document.activeElement
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    closeLightboxRef.current?.focus()

    function onKeyDown(event: globalThis.KeyboardEvent) {
      if (event.key !== 'Escape') return
      setLightbox(null)
    }

    window.addEventListener('keydown', onKeyDown)
    return () => {
      document.body.style.overflow = previousOverflow
      window.removeEventListener('keydown', onKeyDown)
      if (previous instanceof HTMLElement) previous.focus()
    }
  }, [lightbox])

  return (
    <section id="iowa" className="border-t border-snow-0/10 px-5 py-16 sm:px-8 sm:py-24">
      <div className="mx-auto max-w-5xl min-w-0">
        <RevealOnScroll>
          <p className="font-mono text-xs tracking-[0.18em] text-frost-1 uppercase">
            Data case study
          </p>
          <div className="mt-4 flex flex-wrap items-end justify-between gap-4">
            <h2 className="text-4xl font-medium tracking-tight whitespace-nowrap text-snow-0 sm:text-5xl">
              {iowa.name}
            </h2>
            <div className="flex flex-wrap items-center gap-2 sm:ml-auto sm:justify-end">
              <a
                href={iowa.repoUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex min-h-11 items-center gap-1.5 rounded-full border border-snow-0/10 px-3 font-mono text-xs text-snow-2 transition hover:border-frost-1/40 hover:text-snow-0 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-frost-1"
              >
                {iowa.repoName}
                <ArrowUpRight className="size-3.5" aria-hidden />
              </a>
            </div>
          </div>
          <p className="mt-4 max-w-2xl text-xl text-snow-1">{iowa.tagline}</p>
          <p className="mt-6 max-w-3xl text-base leading-relaxed text-snow-2">{iowa.summary}</p>
          <p className="mt-3 max-w-3xl text-sm text-polar-3">{iowa.desktopNote}</p>
          <ul className="mt-6 flex flex-wrap gap-2">
            {iowa.stack.map((item) => (
              <li
                key={item}
                className="rounded-full border border-snow-0/10 bg-polar-1/50 px-2.5 py-1 font-mono text-[11px] text-snow-2"
              >
                {item}
              </li>
            ))}
          </ul>
        </RevealOnScroll>

        <div className="mt-12 grid gap-3 md:grid-cols-3">
          {iowaHighlights.map((item, index) => (
            <RevealOnScroll key={item.id} delay={index * 0.06}>
              <article className="h-full rounded-2xl border border-t-2 border-snow-0/10 border-t-frost-1 bg-polar-1/35 p-5">
                <p className="font-mono text-xs text-frost-1">{item.index}</p>
                <h3 className="mt-3 text-lg leading-snug font-medium text-snow-0">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-snow-2">{item.body}</p>
              </article>
            </RevealOnScroll>
          ))}
        </div>

        <div className="mt-14">
          <div
            role="tablist"
            aria-label="Iowa liquor sales"
            className="grid grid-cols-1 gap-1 rounded-2xl border border-snow-0/10 bg-polar-1/40 p-1 sm:grid-cols-3"
            onKeyDown={onTabKeyDown}
          >
            {iowaTabs.map((item) => {
              const selected = tab === item.id
              return (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  id={`iowa-tab-${item.id}`}
                  aria-selected={selected}
                  aria-controls={`iowa-panel-${item.id}`}
                  tabIndex={selected ? 0 : -1}
                  className="relative w-full rounded-xl px-3 py-3 text-left focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-frost-1 sm:py-2"
                  onClick={() => setTab(item.id)}
                >
                  {selected ? (
                    <motion.span
                      layoutId="iowa-tab"
                      className="absolute inset-0 rounded-xl bg-polar-0/80 ring-1 ring-frost-1/30"
                      transition={
                        reduce ? { duration: 0 } : { type: 'spring', stiffness: 420, damping: 34 }
                      }
                    />
                  ) : null}
                  <span className="relative block font-mono text-[10px] tracking-wide text-frost-1 uppercase">
                    {item.index} {item.kicker}
                  </span>
                  <span
                    className={
                      selected
                        ? 'relative mt-0.5 block text-sm text-snow-0'
                        : 'relative mt-0.5 block text-sm text-snow-2'
                    }
                  >
                    {item.label}
                  </span>
                </button>
              )
            })}
          </div>

          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={tab}
              role="tabpanel"
              id={`iowa-panel-${tab}`}
              aria-labelledby={`iowa-tab-${tab}`}
              className="mt-4"
              initial={reduce ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reduce ? undefined : { opacity: 0, y: -8 }}
              transition={{ duration: 0.22 }}
            >
              {tab === 'report' ? (
                <ReportPanel
                  page={page}
                  activePage={activePage}
                  onPage={setPage}
                  onOpen={() => setLightbox(activePage)}
                />
              ) : null}
              {tab === 'model' ? <ModelPanel onOpen={() => setLightbox(iowaModel)} /> : null}
              {tab === 'quirks' ? <QuirksPanel /> : null}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>

      <AnimatePresence>
        {lightbox ? (
          <motion.div
            key="iowa-lightbox"
            className="fixed inset-0 z-[70] flex items-center justify-center px-3 py-6 sm:px-6"
            initial={reduce ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: reduce ? 0 : 0.16 }}
          >
            <button
              type="button"
              aria-label="Close screenshot"
              className="absolute inset-0 bg-polar-0/80 backdrop-blur-sm"
              onClick={() => setLightbox(null)}
            />
            <div
              role="dialog"
              aria-modal="true"
              aria-labelledby={lightboxTitleId}
              className="relative z-10 w-full max-w-6xl overflow-hidden rounded-2xl border border-snow-0/10 bg-polar-1 shadow-[0_24px_80px_-28px_rgba(0,0,0,0.85)]"
            >
              <div className="flex items-center justify-between gap-3 border-b border-snow-0/10 px-4 py-3">
                <p id={lightboxTitleId} className="truncate text-sm text-snow-0">
                  {lightbox.caption}
                </p>
                <button
                  ref={closeLightboxRef}
                  type="button"
                  className="inline-flex size-11 shrink-0 items-center justify-center rounded-full border border-snow-0/10 text-snow-1 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-frost-1"
                  aria-label="Close screenshot"
                  onClick={() => setLightbox(null)}
                >
                  <X className="size-4" aria-hidden />
                </button>
              </div>
              <img
                src={lightbox.src}
                srcSet={lightbox.srcSet}
                sizes="(min-width: 1280px) 1152px, 100vw"
                width={lightbox.width}
                height={lightbox.height}
                alt={lightbox.alt}
                className="max-h-[78dvh] w-full bg-polar-0 object-contain"
              />
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </section>
  )
}

function ReportPanel({
  page,
  activePage,
  onPage,
  onOpen,
}: {
  page: IowaReportPageId
  activePage: (typeof iowaReportPages)[number]
  onPage: (id: IowaReportPageId) => void
  onOpen: () => void
}) {
  const reduce = useReducedMotion()

  return (
    <div className="grid min-w-0 gap-4">
      <div
        role="radiogroup"
        aria-label="Report page"
        className="grid grid-cols-1 gap-1 rounded-xl bg-polar-1/70 p-1 sm:grid-cols-2"
      >
        {iowaReportPages.map((item) => {
          const selected = page === item.id
          return (
            <button
              key={item.id}
              type="button"
              role="radio"
              aria-checked={selected}
              className="relative rounded-lg px-3 py-2 text-left focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-frost-1"
              onClick={() => onPage(item.id)}
            >
              {selected ? (
                <motion.span
                  layoutId="iowa-report-page"
                  className="absolute inset-0 rounded-lg bg-frost-3/30 ring-1 ring-frost-1/40"
                  transition={
                    reduce ? { duration: 0 } : { type: 'spring', stiffness: 420, damping: 34 }
                  }
                />
              ) : null}
              <span className="relative block text-sm text-snow-0">{item.label}</span>
            </button>
          )
        })}
      </div>

      <ShotFrame shot={activePage} onOpen={onOpen} />

      <p className="max-w-3xl text-sm leading-relaxed text-snow-2">{iowaDax.pages}</p>

      <div className="grid gap-3 md:grid-cols-2">
        {iowaFindings.map((finding) => (
          <article
            key={finding.id}
            className="rounded-2xl border border-snow-0/10 bg-polar-1/30 p-5"
          >
            <h3 className="text-lg font-medium text-snow-0">{finding.title}</h3>
            <p className="mt-2 text-sm leading-relaxed text-snow-2">{finding.body}</p>
          </article>
        ))}
      </div>
    </div>
  )
}

function ModelPanel({ onOpen }: { onOpen: () => void }) {
  return (
    <div className="grid min-w-0 gap-4">
      <div className="grid min-w-0 gap-4 lg:grid-cols-[minmax(0,1.15fr)_minmax(16rem,0.85fr)] lg:items-stretch">
        <ShotFrame shot={iowaModel} onOpen={onOpen} sizes="(min-width: 1024px) 600px, 100vw" />
        <div className="flex min-w-0 flex-col rounded-2xl border border-snow-0/10 bg-polar-1/30 p-4 sm:p-5">
          <p className="font-mono text-[11px] tracking-wide text-frost-1 uppercase">
            Reconciliation
          </p>
          <p className="mt-2 text-sm leading-relaxed text-snow-2">{iowaModel.reconcile}</p>
          <dl className="mt-4 grid flex-1 grid-rows-3 gap-2">
            {iowaModel.checks.map((check) => (
              <div
                key={check.id}
                className="flex h-full items-center justify-between gap-3 rounded-xl border border-snow-0/10 bg-polar-0/40 px-3 py-2.5"
              >
                <dt className="text-sm text-snow-2">{check.label}</dt>
                <dd className="font-mono text-sm text-snow-0">{check.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>

      <ul className="grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
        {iowaModel.tables.map((table) => (
          <li
            key={table.name}
            className={
              table.name === 'fact_sales'
                ? 'rounded-xl border border-snow-0/10 bg-polar-1/30 px-3 py-3 sm:col-span-2 lg:col-span-3'
                : 'rounded-xl border border-snow-0/10 bg-polar-1/30 px-3 py-3'
            }
          >
            <div className="flex items-baseline justify-between gap-3">
              <p className="font-mono text-xs text-snow-0">{table.name}</p>
              <p className="shrink-0 font-mono text-[11px] text-frost-1">{table.rows}</p>
            </div>
            <p className="mt-1 text-sm leading-snug text-snow-2">{table.holds}</p>
          </li>
        ))}
      </ul>
    </div>
  )
}

function QuirksPanel() {
  return (
    <div className="grid min-w-0 gap-4">
      <div className="grid gap-3 md:grid-cols-2">
        {iowaQuirks.map((quirk) => (
          <article key={quirk.id} className="rounded-2xl border border-snow-0/10 bg-polar-1/30 p-5">
            <p className="font-mono text-xs text-frost-1">{quirk.index}</p>
            <h3 className="mt-3 text-lg leading-snug font-medium text-snow-0">{quirk.title}</h3>
            <p className="mt-2 text-sm leading-relaxed text-snow-2">{quirk.body}</p>
          </article>
        ))}
      </div>
      <div className="rounded-2xl border border-snow-0/10 bg-polar-1/30 p-5 sm:p-6">
        <p className="font-mono text-[11px] tracking-wide text-frost-1 uppercase">DAX</p>
        <p className="mt-3 text-sm leading-relaxed text-snow-1">{iowaDax.measures}</p>
        <p className="mt-3 text-sm leading-relaxed text-snow-2">{iowaDax.priorYear}</p>
        <p className="mt-3 text-sm leading-relaxed text-snow-2">{iowaDax.share}</p>
      </div>
    </div>
  )
}

function ShotFrame({
  shot,
  onOpen,
  sizes = '(min-width: 1024px) 960px, 100vw',
}: {
  shot: Shot
  onOpen: () => void
  sizes?: string
}) {
  return (
    <figure className="min-w-0 self-start overflow-hidden rounded-2xl border border-snow-0/10 bg-polar-1/30">
      <button
        type="button"
        className="block w-full cursor-zoom-in focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-frost-1"
        onClick={onOpen}
      >
        <img
          src={shot.src}
          srcSet={shot.srcSet}
          sizes={sizes}
          width={shot.width}
          height={shot.height}
          alt={shot.alt}
          loading="lazy"
          decoding="async"
          className="h-auto w-full"
        />
        <span className="sr-only">Open larger screenshot</span>
      </button>
    </figure>
  )
}
