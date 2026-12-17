import { companyContent } from '../../data/content';

export function ProcessSteps() {
  return (
    <section aria-labelledby="home-process-heading" className="bg-sz-white py-14">
      <div className="mx-auto max-w-7xl px-4 md:px-6">
        <h2 id="home-process-heading" className="m-0 text-sz-deep">
          From enquiry to comfort
        </h2>
        <p className="mt-2 mb-0 text-base text-sz-navy/85">
          A clear, customer-focused pathway to selecting and installing suitable equipment.
        </p>

        <ol className="m-0 mt-8 grid list-none gap-4 p-0 lg:grid-cols-5">
          {companyContent.processSteps.map((step) => (
            <li
              key={step.number}
              className="flex flex-col rounded-2xl bg-sz-mist p-5 ring-1 ring-sz-mid/10"
            >
              <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-sz-mid font-heading text-sm text-sz-white">
                {step.number}
              </span>
              <h3 className="mt-4 mb-0 font-heading text-base text-sz-deep">{step.title}</h3>
              <p className="mt-2 mb-0 text-xs text-sz-navy/85">{step.description}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
