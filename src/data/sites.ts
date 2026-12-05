import { splitPeopleNames } from '../lib/people-names'

export type SiteBatch = '1' | '2' | '3' | '4' | '5' | '6'

export type BatchStatus = 'upcoming' | 'ongoing' | 'completed' | 'starting' | 'screening'

type SiteInput = {
  name: string
  city: string
  /** Indian state / union territory for geographical filtering */
  state: string
  batch: SiteBatch
  website: string
  location: { lat: number; lng: number }
  pi: string
  /** Clinical research coordinators (comma-separated), shown separately from PIs */
  coordinators?: string
}

export type ParticipatingSite = SiteInput & {
  /** Parsed from `pi` for linked person UI */
  investigatorNames: string[]
  /** Parsed from `coordinators` for linked person UI */
  coordinatorNames: string[]
}

function withPeople(site: SiteInput): ParticipatingSite {
  return {
    ...site,
    investigatorNames: splitPeopleNames(site.pi),
    coordinatorNames: splitPeopleNames(site.coordinators),
  }
}

export type SiteBatchInfo = {
  id: SiteBatch
  title: string
  /** Inclusive start month as YYYY-MM */
  start?: string

  /** Inclusive end month as YYYY-MM */
  end?: string
  /** Explicit status; when set, overrides date-derived status */
  status?: BatchStatus
  sites: ParticipatingSite[]
}

/** Batch marker/label colors — resolve from design tokens at call time. */
export const batchColorTokens: Record<SiteBatch, string> = {
  '1': '--brand',
  '2': '--accent',
  '3': '--brand-deep',
  '4': '--accent-hover',
  '5': '--brand-darker',
  '6': '--ink',
}

const siteInputs: SiteInput[] = [
  {
    name: 'HBT Medical College And Dr. R N Cooper Municipal General Hospital',
    location: { lat: 19.10790971021016, lng: 72.83623768267398 },
    city: 'Mumbai',
    state: 'Maharashtra',
    batch: '1',
    website: 'https://hbtmc.edu.in/',
    pi: 'Geeta Ghag, Vipul Nandu',
    coordinators: 'Snehal Jadhav',
  },
  {
    name: 'IPGME&R and SSKM Hospital',
    location: { lat: 22.540269944753586, lng: 88.34186296554837 },
    city: 'Kolkata',
    state: 'West Bengal',
    batch: '1',
    website: 'http://www.ipgmer.gov.in/',
    pi: 'Shamita Chatterjee, Maitreyee Mukherjee',
    coordinators: 'Sayeli Das',
  },
  {
    name: 'Christian Medical College & Hospital',
    location: { lat: 30.911165478936997, lng: 75.86348436577856 },
    city: 'Ludhiana',
    state: 'Punjab',
    batch: '1',
    website: 'https://www.cmcludhiana.in/',
    pi: 'Parvez Haque, Thejus Varghese',
    coordinators: 'Amandeep Kaur',
  },
  {
    name: 'Government Medical College & Hospital',
    location: { lat: 30.692216564214863, lng: 76.7551942229613 },
    city: 'Chandigarh',
    state: 'Chandigarh',
    batch: '1',
    website: 'https://www.gmch.gov.in/',
    pi: 'Rajeev Sharma',
    coordinators: 'Divya Sharma',
  },
  {
    name: 'Himalayan Institute of Medical Sciences',
    location: { lat: 30.193327822632433, lng: 78.16497428998137 },
    city: 'Dehradun',
    state: 'Uttarakhand',
    batch: '1',
    website: 'https://srhu.edu.in/medical-sciences/',
    pi: 'Hemant Nautiyal',
    coordinators: 'Anju Paliyal',
  },
  {
    name: 'Seth G.S. Medical College and King Edward Memorial Hospital',
    location: { lat: 19.002633531934915, lng: 72.84142762699638 },
    city: 'Mumbai',
    state: 'Maharashtra',
    batch: '2',
    website: 'https://www.kem.edu/',
    pi: 'Monty Khajanchi',
    coordinators: 'Snehal Jadhav',
  },
  {
    name: 'Lokmanya Tilak Municipal Medical College and General Hospital',
    location: { lat: 19.036157387791466, lng: 72.85942328082004 },
    city: 'Mumbai',
    state: 'Maharashtra',
    batch: '2',
    website: 'https://ltmgh.com/',
    pi: 'Vineet Kumar',
    coordinators: 'Snehal Jadhav',
  },
  {
    name: 'Holy Family Hospital',
    location: { lat: 28.56218828970658, lng: 77.27511129639481 },
    city: 'New Delhi',
    state: 'Delhi',
    batch: '2',
    website: 'https://www.hfhdelhi.org/',
    pi: 'Aisvarya Kapoor',
    coordinators: 'Himanshu Kumar',
  },
  {
    name: 'Assam Medical College & Hospital',
    location: { lat: 27.483625508772267, lng: 94.94401488101919 },
    city: 'Dibrugarh',
    state: 'Assam',
    batch: '2',
    website: 'https://amch-dibrugarh.assam.gov.in/',
    pi: 'Jishan Ahmed',
    coordinators: 'Noireeta Chetiapatra',
  },
  {
    name: 'Dayanand Medical College & Hospital',
    location: { lat: 30.916655731118574, lng: 75.83081233862086 },
    city: 'Ludhiana',
    state: 'Punjab',
    batch: '2',
    website: 'https://www.dmch.edu/',
    pi: 'Jaspal Singh',
    coordinators: 'Muskaan Katyal',
  },
  {
    name: 'SKIMS Soura',
    city: 'Srinagar',
    state: 'Jammu and Kashmir',
    website: 'https://www.skims.ac.in/',
    location: { lat: 34.135671, lng: 74.801166 },
    batch: '3',
    pi: 'Rouf A Wani',
    coordinators: 'Umaidah Farooq',
  },
  {
    name: 'SMHS Hospital, Government Medical College',
    city: 'Srinagar',
    state: 'Jammu and Kashmir',
    website: 'https://www.gmcs.ac.in/Hospital.aspx?id=IcAZzO4amRY=',
    location: { lat: 34.08616, lng: 74.79731 },
    batch: '3',
    pi: 'Arshad Rashid',
    coordinators: 'Tazafat Jaan',
  },
  {
    name: 'Postgraduate Institute of Medical Education and Research (PGIMER)',
    city: 'Chandigarh',
    state: 'Chandigarh',
    website: 'https://pgimer.edu.in/',
    location: { lat: 30.766, lng: 76.7754 },
    batch: '3',
    pi: 'Ashish Gupta',
    coordinators: 'Love Jain',
  },
  {
    name: 'Government Medical College, Patiala',
    website: 'https://gmcpatiala.edu.in/',
    location: { lat: 30.3281, lng: 76.3862 },
    city: 'Patiala',
    state: 'Punjab',
    batch: '3',
    pi: 'Ashwani Kumar',
    coordinators: 'Lakhveer Singh',
  },
  {
    name: 'Medical College and Hospital, Kolkata',
    city: 'Kolkata',
    state: 'West Bengal',
    website: 'https://www.medicalcollegekolkata.in/',
    location: { lat: 22.5736, lng: 88.3619 },
    batch: '3',
    pi: 'Uttam Mondal',
    coordinators: 'Sayeli Das',
  },
]

