export const site = {
  name: 'Simon Flohr',
  brand: 'sFlohr',
  domain: 'simonflohr.dev',
  url: 'https://simonflohr.dev',
  location: 'Des Moines, IA',
  workModes: ['Remote', 'Local'],
  availability: 'Available for local and remote SWE / Data roles',
  role: 'Software Engineer',
  roleFocus: ['Full-Stack', 'Frontend', 'Cloud'],
  email: 'simon@simonflohr.dev',
  github: 'https://github.com/SimonFlohr',
  linkedin: 'https://www.linkedin.com/in/simonflohr/',
  resumeHref: '/simon-flohr-resume.pdf',
  description:
    'Software engineer in Des Moines. I built Pleck, a private family vault, an Iowa wholesale liquor sales report, and this site.',
} as const

export const navItems = [
  { id: 'top', label: 'Top' },
  { id: 'pleck', label: 'Pleck' },
  { id: 'iowa', label: 'Iowa liquor' },
  { id: 'site', label: 'This site' },
  { id: 'skills', label: 'Skills' },
  { id: 'journey', label: 'Journey' },
  { id: 'contact', label: 'Contact' },
] as const

export type SectionId = (typeof navItems)[number]['id']

export const hero = {
  eyebrow: `📍 Des Moines, IA`,
  credentials: '📚 M.S. & B.S. — Software Engineering',
  availability: site.availability,
  title: 'The interesting bugs show up later.',
  lede: 'I\u2019m a software engineer and data analyst in Des Moines. This page is the work: two case studies, the stack, and a way to get in touch.',
  primaryCta: { label: 'Pleck · SWE case study', href: '#pleck' },
  secondaryCta: { label: 'Iowa liquor · Data case study', href: '#iowa' },
} as const

export const pleck = {
  name: 'Pleck',
  repoName: 'pleck-web',
  repoUrl: 'https://github.com/SimonFlohr/pleck-web',
  demoLabel: 'Try live demo',
  demoUrl: 'https://getpleck.com/demo',
  etymology: "Derived from the Dutch word 'plek', meaning a place or spot.",
  tagline: 'One family vault. Nothing lost.',
  summary:
    'A private, invite-only family vault. A members row has to exist before Clerk can link a sign-in. The family in this case study lives in the US and the Netherlands. The UI is English and Dutch. Members add sparks, which are photos and text. The home page is a day-grouped feed with search, and the search is shared as a URL. The local-date rule is the author’s IANA zone, so it holds for any pair of zones.',
  mvpNote: 'Voice notes will be added in v1. They are not in this version.',
  stack: [
    'Next.js 16',
    'TypeScript',
    'PostgreSQL',
    'Neon',
    'pg_trgm',
    'Drizzle ORM',
    'Clerk',
    'AWS S3',
  ],
} as const

export const principles = [
  {
    id: 'one-place',
    index: '01',
    title: 'A persistent vault for the family',
    body: "Pleck does not send notifications. You open the vault to see what's new.",
  },
  {
    id: 'conversation',
    index: '02',
    title: 'Talking stays off-platform',
    body: 'Pleck has no replies or comments. The conversation stays off-platform. Pleck keeps the photos and the notes.',
  },
  {
    id: 'capture',
    index: '03',
    title: 'Save the metadata you cannot reconstruct',
    body: 'At insert, Pleck stores the author time zone and the author\u2019s local date from the post instant. A photo also stores the EXIF capture time as happened_at, a SHA-256 of the uploaded bytes, and the MIME type. The server stores the hash the browser sends. happened_at does not choose the day. Deleting a spark sets deleted_at and leaves the S3 object.',
  },
] as const

export type ReaderId = 'simon' | 'femke'

export const readers = [
  {
    id: 'simon',
    name: 'Simon',
    zone: 'America/Chicago',
    city: 'Des Moines',
    locale: 'en-US',
    language: 'English',
  },
  {
    id: 'femke',
    name: 'Femke',
    zone: 'Europe/Amsterdam',
    city: 'Amsterdam',
    locale: 'nl-NL',
    language: 'Nederlands',
  },
] as const satisfies readonly {
  id: ReaderId
  name: string
  zone: string
  city: string
  locale: string
  language: string
}[]

