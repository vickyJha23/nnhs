import SectionHeading from '../ui/SectionHeading'

export default function ClassroomVideo() {
  return (
    <section id="classroom-video" className="section bg-sand" aria-labelledby="classroom-video-title">
      <div className="container-x">
        <SectionHeading
          id="classroom-video-title"
          align="center"
          eyebrow="Inside Our Classrooms"
          title="Smart-class learning"
          intro="A lesson on the surface area of a cube, taught on our interactive digital board."
        />
        <video
          className="mx-auto mt-12 aspect-[832/464] w-full max-w-4xl rounded-2xl bg-ink shadow-[0_40px_80px_-40px_rgb(0_0_0/0.6)]"
          src="/videos/smart-class-lesson.mp4"
          poster="/videos/smart-class-lesson-poster.webp"
          controls
          playsInline
          preload="none"
          aria-label="Smart-class lesson on the surface area of a cube"
        />
      </div>
    </section>
  )
}
