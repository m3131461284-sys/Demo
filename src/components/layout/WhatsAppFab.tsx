import { MessageCircle } from 'lucide-react';
import { whatsappLink } from '../../lib/whatsappLink';

export function WhatsAppFab() {
  const href = whatsappLink(
    'Hello Split Zone, I would like to enquire about air conditioning solutions.',
  );

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with Split Zone on WhatsApp"
      className="fixed right-5 bottom-5 z-30 inline-flex min-h-12 items-center gap-2 rounded-full bg-sz-deep px-4 py-3 text-sm font-semibold text-sz-white shadow-lg ring-2 ring-sz-white transition-colors hover:bg-sz-mid"
    >
      <MessageCircle className="h-5 w-5" aria-hidden="true" />
      <span className="hidden sm:inline">WhatsApp</span>
    </a>
  );
}