export const participatingSites: ParticipatingSite[] = siteInputs.map(withPeople)

/**
 * Batch windows follow the protocol: each batch runs 13 months with an
 * anticipated 6-month overlap, starting from the trial start (Feb 2025).
 * Status is set explicitly for batches without confirmed dates.
 */
export const siteBatches: SiteBatchInfo[] = [
  {
    id: '1',
    title: 'Batch 1',
    start: '2025-02',
    end: '2026-03',
    sites: participatingSites.filter((site) => site.batch === '1'),
  },
  {
    id: '2',
    title: 'Batch 2',
    start: '2025-12',
    end: '2027-01',
    sites: participatingSites.filter((site) => site.batch === '2'),
  },
  {
    id: '3',
    title: 'Batch 3',
    start: '2026-11', // Sites started the week of 16 November.
    status: 'ongoing',
    sites: participatingSites.filter((site) => site.batch === '3'),
  },
  {
    id: '4',
    title: 'Batch 4',
    status: 'screening',
    sites: [],
  },
  {
    id: '5',
    title: 'Batch 5',
    status: 'screening',
    sites: [],
  },
  {
    id: '6',
    title: 'Batch 6',
    status: 'screening',
    sites: [],
  },
]

const monthFormatter = new Intl.DateTimeFormat('en-GB', {
  month: 'short',
  year: 'numeric',
})

function parseYearMonth(value: string): { year: number; month: number } {
  const [year, month] = value.split('-').map(Number)
  return { year, month }
}

export function formatBatchMonth(value: string): string {
  const { year, month } = parseYearMonth(value)
  return monthFormatter.format(new Date(year, month - 1, 1))
}

export function getBatchStatus(
  batch: Pick<SiteBatchInfo, 'start' | 'end' | 'status'>,
  now = new Date(),
): BatchStatus {
  if (batch.status) return batch.status
  if (!batch.start || !batch.end) return 'upcoming'

  const start = parseYearMonth(batch.start)
  const end = parseYearMonth(batch.end)
  const startDate = new Date(start.year, start.month - 1, 1)
  const endDate = new Date(end.year, end.month, 0, 23, 59, 59, 999)

  if (now < startDate) return 'upcoming'
  if (now > endDate) return 'completed'
  return 'ongoing'
}

export const batchStatusLabels: Record<BatchStatus, string> = {
  upcoming: 'Upcoming',
  ongoing: 'Ongoing',
  completed: 'Completed',
  starting: 'Starting',
  screening: 'Screening clusters',
}

export const batchStatusPillClass: Record<BatchStatus, string> = {
  upcoming: 'status-pill status-pill--upcoming',
  ongoing: 'status-pill status-pill--live',
  completed: 'status-pill status-pill--completed',
  starting: 'status-pill status-pill--starting',
  screening: 'status-pill status-pill--screening',
}

export const siteBatchViews = siteBatches.map((batch) => {
  const status = getBatchStatus(batch)
  const startLabel = batch.start ? formatBatchMonth(batch.start) : null
  const endLabel = batch.end ? formatBatchMonth(batch.end) : null
  const notYetStarted = status === 'upcoming' || status === 'starting' || status === 'screening'
  return {
    ...batch,
    status,
    statusLabel: batchStatusLabels[status],
    statusClass: batchStatusPillClass[status],
    titleClass: `sites-batch__title sites-batch__title--${batch.id}`,
    startLabel,
    endLabel,
    startedPill: startLabel ? `${notYetStarted ? 'Starts' : 'Started'} ${startLabel}` : null,
    endsPill: endLabel ? `${status === 'completed' ? 'Ended' : 'Ends'} ${endLabel}` : null,
  }
})

export type SiteBatchView = (typeof siteBatchViews)[number]
