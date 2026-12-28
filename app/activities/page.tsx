import type { Metadata } from 'next'
import Image from 'next/image'
import SiteLayout from '@/components/SiteLayout'

export const metadata: Metadata = { title: 'Activities' }

type Entry = {
  title: string
  organization: string
  period: string
  location?: string
  description: string
  items?: string[]
}

const competitions: Entry[] = [
  {
    title: 'China International College Students’ Innovation Competition (CICSIC)',
    organization: 'First Prize, Finland Regional · Team leader',
    period: 'Aug 2026',
    location: 'Finland',
    description:
      'Led the team that developed Sentinella, an integrated digital-twin system for hyperlocal-scale climate and public-health risk, and received First Prize at the Finland regional (US$3,000 award).',
  },
  {
    title: 'Interdisciplinary Contest in Modeling (ICM)',
    organization: 'Honorable Mention, COMAP',
    period: 'Feb 2026',
    description:
      'Coupled solar geometry with a 2R2C thermal network and Pareto/TOPSIS optimization for net-zero campus retrofits.',
  },
  {
    title: '2025 Asian Climate-SDG Technology Innovation Hackathon',
    organization: 'Finalist; invited presenter at COP30 · Team leader',
    period: '2025',
    location: 'Hong Kong & Belém, Brazil (COP30)',
    description:
      'Sentinella was selected as one of five finalists and showcased at a roadshow in Hong Kong; I then presented it on behalf of the team at the China Pavilion, UN Climate Change Conference (COP30), Belém.',
    items: [
      'Developed an urban digital-twin platform designed to safeguard public health against climate-related risks',
      'Integrated hydrodynamic, epidemiological, and community intelligence data',
      'Built decision-support tooling for flooding and epidemic prevention',
    ],
  },
]

const engagement: Entry[] = [
  {
    title: 'UNITAR & Nanjing University UN Immersion Programme',
    organization: 'Selected Delegate',
    period: 'Jul 2026',
    location: 'Palais des Nations, Geneva',
    description:
      'Completed a multilateral diplomacy and global governance immersion, including UN system briefings and engagement with Geneva-based international organizations.',
  },
]

const service: Entry[] = [
  {
    title: 'Standing Representative',
    organization: 'Nanjing University Student Representative Congress',
    period: '2024 – 2026',
    description:
      'Serve three consecutive terms (2024, 2025, and 2026), including the 28th, 29th, and 30th congresses. Represent student interests and contribute to university-level student affairs and campus initiatives.',
  },
  {
    title: 'Class Monitor',
    organization: 'Nanjing–Helsinki Institute in Atmospheric and Earth System Sciences',
    period: '09/2024 – 09/2025',
    description:
      'Organised academic, social, and intercollegiate activities for undergraduate students.',
  },
  {
    title: 'Outstanding Research Report',
    organization: 'Nanjing University Summer Social Practice Program',
    period: '2024',
    description:
      'Awarded Outstanding Research Report in the university summer social practice program.',
  },
  {
    title: 'Student Ambassador',
    organization: 'Global Training Initiative, North Carolina State University',
    period: '02/2025 – Present',
    description:
      'Facilitate communication between faculty and students and support international academic engagement.',
  },
  {
    title: 'Guzheng Performer',
    organization: 'Nanjing University Traditional Chinese Music Ensemble',
    period: '10/2024 – Present',
    description:
      'Perform as a guzheng player in the university ensemble, contributing to the preservation and promotion of traditional Chinese music.',
  },
]

const gallery = [
  { src: '/activities/cop30/photo1.jpg', alt: 'At COP30, Belém' },
  { src: '/activities/cop30/photo2.jpg', alt: 'Hackathon finalist certificate' },
  { src: '/activities/cop30/photo3.jpg', alt: 'Presenting Sentinella at the China Pavilion, COP30' },
  { src: '/activities/cop30/photo4.jpg', alt: 'Group photo at the China Pavilion, COP30' },
  { src: '/activities/geneva/photo1.jpg', alt: 'Palais des Nations, Geneva' },
  { src: '/activities/geneva/photo2.jpg', alt: 'UNITAR & Nanjing University UN Immersion Programme, Geneva' },
  { src: '/activities/guzheng/photo1.jpg', alt: 'Guzheng performance' },
  { src: '/activities/class-monitor/photo1.jpg', alt: 'Class visit with the Nanjing–Helsinki Institute' },
]

function EntryList({ entries }: { entries: Entry[] }) {
  return (
    <ul className="archive__list">
      {entries.map((entry) => (
        <li className="archive__item" key={entry.title}>
          <h3 className="archive__item-title">{entry.title}</h3>
          <p className="archive__item-meta">
            {entry.organization} · {entry.period}
            {entry.location ? ` · ${entry.location}` : ''}
          </p>
          <p className="archive__item-excerpt">{entry.description}</p>
          {entry.items && (
            <ul style={{ fontSize: '0.88rem', marginBottom: '0.4em' }}>
              {entry.items.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          )}
        </li>
      ))}
    </ul>
  )
}

export default function Activities() {
  return (
    <SiteLayout
      title="Activities"
      lead="Competitions, international engagement, student leadership, and social practice alongside research."
    >
      <h2>Competitions</h2>
      <EntryList entries={competitions} />

      <h2>International engagement</h2>
      <EntryList entries={engagement} />

      <h2>Service &amp; leadership</h2>
      <EntryList entries={service} />

      <h2>Outside work</h2>
      <p>Guzheng · badminton · gym · travelling.</p>

      <h2>Gallery</h2>
      <div className="photo-grid photo-grid--gallery">
        {gallery.map((photo) => (
          <figure key={photo.src}>
            <Image src={photo.src} alt={photo.alt} width={800} height={600} />
          </figure>
        ))}
      </div>
    </SiteLayout>
  )
}
