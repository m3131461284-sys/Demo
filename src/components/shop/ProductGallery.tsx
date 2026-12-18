import { AnimatePresence, m } from 'motion/react';
import { useState } from 'react';
import { ZoomIn } from 'lucide-react';
import { ILLUSTRATIVE_EQUIPMENT_CAPTION } from '../../data/categories';
import { easeSmooth } from '../../lib/motion';
import { Modal } from '../ui/Modal';
import { PlaceholderImage } from '../ui/PlaceholderImage';

interface ProductGalleryProps {
  images: string[];
  productName: string;
}

export function ProductGallery({ images, productName }: ProductGalleryProps) {
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [zoomOpen, setZoomOpen] = useState(false);

  const activeImage = images[selectedIndex] ?? images[0];

  return (
    <div className="space-y-3">
      <div className="overflow-hidden rounded-2xl bg-sz-white p-4 shadow-sm ring-1 ring-sz-mid/10">
        <button
          type="button"
          onClick={() => activeImage && setZoomOpen(true)}
          aria-label={`Zoom image for ${productName}`}
          className="group relative flex aspect-[4/3] w-full items-center justify-center overflow-hidden rounded-xl bg-sz-mist"
        >
          <AnimatePresence mode="wait">
            <m.div
              key={activeImage ?? 'empty'}
              initial={{ opacity: 0.35, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0.35 }}
              transition={{ duration: 0.22, ease: easeSmooth }}
              className="flex h-full w-full items-center justify-center"
            >
              <PlaceholderImage
                src={activeImage}
                alt={`${productName} — ${ILLUSTRATIVE_EQUIPMENT_CAPTION}`}
                width={494}
                height={477}
                loading="eager"
                className="h-full w-full object-contain p-4"
              />
            </m.div>
          </AnimatePresence>
          {activeImage && (
            <span className="absolute right-3 bottom-3 inline-flex items-center gap-1 rounded-lg bg-sz-deep/85 px-2.5 py-1 text-xs font-semibold text-sz-white opacity-90 group-hover:opacity-100">
              <ZoomIn className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Zoom</span>
            </span>
          )}
        </button>
        <p className="mt-2.5 mb-0 text-center text-xs font-semibold text-sz-navy/75">
          {ILLUSTRATIVE_EQUIPMENT_CAPTION}
        </p>
      </div>

      {images.length > 1 && (
        <div className="flex flex-wrap gap-2">
          {images.map((src, idx) => (
            <button
              key={`${src}-${idx}`}
              type="button"
              onClick={() => setSelectedIndex(idx)}
              aria-label={`View image ${idx + 1} of ${productName}`}
              className={`h-16 w-20 overflow-hidden rounded-xl border-2 bg-sz-mist p-1 ${
                idx === selectedIndex ? 'border-sz-mid' : 'border-transparent'
              }`}
            >
              <PlaceholderImage
                src={src}
                alt={`${productName} thumbnail ${idx + 1}`}
                className="h-full w-full object-contain"
              />
            </button>
          ))}
        </div>
      )}

      <Modal
        open={zoomOpen}
        onOpenChange={setZoomOpen}
        title={productName}
        description={ILLUSTRATIVE_EQUIPMENT_CAPTION}
        maxWidthClass="max-w-3xl"
      >
        <div className="flex items-center justify-center rounded-xl bg-sz-mist p-4">
          <PlaceholderImage
            src={activeImage}
            alt={`${productName} — ${ILLUSTRATIVE_EQUIPMENT_CAPTION}`}
            className="max-h-[70vh] w-auto object-contain"
          />
        </div>
      </Modal>
    </div>
  );
}