export const whoseDay = {
  problem:
    'A spark posted at 6:55 PM in (America/Chicago) is 01:55 AM on Monday in (Europe/Amsterdam). Whose calendar day does it belong to?',
  solution:
    'At insert, Pleck stores author_timezone (an IANA name) and sets author_local_date with localDate(instant, zone). Postgres cannot do that in a GENERATED column. AT TIME ZONE is STABLE, and generated columns require IMMUTABLE, because the IANA data can change. Writing the date once means a later DST update does not move the spark to another day. Chicago and Amsterdam are the demo. The stored zone is whatever IANA name is on the member.',
  renderRule:
    'A stamp uses the reader\u2019s language (Intl.DateTimeFormat, English or Dutch) and the author\u2019s clock. The city suffix is the last segment of the IANA zone, so America/Chicago stamps as Chicago even though Simon lives in Des Moines.',
  scenarioNow: '2026-06-14T23:55:00.000Z',
  sparks: [
    {
      id: 'femke-monday',
      author: 'Femke',
      authorZone: 'Europe/Amsterdam',
      instant: '2026-06-15T00:30:00+02:00',
      authorLocalDate: '2026-06-15',
      createdAt: '2026-06-14T22:30:00.000Z',
      text: 'De tomaten in de tuin zijn eindelijk rood.',
    },
    {
      id: 'simon-sunday',
      author: 'Simon',
      authorZone: 'America/Chicago',
      instant: '2026-06-14T18:55:00-05:00',
      authorLocalDate: '2026-06-14',
      createdAt: '2026-06-14T23:55:00.000Z',
      text: 'Sunday dinner. The tomatoes from the garden finally turned.',
    },
  ],
  dayGroups: [
    {
      authorLocalDate: '2026-06-15',
      sparkIds: ['femke-monday'],
    },
    {
      authorLocalDate: '2026-06-14',
      sparkIds: ['simon-sunday'],
    },
  ],
  perspectives: {
    simon:
      "It's Sunday evening in Des Moines. Femke\u2019s stamp is Monday — the timestamp is followed up by 'Amsterdam' to indicate the timezone.",
    femke:
      "Same two rows, in Dutch. Simon's stamp stays Sunday — the timestamp is followed up by 'Chicago' to indicate the timezone.",
  },
} as const

export const feedIndex = {
  name: 'sparks_feed_idx',
  why: 'OFFSET can skip or repeat a row when a new post lands above the screen. The next load starts after the last row shown.',
  scan: 'The index is stored ascending. The query orders descending, and Postgres walks that btree backward. Page size is 15. The statement asks for 16 so one extra row means another page.',
  definition: `CREATE INDEX sparks_feed_idx
  ON sparks USING btree (circle_id, author_local_date, created_at, id)
  WHERE deleted_at IS NULL;`,
  columns: [
    { name: 'circle_id', direction: 'ASC', role: 'Equality. The query is for one circle.' },
    {
      name: 'author_local_date',
      direction: 'ASC',
      role: 'Stored ascending. The query orders this column DESC.',
    },
    {
      name: 'created_at',
      direction: 'ASC',
      role: 'Stored ascending. The query orders this column DESC, inside a day.',
    },
    {
      name: 'id',
      direction: 'ASC',
      role: 'Stored ascending. The query orders this column DESC, as the last tie-break.',
    },
  ],
  predicate: 'deleted_at IS NULL',
  comparison: '(author_local_date, created_at, id) < ($1, $2, $3)',
  query: `SELECT s.id, s.type, s.text_content,
       s.author_member_id, m.display_name, m.avatar_url,
       s.author_timezone, s.author_local_date, s.created_at,
       s.media_key, s.media_mime
FROM sparks s
JOIN members m ON m.id = s.author_member_id
WHERE s.circle_id = $circle
  AND s.deleted_at IS NULL
  AND ($cursor IS NULL OR (s.author_local_date, s.created_at, s.id)
                         < ($d::date, $c::timestamptz, $i))
  AND ($q IS NULL OR s.text_content ILIKE '%' || $escaped || '%')
ORDER BY s.author_local_date DESC, s.created_at DESC, s.id DESC
LIMIT 16;`,
  cursorExample: {
    lead: 'Femke posted earlier in UTC. Her Monday still loads first.',
    mark: 'cursor',
    after: 'The cursor is this row. The next load starts after it.',
  },
} as const

