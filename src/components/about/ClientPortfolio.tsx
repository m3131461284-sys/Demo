import { additionalClients, clientDisclaimer, featuredClients } from '../../data/clients';

export function ClientPortfolio() {
  return (
    <section aria-labelledby="about-clients-heading" className="bg-sz-white py-14">
      <div className="mx-auto max-w-7xl px-4 md:px-6">
        <h2 id="about-clients-heading" className="m-0 text-sz-deep">
          Trusted relationships
        </h2>
        <p className="mt-2 mb-0 text-base text-sz-navy/85">
          Selected organizations and clients identified in the company&apos;s current and
          historical records.
        </p>

        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {featuredClients.map((client) => (
            <div
              key={client.name}
              className="rounded-2xl bg-sz-navy p-5 text-sz-white shadow-sm"
            >
              <p className="m-0 font-heading text-base text-sz-white">{client.name}</p>
              {client.note && (
                <p className="mt-1 mb-0 text-xs text-sz-sky">{client.note}</p>
              )}
            </div>
          ))}
        </div>

        <div className="mt-10 rounded-2xl bg-sz-mist p-6 md:p-8">
          <h3 className="m-0 font-heading text-base text-sz-deep">
            Additional client references
          </h3>
          <ul className="m-0 mt-4 grid list-none gap-x-8 gap-y-2 p-0 text-sm text-sz-navy sm:grid-cols-2 lg:grid-cols-3">
            {additionalClients.map((name) => (
              <li key={name} className="border-b border-sz-mid/10 py-1.5">
                {name}
              </li>
            ))}
          </ul>
          <p className="mt-5 mb-0 text-xs text-sz-navy/75">{clientDisclaimer}</p>
        </div>
      </div>
    </section>
  );
}
