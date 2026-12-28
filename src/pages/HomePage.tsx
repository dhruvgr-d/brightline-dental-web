import { clinic } from '../data/clinic.ts'
import { AboutClinic } from '../components/AboutClinic.tsx'
import { Container } from '../components/Container.tsx'
import { Hero } from '../components/Hero.tsx'
import { ServiceCard } from '../components/ServiceCard.tsx'
import { usePageTitle } from '../hooks/usePageTitle.ts'

export function HomePage() {
  usePageTitle(clinic.name)

  return (
    <>
      <Hero />
      <section className="bg-white py-16">
        <Container>
          <h2 className="text-center text-3xl">{clinic.servicesHeading}</h2>
          <p className="mx-auto mt-3 max-w-2xl text-center text-base leading-relaxed text-muted">
            {clinic.servicesIntro}
          </p>
          <ul className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {clinic.services.map((service) => (
              <li key={service.name}>
                <ServiceCard
                  name={service.name}
                  description={service.description}
                  icon={service.icon}
                />
              </li>
            ))}
          </ul>
        </Container>
      </section>
      <AboutClinic />
    </>
  )
}
