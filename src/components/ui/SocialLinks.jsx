import { FacebookIcon, InstagramIcon, YouTubeIcon } from './BrandIcons'
import { school } from '../../data/schoolData'
import { isPlaceholder } from '../../utils/content'

const NETWORKS = [
  { key: 'instagram', label: 'Instagram', Icon: InstagramIcon },
  { key: 'youtube', label: 'YouTube', Icon: YouTubeIcon },
  { key: 'facebook', label: 'Facebook', Icon: FacebookIcon },
]

/** Social icons — any network whose URL is still a placeholder is hidden. */
export default function SocialLinks({ className = '', dark = false }) {
  const items = NETWORKS.filter((n) => !isPlaceholder(school.social[n.key]))
  if (!items.length) return null
  return (
    <ul className={`flex gap-3 ${className}`}>
      {items.map(({ key, label, Icon }) => (
        <li key={key}>
          <a
            href={school.social[key]}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`${school.name} on ${label}`}
            className={`inline-flex h-10 w-10 items-center justify-center rounded-full border transition-all duration-300 hover:-translate-y-0.5 ${
              dark
                ? 'border-ink/15 text-ink hover:border-crimson hover:bg-crimson hover:text-white'
                : 'border-white/15 text-white/80 hover:border-bronze-light hover:bg-bronze-light hover:text-ink'
            }`}
          >
            <Icon size={17} />
          </a>
        </li>
      ))}
    </ul>
  )
}
