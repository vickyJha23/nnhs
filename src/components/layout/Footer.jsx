import { Link } from 'react-router-dom'
import { Clock, Mail, MapPin, Phone } from 'lucide-react'
import { Crest } from '../ui/Logo'
import TileBar from '../ui/TileBar'
import SocialLinks from '../ui/SocialLinks'
import { footerNav } from '../../data/navigationData'
import { fullAddress, school } from '../../data/schoolData'
import { directionsHref, isPlaceholder, mailHref, telHref } from '../../utils/content'

function Column({ title, links }) {
  return (
    <div>
      <h3 className="font-sans text-[0.72rem] font-bold tracking-[0.2em] text-bronze-light uppercase">{title}</h3>
      <ul className="mt-5 space-y-3">
        {links.map((l) => (
          <li key={l.to}>
            <Link to={l.to} className="text-[0.92rem] text-white/70 transition-colors hover:text-white">
              {l.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  )
}

export default function Footer() {
  const tel = telHref()
  const mail = mailHref()
  const year = new Date().getFullYear()

  return (
    <footer className="bg-grain relative overflow-hidden bg-ink text-white" aria-labelledby="footer-title">
      <h2 id="footer-title" className="sr-only">
        Footer
      </h2>
      <div className="container-x relative grid gap-12 pt-20 pb-14 md:grid-cols-2 lg:grid-cols-[1.35fr_0.8fr_0.8fr_1.25fr]">
        <div>
          <div className="flex items-center gap-4">
            <Crest width={72} />
            <div>
              <p className="font-serif text-[1.35rem] leading-tight">New National High School</p>
              <p className="mt-1 text-[0.7rem] font-bold tracking-[0.2em] text-bronze-light uppercase">
                Boisar (W) · Estd. {school.established}
              </p>
            </div>
          </div>
          <p className="mt-6 max-w-sm text-[0.95rem] leading-relaxed text-white/65">
            An {school.medium} school in Boisar (W), Palghar — nurturing knowledge, character and confidence in every
            child since {school.established}.
          </p>
          <TileBar className="mt-6" />
          <SocialLinks className="mt-6" />
        </div>

        <Column title="School" links={footerNav.school} />
        <Column title="Explore" links={footerNav.explore} />

        <div>
          <h3 className="font-sans text-[0.72rem] font-bold tracking-[0.2em] text-bronze-light uppercase">Visit & Contact</h3>
          <ul className="mt-5 space-y-4 text-[0.92rem] text-white/70">
            <li className="flex gap-3">
              <MapPin size={18} className="mt-0.5 shrink-0 text-bronze-light" aria-hidden="true" />
              <a href={directionsHref()} target="_blank" rel="noopener noreferrer" className="hover:text-white">
                {fullAddress()}
              </a>
            </li>
            <li className="flex gap-3">
              <Phone size={18} className="mt-0.5 shrink-0 text-bronze-light" aria-hidden="true" />
              {tel ? (
                <a href={tel} className="hover:text-white">
                  {school.contact.phoneDisplay}
                </a>
              ) : (
                <span>{school.contact.phoneDisplay}</span>
              )}
            </li>
            <li className="flex gap-3">
              <Mail size={18} className="mt-0.5 shrink-0 text-bronze-light" aria-hidden="true" />
              {mail ? (
                <a href={mail} className="break-all hover:text-white">
                  {school.contact.email}
                </a>
              ) : (
                <span>{school.contact.email}</span>
              )}
            </li>
            <li className="flex gap-3">
              <Clock size={18} className="mt-0.5 shrink-0 text-bronze-light" aria-hidden="true" />
              <span>
                {school.contact.officeHours[0].days}: {school.contact.officeHours[0].time}
              </span>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="container-x flex flex-col gap-4 py-6 text-[0.8rem] text-white/50 md:flex-row md:items-center md:justify-between">
          <p>
            © {year} New National High School. All Rights Reserved.
            {!isPlaceholder(school.affiliationNumber) && <span> · {school.affiliationNumber}</span>}
            <span> · Developed by Rajesh Jha</span>
          </p>
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-6">
            <ul className="flex gap-6">
              {footerNav.legal.map((l) => (
                <li key={l.to}>
                  <Link to={l.to} className="hover:text-white">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
            <p className="sm:border-l sm:border-white/15 sm:pl-6">
              Created by{' '}
              <a href="https://realsight.co.in" target="_blank" rel="noopener" className="font-semibold text-bronze-light underline-offset-4 transition-colors hover:text-white hover:underline">
                realsight.co.in
              </a>
            </p>
          </div>
        </div>
      </div>
    </footer>
  )
}
