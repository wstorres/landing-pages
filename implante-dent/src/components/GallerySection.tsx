import { useState } from 'react';
import { X } from 'lucide-react';
import { GALLERY_IMAGES } from '@/config';

export default function GallerySection() {
  const [selectedImage, setSelectedImage] = useState<(typeof GALLERY_IMAGES)[number] | null>(
    null
  );

  return (
    <section id="galeria" className="bg-white py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <span className="text-xs font-bold uppercase tracking-widest text-destaque">
            Galeria
          </span>
          <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-marca sm:text-4xl">
            Estrutura, atendimento e cuidado clínico
          </h2>
          <p className="mt-3 text-base text-slate-600 sm:text-lg">
            Conheça um pouco mais do nosso ambiente e da nossa rotina de atendimento.
          </p>
        </div>

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {GALLERY_IMAGES.map((img) => (
            <button
              key={img.src}
              type="button"
              onClick={() => setSelectedImage(img)}
              className="group overflow-hidden rounded-2xl border border-slate-200 bg-slate-50 text-left shadow-sm transition-all hover:shadow-md focus:outline-none focus:ring-2 focus:ring-destaque"
            >
              <div className="overflow-hidden">
                <img
                  src={img.src}
                  alt={img.alt}
                  loading="lazy"
                  className="h-60 w-full object-cover transition-transform duration-300 group-hover:scale-105"
                />
              </div>
              <div className="px-4 py-3">
                <p className="text-sm font-medium text-slate-700">{img.caption}</p>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Lightbox */}
      {selectedImage && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={selectedImage.alt}
          onClick={() => setSelectedImage(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative max-w-3xl overflow-hidden rounded-2xl bg-white shadow-2xl"
          >
            <button
              type="button"
              onClick={() => setSelectedImage(null)}
              aria-label="Fechar imagem"
              className="absolute right-3 top-3 rounded-full bg-black/60 p-2 text-white transition-colors hover:bg-black/80"
            >
              <X className="h-5 w-5" />
            </button>
            <img
              src={selectedImage.src}
              alt={selectedImage.alt}
              className="max-h-[75vh] w-full object-contain bg-slate-900"
            />
            <div className="p-4 text-center">
              <p className="text-sm font-medium text-slate-700">{selectedImage.caption}</p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
