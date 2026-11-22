import { ArrowRight } from 'lucide-react'
import Button from '../components/ui/Button'
import { Crest } from '../components/ui/Logo'
import { useSeo } from '../hooks/useSeo'

export default function NotFound() {
  useSeo({ title: 'Page not found' })
  return (
    <section className="bg-grain relative flex min-h-[90vh] items-center bg-crest-pattern pt-32 pb-20 text-white">
      <div className="container-x relative text-center">
        <Crest width={110} className="mx-auto" />
        <p className="mt-8 text-[0.75rem] font-bold tracking-[0.3em] text-bronze-light uppercase">Error 404</p>
        <h1 className="mt-3 text-[2.6rem] text-white sm:text-[3.4rem]">This page has moved on</h1>
        <p className="mx-auto mt-4 max-w-md text-white/70">The page you’re looking for doesn’t exist. Let’s get you back on track.</p>
        <div className="mt-9 flex flex-col justify-center gap-3 sm:flex-row">
          <Button to="/" iconRight={ArrowRight}>
            Back to Home
          </Button>
          <Button to="/contact" variant="outline-light">
            Contact Us
          </Button>
        </div>
      </div>
    </section>
  )
}
