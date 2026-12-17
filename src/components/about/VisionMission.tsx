import { companyContent } from '../../data/content';
import { Card } from '../ui/Card';

export function VisionMission() {
  return (
    <section
      aria-label="Vision and mission"
      className="mx-auto max-w-7xl px-4 pb-12 md:px-6"
    >
      <div className="grid gap-6 md:grid-cols-2">
        <Card>
          <h2 className="m-0 font-heading text-xl text-sz-deep">Our vision</h2>
          <p className="mt-3 mb-0 text-base text-sz-navy">{companyContent.vision}</p>
        </Card>
        <Card>
          <h2 className="m-0 font-heading text-xl text-sz-deep">Our mission</h2>
          <p className="mt-3 mb-0 text-base text-sz-navy">{companyContent.mission}</p>
        </Card>
      </div>
    </section>
  );
}
