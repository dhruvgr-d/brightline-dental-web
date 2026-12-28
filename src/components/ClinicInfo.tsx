import { clinic } from '../data/clinic.ts'

export function ClinicInfo() {
  return (
    <aside className="rounded-2xl bg-foam p-6 sm:p-8">
      <h2 className="text-2xl">{clinic.contact.infoHeading}</h2>

      <div className="mt-6">
        <h3 className="text-base">Our Address</h3>
        <p className="mt-1 text-sm leading-relaxed text-muted">{clinic.address}</p>
      </div>

      <div className="mt-6 border-t border-primary/15 pt-6">
        <h3 className="text-base">Phone Number</h3>
        <a href={clinic.phoneHref} className="mt-1 inline-flex text-sm font-medium text-navy">
          {clinic.phoneDisplay}
        </a>
      </div>

      <div className="mt-6 border-t border-primary/15 pt-6">
        <h3 className="text-base">Opening Hours</h3>
        <ul className="mt-2 space-y-1 text-sm text-muted">
          {clinic.hours.map((row) => (
            <li key={row.days} className="flex justify-between gap-4">
              <span>{row.days}</span>
              <span>{row.time}</span>
            </li>
          ))}
        </ul>
      </div>
    </aside>
  )
}