export const trigramSearch = {
  extension: 'pg_trgm',
  operatorClass: 'gin_trgm_ops',
  column: 'text_content',
  why: 'pg_trgm splits text into three-character pieces. The query tomat is inside both Dutch tomaten and English tomatoes, and ILIKE can use the GIN index. The highlight below is that substring. It is not a similarity rank.',
  definition: `CREATE INDEX sparks_text_trgm_idx
  ON sparks USING gin (text_content gin_trgm_ops);`,
  query: 'tomat',
  predicate: "text_content ILIKE '%tomat%'",
  matches: [
    {
      lang: 'nl',
      label: 'Dutch',
      word: 'tomaten',
      sentence: 'De tomaten in de tuin zijn eindelijk rood.',
    },
    {
      lang: 'en',
      label: 'English',
      word: 'tomatoes',
      sentence: 'The tomatoes from the garden finally turned.',
    },
  ],
} as const

export const vaultPipeline = [
  {
    id: 'pick',
    title: 'Client photo pick',
    detail: 'The file stays in the browser. The app server does not receive the bytes.',
  },
  {
    id: 'prepare',
    title: 'EXIF, fingerprint, compress',
    detail:
      'The browser reads EXIF from the original and compresses in parallel. SHA-256 is of the bytes that will be uploaded. happened_at is stored later and does not choose the day.',
  },
  {
    id: 'sign',
    title: 'Presigned PUT',
    detail:
      'POST /api/upload returns a presigned PUT that lasts five minutes. The signature includes Content-Type and does not include Content-Length. The browser writes to S3.',
  },
  {
    id: 'store',
    title: 'Private bucket',
    detail: 'The bucket is private. Deleting a spark sets deleted_at. The object stays.',
  },
  {
    id: 'render',
    title: 'Presigned GET',
    detail:
      'The feed mints a presigned GET that lasts 15 minutes. Keys under demo/ are same-origin paths, not S3.',
  },
] as const

export const pleckTabs = [
  {
    id: 'timezone',
    index: '01',
    label: 'Whose day?',
    kicker: 'Timezone simulator',
  },
  {
    id: 'keyset',
    index: '02',
    label: 'Keyset & trigram',
    kicker: 'Feed engine',
  },
  {
    id: 'vault',
    index: '03',
    label: 'S3 vault',
    kicker: 'Upload path',
  },
] as const

export type PleckTabId = (typeof pleckTabs)[number]['id']

export const iowa = {
  name: 'Iowa liquor sales',
  repoName: 'iowa-liquor-sales-powerbi',
  repoUrl: 'https://github.com/SimonFlohr/iowa-liquor-sales-powerbi',
  tagline:
    'Power BI & PostgreSQL star-schema analysis of 4.73M wholesale liquor order lines ($801.24M, 2025\u20132026)',
  summary:
    'Public Iowa Data Hub wholesale liquor exports from January 2025 through November 2026. 4,734,245 order lines, $801.24M in sales. I staged the CSVs in PostgreSQL, rebuilt them as a star schema, and built a two-page Power BI report stored as a .pbip project.',
  desktopNote:
    'There is no hosted demo. The report opens in Power BI Desktop from the .pbip in the GitHub repo. The screenshots below are the report and the model.',
  stack: ['Power BI', 'PostgreSQL', 'SQL', 'DAX', 'Star Schema', 'Data Modeling', 'ETL'],
} as const

export const iowaHighlights = [
  {
    id: 'schema',
    index: '01',
    title: 'Stage in SQL, then star the model',
    body: 'Raw CSVs went into an all-TEXT table in PostgreSQL 17. After profiling, they became seven tables: fact_sales plus dim_date, dim_store, dim_item, dim_vendor, dim_county, and dim_category. Foreign keys are enforced. The validate script matches staging at 0 missing rows and $0.00.',
  },
  {
    id: 'quality',
    index: '02',
    title: 'Keep the dollars when a field is blank',
    body: '4,210 rows had a missing or blank county, and 26 had a missing category. Those map to UNKNOWN dimension rows so the sales stay. 116 stores, 249 items, 4 categories, and 2 vendors had more than one name. DISTINCT ON, ordered by the latest order date, keeps one current row.',
  },
  {
    id: 'dax',
    index: '03',
    title: 'Compare the same months',
    body: '2026 in this extract ends November 30. Sales Prior Year uses CALCULATE, SAMEPERIODLASTYEAR, KEEPFILTERS, and EDATE so January\u2013November 2026 is not compared with a full 2025. Category Share % uses REMOVEFILTERS so the percentages still add to 100 after a year or county filter.',
  },
] as const

