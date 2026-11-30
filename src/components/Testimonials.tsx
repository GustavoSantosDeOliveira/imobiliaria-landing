'use client';

import { useCallback, useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, Star, Quote } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { testimonials, Testimonial } from '@/data/testimonials';
import { cn } from '@/lib/utils';

export function Testimonials() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [touchStart, setTouchStart] = useState<number | null>(null);
  const [itemsPerView, setItemsPerView] = useState(1); // Default for SSR
  const [maxIndex, setMaxIndex] = useState(testimonials.length - 1);

  const next = useCallback(() => {
    setCurrentIndex((prev) => Math.min(prev + 1, maxIndex));
  }, [maxIndex]);

  const prev = useCallback(() => {
    setCurrentIndex((prev) => Math.max(prev - 1, 0));
  }, []);

  const goToSlide = useCallback((index: number) => {
    setCurrentIndex(Math.min(Math.max(index, 0), maxIndex));
  }, [maxIndex]);

  const handleTouchStart = (e: React.TouchEvent) => {
    setTouchStart(e.touches[0].clientX);
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStart === null) return;
    const touchEnd = e.changedTouches[0].clientX;
    const diff = touchStart - touchEnd;
    if (Math.abs(diff) > 50) {
      if (diff > 0) next();
      else prev();
    }
    setTouchStart(null);
  };

  // Initialize itemsPerView on mount and update on resize
  useEffect(() => {
    const updateLayout = () => {
      const newItemsPerView = window.innerWidth >= 1024 ? 3 : 1;
      const newMaxIndex = Math.max(0, testimonials.length - newItemsPerView);
      setItemsPerView(newItemsPerView);
      setMaxIndex(newMaxIndex);
      setCurrentIndex((prev) => Math.min(prev, newMaxIndex));
    };

    updateLayout();
    window.addEventListener('resize', updateLayout);
    return () => window.removeEventListener('resize', updateLayout);
  }, []);

  const visibleTestimonials = testimonials.slice(currentIndex, currentIndex + itemsPerView);

  return (
    <section
      id="depoimentos"
      className="py-20 sm:py-28 bg-white"
      aria-labelledby="testimonials-title"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-12">
          <div>
            <h2 id="testimonials-title" className="text-3xl sm:text-4xl font-bold text-neutral-900 mb-2">
              O que dizem nossos clientes
            </h2>
            <p className="text-neutral-600">Histórias reais de quem realizou o sonho da casa própria</p>
          </div>
          <div className="flex items-center gap-2" role="tablist" aria-label="Navegar depoimentos">
            <Button
              variant="outline"
              size="icon"
              onClick={prev}
              disabled={currentIndex === 0}
              aria-label="Depoimento anterior"
              className="bg-white"
            >
              <ChevronLeft className="h-5 w-5" aria-hidden="true" />
            </Button>
            <Button
              variant="outline"
              size="icon"
              onClick={next}
              disabled={currentIndex >= maxIndex}
              aria-label="Próximo depoimento"
              className="bg-white"
            >
              <ChevronRight className="h-5 w-5" aria-hidden="true" />
            </Button>
          </div>
        </div>

        <div
          className="grid grid-cols-1 lg:grid-cols-3 gap-6"
          role="list"
          aria-label="Depoimentos de clientes"
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
        >
          {visibleTestimonials.map((testimonial, index) => (
            <article
              key={testimonial.id}
              role="listitem"
              className="relative"
            >
              <Card className="h-full border-neutral-200 hover:shadow-lg transition-shadow duration-300">
                <CardContent className="p-6">
                  {/* Quote icon */}
                  <Quote className="h-8 w-8 text-blue-100 mb-4" aria-hidden="true" />

                  {/* Content */}
                  <p className="text-neutral-700 leading-relaxed mb-6">"{testimonial.content}"</p>

                  {/* Rating */}
                  <div className="flex items-center gap-1 mb-4" role="img" aria-label={`${testimonial.rating} de 5 estrelas`}>
                    {Array.from({ length: 5 }, (_, i) => (
                      <Star
                        key={i}
                        className={cn(
                          'h-5 w-5',
                          i < testimonial.rating ? 'text-yellow-400 fill-current' : 'text-neutral-300'
                        )}
                        aria-hidden="true"
                      />
                    ))}
                  </div>

                  {/* Author */}
                  <div className="flex items-center gap-3 pt-4 border-t border-neutral-100">
                    <div className="h-10 w-10 rounded-full bg-gradient-to-br from-blue-400 to-blue-600 flex items-center justify-center text-white font-semibold" aria-hidden="true">
                      {testimonial.name.split(' ').map((n) => n[0]).join('')}
                    </div>
                    <div>
                      <div className="font-medium text-neutral-900">{testimonial.name}</div>
                      <div className="text-sm text-neutral-500">{testimonial.role} • {testimonial.location}</div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </article>
          ))}
        </div>

        {/* Dots navigation */}
        {testimonials.length > itemsPerView && (
          <div className="flex items-center justify-center gap-2 mt-8" role="tablist" aria-label="Selecionar depoimento">
            {Array.from({ length: maxIndex + 1 }, (_, i) => (
              <button
                key={i}
                role="tab"
                aria-selected={i === currentIndex}
                aria-label={`Ver depoimentos ${i + 1}`}
                onClick={() => goToSlide(i)}
                className={cn(
                  'h-2 w-2 rounded-full transition-all',
                  i === currentIndex
                    ? 'bg-blue-600 w-6'
                    : 'bg-neutral-300 hover:bg-neutral-400'
                )}
              />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}