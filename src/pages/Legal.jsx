import PageHero from '../components/ui/PageHero'
import { school } from '../data/schoolData'
import { useSeo } from '../hooks/useSeo'

/**
 * Basic privacy & terms pages. Have them reviewed by the school management
 * before launch.
 */
const CONTENT = {
  privacy: {
    title: 'Privacy Policy',
    path: '/privacy-policy',
    sections: [
      ['Information we collect', 'When you submit an enquiry or contact form, the details you enter (such as names, phone number, email, class and message) are placed into a WhatsApp message that you choose to send to the school. The website itself does not store this information.'],
      ['How we use it', `${school.name} uses the information you send only to respond to your enquiry and to communicate about admissions and school matters. We do not sell or share it with third parties for marketing.`],
      ['Third-party services', 'This website may load content from Google Maps and YouTube when you choose to view a map or video. WhatsApp messages are governed by WhatsApp’s own privacy policy.'],
      ['Children’s information', 'Information about children is collected only from parents or guardians, and only for admission and school-related purposes.'],
      ['Contact', `For any privacy question, please contact the school office at ${school.contact.phoneDisplay}.`],
    ],
  },
  terms: {
    title: 'Terms of Use',
    path: '/terms',
    sections: [
      ['Use of this website', `This website provides general information about ${school.name}. While we try to keep it accurate and up to date, details such as admissions, fees and schedules should be confirmed with the school office.`],
      ['Content', 'Photographs, text and the school crest on this website belong to the school and may not be reused without permission.'],
      ['External links', 'Links to third-party websites (for example maps, WhatsApp, Instagram or YouTube) are provided for convenience; the school is not responsible for their content.'],
      ['Changes', 'These terms may be updated from time to time. Continued use of the website means you accept the current version.'],
    ],
  },
}

export default function Legal({ kind }) {
  const page = CONTENT[kind]
  useSeo({ title: page.title, description: `${page.title} for the ${school.name} website.`, path: page.path })
  return (
    <>
      <PageHero breadcrumb={page.title} title={page.title} intro="Last updated: December 2026" />
      <section className="section">
        <div className="container-x max-w-3xl">
          {page.sections.map(([h, p]) => (
            <div key={h} className="mb-10">
              <h2 className="text-[1.6rem]">{h}</h2>
              <p className="mt-3 leading-relaxed text-muted">{p}</p>
            </div>
          ))}
        </div>
      </section>
    </>
  )
}
