'use client';

import Link from 'next/link';
import { useCallback, useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import { ChevronLeft, ChevronRight, Home, Building2, Building, MapPin, BedDouble, Bath, Car, LayoutGrid } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { properties, Property, propertyTypes } from '@/data/properties';
import { cn } from '@/lib/utils';
import { formatCurrency } from '@/lib/financing';

function getPropertyIcon(type: Property['type']) {
  switch (type) {
    case 'apartment':
      return Building;
    case 'house':
      return Home;
    case 'penthouse':
      return Building2;
    default:
      return Building;
  }
}

export function PropertyCarousel() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [touchStart, setTouchStart] = useState<number | null>(null);
  const carouselRef = useRef<HTMLDivElement>(null);

  const featuredProperties = properties.filter((p) => p.featured);
  const allProperties = properties;

  const next = useCallback(() => {
    setCurrentIndex((prev) => (prev + 1) % featuredProperties.length);
  }, []);

  const prev = useCallback(() => {
    setCurrentIndex((prev) => (prev - 1 + featuredProperties.length) % featuredProperties.length);
  }, []);

  const goToSlide = useCallback((index: number) => {
    setCurrentIndex(index);
  }, []);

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

  // Auto-advance
  useEffect(() => {
    const interval = setInterval(next, 5000);
    return () => clearInterval(interval);
  }, [next]);

  const PropertyCard = ({ property }: { property: Property }) => (
    <Card className="h-full flex flex-col overflow-hidden transition-all duration-300 hover:shadow-xl group">
      <div className="relative aspect-[4/3] overflow-hidden bg-neutral-100">
        {property.image ? (
          <Image
            src={property.image}
            alt={`${property.title} em ${property.neighborhood}`}
            fill
            className="object-cover group-hover:scale-105 transition-transform duration-500"
            sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
          />
        ) : (
          <div className="flex items-center justify-center h-full w-full bg-gradient-to-br from-blue-100 to-blue-200">
            {(() => {
              const Icon = getPropertyIcon(property.type);
              return <Icon className="h-16 w-16 text-blue-300" aria-hidden="true" />;
            })()}
          </div>
        )}
        <div className="absolute top-3 left-3">
          <Badge variant="secondary" className="text-xs">
            {propertyTypes[property.type]}
          </Badge>
        </div>
        <div className="absolute top-3 right-3">
          <Button variant="ghost" size="icon" className="bg-white/90 backdrop-blur-sm hover:bg-white">
            <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
            </svg>
          </Button>
        </div>
      </div>
      <CardContent className="flex-1 flex flex-col p-5">
        <div className="flex items-center gap-1 text-sm text-neutral-500 mb-2" aria-label="Localização">
          <MapPin className="h-4 w-4" aria-hidden="true" />
          <span>{property.neighborhood}, {property.city}</span>
        </div>
        <h3 className="text-lg font-semibold text-neutral-900 mb-1">{property.title}</h3>
        <div className="text-2xl font-bold text-blue-600 mb-4">{formatCurrency(property.price)}</div>
        <div className="flex flex-wrap items-center gap-4 text-sm text-neutral-600 mt-auto" role="list" aria-label="Características do imóvel">
          <div className="flex items-center gap-1" role="listitem">
            <BedDouble className="h-4 w-4" aria-hidden="true" />
            <span>{property.bedrooms} quartos</span>
          </div>
          <div className="flex items-center gap-1" role="listitem">
            <Bath className="h-4 w-4" aria-hidden="true" />
            <span>{property.bathrooms} banheiros</span>
          </div>
          <div className="flex items-center gap-1" role="listitem">
            <Car className="h-4 w-4" aria-hidden="true" />
            <span>{property.parking} vagas</span>
          </div>
          <div className="flex items-center gap-1" role="listitem">
            <span className="h-4 w-4" aria-hidden="true">📐</span>
            <span>{property.area}m²</span>
          </div>
        </div>
      </CardContent>
    </Card>
  );

  return (
    <section
      id="imoveis"
      className="py-20 sm:py-28 bg-white"
      aria-labelledby="properties-title"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-12">
          <div>
            <h2 id="properties-title" className="text-3xl sm:text-4xl font-bold text-neutral-900 mb-2">
              Imóveis em destaque
            </h2>
            <p className="text-neutral-600">Seleção especial com as melhores oportunidades do momento</p>
          </div>
          <Link
            href="#todos-imoveis"
            className="inline-flex items-center justify-center w-full sm:w-auto rounded-lg border border-neutral-300 bg-white px-4 py-2 text-sm font-medium text-neutral-700 hover:bg-neutral-50 transition-colors"
          >
            Ver todos os imóveis
          </Link>
        </div>

        {/* Featured Carousel */}
        <div className="mb-12" role="region" aria-label="Imóveis em destaque" aria-roledescription="carousel">
          <div
            ref={carouselRef}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
            role="group"
            aria-roledescription="slide"
            onTouchStart={handleTouchStart}
            onTouchEnd={handleTouchEnd}
          >
            {featuredProperties.map((property, index) => (
              <div key={property.id} role="group" aria-roledescription="slide" aria-label={`Imóvel ${index + 1} de ${featuredProperties.length}`}>
                <PropertyCard property={property} />
              </div>
            ))}
          </div>

          {/* Carousel Controls */}
          <div className="flex items-center justify-center gap-4 mt-8">
            <Button
              variant="outline"
              size="icon"
              onClick={prev}
              aria-label="Imóvel anterior"
              className="bg-white border-neutral-300 hover:border-blue-500 hover:text-blue-600"
            >
              <ChevronLeft className="h-5 w-5" aria-hidden="true" />
            </Button>
            <div className="flex items-center gap-2" role="tablist" aria-label="Selecionar imóvel">
              {featuredProperties.map((_, index) => (
                <button
                  key={index}
                  role="tab"
                  aria-selected={index === currentIndex}
                  aria-label={`Ir para imóvel ${index + 1}`}
                  onClick={() => goToSlide(index)}
                  className={cn(
                    'h-2 w-2 rounded-full transition-all',
                    index === currentIndex
                      ? 'bg-blue-600 w-6'
                      : 'bg-neutral-300 hover:bg-neutral-400'
                  )}
                />
              ))}
            </div>
            <Button
              variant="outline"
              size="icon"
              onClick={next}
              aria-label="Próximo imóvel"
              className="bg-white border-neutral-300 hover:border-blue-500 hover:text-blue-600"
            >
              <ChevronRight className="h-5 w-5" aria-hidden="true" />
            </Button>
          </div>
        </div>

        {/* All Properties Grid */}
        <div id="todos-imoveis" role="region" aria-label="Todos os imóveis">
          <h3 className="text-2xl font-bold text-neutral-900 mb-6">Todos os imóveis disponíveis</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {allProperties.map((property) => (
              <div key={property.id}>
                <PropertyCard property={property} />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}