export const iowaTabs = [
  {
    id: 'report',
    index: '01',
    label: 'Report pages',
    kicker: 'Power BI',
  },
  {
    id: 'model',
    index: '02',
    label: 'Star schema',
    kicker: '7 tables',
  },
  {
    id: 'quirks',
    index: '03',
    label: 'Data quirks',
    kicker: 'SQL catches',
  },
] as const

export type IowaTabId = (typeof iowaTabs)[number]['id']

export const iowaReportPages = [
  {
    id: 'overview',
    label: 'Executive Overview',
    src: '/assets/iowa/executive-overview.webp',
    srcSet:
      '/assets/iowa/executive-overview-1200.webp 1200w, /assets/iowa/executive-overview.webp 1950w',
    width: 1950,
    height: 1094,
    caption: 'Executive Overview',
    alt: 'Power BI Executive Overview page with monthly sales versus prior year, top 10 categories, and top 10 counties.',
  },
  {
    id: 'category',
    label: 'Category & Geography',
    src: '/assets/iowa/category-geography.webp',
    srcSet:
      '/assets/iowa/category-geography-1200.webp 1200w, /assets/iowa/category-geography.webp 1950w',
    width: 1950,
    height: 1094,
    caption: 'Category & Geography',
    alt: 'Power BI Category and Geography page with category performance, top 10 vendors, and top 10 stores.',
  },
] as const

export type IowaReportPageId = (typeof iowaReportPages)[number]['id']

export const iowaFindings = [
  {
    id: 'yoy',
    title: '$376.4M, down 1.8%',
    body: 'January\u2013November 2026 wholesale sales were $376.4M: 27 million bottles at $13.77 a bottle. The same months in 2025 were $383.2M. Both years peak in October.',
  },
  {
    id: 'categories',
    title: 'Three categories, 36% of sales',
    body: 'In January\u2013November 2026, American Vodkas $59.0M (15.7%), Canadian Whiskies $40.8M (10.8%), and Straight Bourbon Whiskies $35.7M (9.5%) make up 36% of wholesale revenue.',
  },
  {
    id: 'counties',
    title: 'Polk County leads by 2.5x',
    body: 'In January\u2013November 2026, Polk County is $88M. Linn is $33M and Scott is $24M. Polk does more than 2.5 times the wholesale sales of either.',
  },
  {
    id: 'vendors',
    title: 'Two vendors, about 39%',
    body: 'In January\u2013November 2026, Diageo Americas ($75M) and Sazerac Company Inc ($72M) account for about 39% of statewide sales. The top 10 stores generate $55.9M, about 15% of sales in those months.',
  },
] as const

export const iowaModel = {
  src: '/assets/iowa/star-schema-model.webp',
  srcSet:
    '/assets/iowa/star-schema-model-1000.webp 1000w, /assets/iowa/star-schema-model.webp 1397w',
  width: 1397,
  height: 988,
  caption: 'Star schema',
  alt: 'Power BI star schema with fact_sales in the center and date, store, item, vendor, county, and category dimensions around it.',
  reconcile: 'sql/04_validate_star_schema.sql compares the transformed model with staging.',
  checks: [
    { id: 'rows', label: 'Missing rows', value: '0' },
    { id: 'delta', label: 'Dollar difference', value: '$0.00' },
    { id: 'total', label: 'Matched total', value: '$801,242,575.15' },
  ],
  tables: [
    {
      name: 'fact_sales',
      holds: 'Every wholesale order line, with sale_line_id and is_return',
      rows: '4,734,245',
    },
    { name: 'dim_date', holds: 'Calendar from Jan 1, 2025 through Dec 31, 2026', rows: '730' },
    { name: 'dim_item', holds: 'Unique liquor products', rows: '6,236' },
    { name: 'dim_store', holds: 'Retail stores placing wholesale orders', rows: '2,418' },
    { name: 'dim_vendor', holds: 'Liquor suppliers and distributors', rows: '259' },
    {
      name: 'dim_county',
      holds: 'All 99 Iowa counties, plus an UNKNOWN row for missing records',
      rows: '100',
    },
    { name: 'dim_category', holds: 'Spirit categories', rows: '45' },
  ],
} as const

export const iowaQuirks = [
  {
    id: 'unknown',
    index: '01',
    title: 'A 100th county in a 99-county state',
    body: '4,210 rows had a NULL or blank county_name, and 26 rows were missing category_name. They map to an UNKNOWN row in each dimension so foreign keys stay intact and the sales are not dropped.',
  },
  {
    id: 'drift',
    index: '02',
    title: 'Names drift across two years',
    body: '116 stores, 249 items, 4 categories, and 2 vendors had more than one spelling or an updated name. DISTINCT ON, ordered by the most recent order date, keeps one current record per ID.',
  },
  {
    id: 'returns',
    index: '03',
    title: 'Returns stay. Duplicate lines get a key.',
    body: 'All 4,156 negative-dollar return rows stay, flagged with is_return. invoice_id plus item_no is not unique: 3,691 pairs repeat, so every line gets a surrogate sale_line_id.',
  },
  {
    id: 'invoice',
    index: '04',
    title: 'invoice_id changed meaning mid-extract',
    body: 'Avg Order Value is $254.29 in 2025 and $3,216.40 in 2026. Through August 29, 2025, invoice_id is an 11-digit line key with one row per invoice. From September 1, 2025, it is an order key: 6 digits into September 14, 2026, then 7 digits from that day. 2025 averages 1.49 rows per invoice; 2026 averages 19.17. Year-over-year unit tracking uses Avg Price per Bottle instead of order value.',
  },
] as const

export const iowaDax = {
  measures:
    'The model has 8 formatted DAX measures. Sales Prior Year and Sales YoY % keep the year-over-year comparison on the same months.',
  priorYear:
    'Sales Prior Year caps 2025 at EDATE(LastSaleDate, -12), which is 2025-11-30. CALCULATE, SAMEPERIODLASTYEAR, and KEEPFILTERS keep the comparison on the same months. Without that cap, comparing January\u2013November 2026 with all of 2025 shows a false \u221211.4% drop. The capped comparison is \u22121.8%.',
  share:
    'Category Share % uses REMOVEFILTERS on the category table inside CALCULATE, so category percentages still sum to 100.0% after a year or county filter.',
  pages:
    'Two report pages share a Year slicer. Sales YoY % uses conditional formatting for the up and down.',
} as const

export const portfolioMeta = {
  name: 'simonflohr.dev',
  url: site.url,
  repoName: 'portfolio',
  repoUrl: 'https://github.com/SimonFlohr/portfolio',
  summary:
    'A Vite and React SPA. The Pleck section switches the reader, shows two feed loads, and walks the upload. The Iowa section switches report pages and the star schema. ⌘K opens the command palette. The pre-push hook runs pnpm verify, and GitHub Actions runs the same script.',
  stack: ['React', 'TypeScript', 'Vite', 'Tailwind CSS', 'Motion', 'GitHub Actions'],
  shortcuts: ['⌘K'],
  ci: {
    workflow: '.github/workflows/ci.yml',
    command: 'pnpm verify',
    steps: ['Prettier', 'ESLint', 'tsc -b', 'vite build'],
  },
} as const

export const skillGroups = [
  {
    id: 'languages',
    title: 'Languages',
    items: [
      { name: 'TypeScript', detail: 'This site, and Pleck\u2019s app code.' },
      { name: 'JavaScript', detail: 'The browser upload code and the Node server.' },
      {
        name: 'SQL',
        detail:
          'Iowa liquor staging and the star schema. Pleck\u2019s keyset query, feed index, and trigram index.',
      },
      { name: 'Python', detail: 'Scripting, data work, and WGU coursework.' },
    ],
  },
  {
    id: 'cloud',
    title: 'Cloud, data & ORM',
    items: [
      {
        name: 'PostgreSQL',
        detail:
          'Iowa liquor: TEXT staging, DISTINCT ON, foreign keys, 0-row reconciliation. Pleck: Neon and pg_trgm.',
      },
      {
        name: 'Star schema & ELT',
        detail:
          '7-table star schema, SQL staging/deduplication, and exact row/dollar reconciliation across 4.73M rows.',
      },
      { name: 'Drizzle ORM', detail: 'Pleck\u2019s schema and queries.' },
      {
        name: 'AWS S3',
        detail: 'Private bucket. Presigned PUT and GET. A delete leaves the object.',
      },
      { name: 'Node.js', detail: 'Next.js 16. /api/upload returns the presigned PUT.' },
      {
        name: 'Clerk',
        detail: 'Sign-in is Clerk. Membership is a members row that has to exist first.',
      },
    ],
  },
  {
    id: 'practice',
    title: 'Practice',
    items: [
      { name: 'React', detail: 'React 19 on this site. Pleck\u2019s UI is React.' },
      { name: 'Next.js 16', detail: 'App Router on Pleck. This site is Vite.' },
      {
        name: 'Power BI',
        detail:
          'Iowa liquor report. .pbip, DAX time intelligence, two pages, a synced Year slicer.',
      },
      { name: 'Tailwind CSS', detail: 'Nord colors live in the theme in src/index.css.' },
      {
        name: 'Motion',
        detail: 'Layout animation and the timeline. prefers-reduced-motion turns it off.',
      },
      {
        name: 'GitHub Actions',
        detail: 'pnpm verify on pull requests. The pre-push hook runs it too.',
      },
      { name: 'Linux / macOS', detail: 'Where I do the work.' },
    ],
  },
] as const

export const timeline = [
  {
    id: 'bs',
    when: 'January 2025',
    title: 'B.S. Software Engineering',
    place: 'Western Governors University',
    body: 'Most of this was building software and then testing it: APIs, databases, security, and getting a deploy out.',
  },
  {
    id: 'ms',
    when: 'April 2026',
    title: 'M.S. Software Engineering',
    place: 'Western Governors University',
    body: 'This was design and architecture. Requirements, testing, and how the pieces of a system fit.',
  },
  {
    id: 'systems',
    when: 'Now',
    title: 'Full-stack systems',
    place: 'Pleck · Iowa liquor · simonflohr.dev',
    body: 'Pleck keeps one family\u2019s photos and notes across the US and the Netherlands. The author\u2019s local date is written at insert, the feed uses a keyset cursor, and the browser uploads to S3 with a presigned URL. Iowa wholesale liquor sales sit in a PostgreSQL star schema and a Power BI report.',
  },
] as const

export const education = [
  {
    id: 'ms',
    degree: 'M.S. Software Engineering',
    school: 'Western Governors University',
    completed: 'April 2026',
  },
  {
    id: 'bs',
    degree: 'B.S. Software Engineering',
    school: 'Western Governors University',
    completed: null,
  },
] as const

export const socialIcons = [
  { id: 'linkedin', label: 'LinkedIn', href: site.linkedin },
  { id: 'github', label: 'GitHub', href: site.github },
] as const

export const socialLinks = [
  { id: 'pleck', label: 'pleck-web', href: pleck.repoUrl },
  { id: 'iowa', label: 'iowa-liquor-sales-powerbi', href: iowa.repoUrl },
  { id: 'site', label: site.domain, href: site.url },
] as const

export const commands = [
  {
    id: 'jump-top',
    label: "Jump to 'Top'",
    hint: 'Hero',
    kind: 'section',
    sectionId: 'top',
  },
  {
    id: 'jump-pleck',
    label: "Jump to 'Pleck'",
    hint: 'SWE case study',
    kind: 'section',
    sectionId: 'pleck',
  },
  {
    id: 'jump-iowa',
    label: "Jump to 'Iowa liquor'",
    hint: 'Data case study',
    kind: 'section',
    sectionId: 'iowa',
  },
  {
    id: 'jump-site',
    label: "Jump to 'This site'",
    hint: 'How this page is built',
    kind: 'section',
    sectionId: 'site',
  },
  {
    id: 'jump-skills',
    label: "Jump to 'Skills'",
    hint: 'Stack',
    kind: 'section',
    sectionId: 'skills',
  },
  {
    id: 'jump-journey',
    label: "Jump to 'Journey'",
    hint: 'Timeline',
    kind: 'section',
    sectionId: 'journey',
  },
  {
    id: 'jump-contact',
    label: "Jump to 'Contact'",
    hint: 'Footer',
    kind: 'section',
    sectionId: 'contact',
  },
  { id: 'copy-email', label: 'Copy email', hint: site.email, kind: 'copy', value: site.email },
  {
    id: 'open-pleck',
    label: "Open 'pleck-web' on GitHub",
    hint: 'GitHub',
    kind: 'external',
    href: pleck.repoUrl,
  },
  {
    id: 'open-iowa',
    label: "Open 'iowa-liquor-sales-powerbi' on GitHub",
    hint: 'GitHub',
    kind: 'external',
    href: iowa.repoUrl,
  },
  { id: 'resume', label: 'Download resume', hint: 'PDF', kind: 'download', href: site.resumeHref },
] as const

export type Command = (typeof commands)[number]
