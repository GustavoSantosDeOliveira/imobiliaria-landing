'use client';

import Link from 'next/link';
import { MapPin, Phone, Mail, Scale, Shield, FileText } from 'lucide-react';
import { cn } from '@/lib/utils';
import { useState, useEffect } from 'react';
import { FooterLogo } from '@/components/Logo';

// Custom SVG icons for social media (not available in lucide-react)
function FacebookIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
    </svg>
  );
}

function InstagramIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </svg>
  );
}

// LinkedIn and YouTube custom icons since they don't exist in lucide-react
function LinkedinIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
    </svg>
  );
}

function YoutubeIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/>
    </svg>
  );
}

const footerLinks = {
  empresa: [
    { label: 'Sobre nós', href: '#sobre' },
    { label: 'Nossa equipe', href: '#equipe' },
    { label: 'Trabalhe conosco', href: '#vagas' },
    { label: 'Imprensa', href: '#imprensa' },
  ],
  servicos: [
    { label: 'Comprar imóvel', href: '#comprar' },
    { label: 'Vender imóvel', href: '#vender' },
    { label: 'Alugar imóvel', href: '#alugar' },
    { label: 'Avaliação gratuita', href: '#avaliacao' },
  ],
  suporte: [
    { label: 'Central de ajuda', href: '#ajuda' },
    { label: 'Perguntas frequentes', href: '#faq' },
    { label: 'Fale conosco', href: '#contato' },
    { label: 'Ouvidoria', href: '#ouvidoria' },
  ],
  legal: [
    { label: 'Política de privacidade', href: '#privacidade' },
    { label: 'Termos de uso', href: '#termos' },
    { label: 'LGPD', href: '#lgpd' },
    { label: 'Código de ética', href: '#etica' },
  ],
};

const socialLinks = [
  { icon: FacebookIcon, href: 'https://facebook.com', label: 'Facebook' },
  { icon: InstagramIcon, href: 'https://instagram.com', label: 'Instagram' },
  { icon: LinkedinIcon, href: 'https://linkedin.com', label: 'LinkedIn' },
  { icon: YoutubeIcon, href: 'https://youtube.com', label: 'YouTube' },
];

const certifications = [
  { icon: Scale, label: 'CRECI 12345-J' },
  { icon: Shield, label: 'Secovi SP' },
  { icon: FileText, label: 'ABMI' },
];

export function Footer() {
  const [currentYear, setCurrentYear] = useState(2025);

  useEffect(() => {
    setCurrentYear(new Date().getFullYear());
  }, []);

  return (
    <footer className="bg-neutral-950 text-neutral-300" role="contentinfo">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-8 mb-12">
          {/* Brand */}
          <div className="lg:col-span-2 xl:col-span-1">
            <FooterLogo />
            <p className="text-neutral-400 text-sm mb-6 max-w-xs">
              Ajudando famílias a encontrar o lar ideal há mais de 12 anos. Corretores especialistas,
              zero burocracia e assessoria completa.
            </p>

            {/* Contact Info */}
            <div className="space-y-3 text-sm">
              <a href="tel:+5511999999999" className="flex items-center gap-2 hover:text-white transition-colors">
                <Phone className="h-4 w-4" aria-hidden="true" />
                <span>(11) 99999-9999</span>
              </a>
              <a href="mailto:contato@primeimoveis.com.br" className="flex items-center gap-2 hover:text-white transition-colors">
                <Mail className="h-4 w-4" aria-hidden="true" />
                <span>contato@primeimoveis.com.br</span>
              </a>
              <address className="flex items-start gap-2 not-italic hover:text-white transition-colors">
                <MapPin className="h-4 w-4 mt-0.5 flex-shrink-0" aria-hidden="true" />
                <span>Av. Paulista, 1000 - Bela Vista<br />São Paulo - SP, 01310-100</span>
              </address>
            </div>
          </div>

          {/* Empresa */}
          <nav aria-label="Empresa">
            <h3 className="text-white font-semibold mb-4">Empresa</h3>
            <ul className="space-y-2" role="list">
              {footerLinks.empresa.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="text-sm hover:text-white transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Serviços */}
          <nav aria-label="Serviços">
            <h3 className="text-white font-semibold mb-4">Serviços</h3>
            <ul className="space-y-2" role="list">
              {footerLinks.servicos.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="text-sm hover:text-white transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Suporte */}
          <nav aria-label="Suporte">
            <h3 className="text-white font-semibold mb-4">Suporte</h3>
            <ul className="space-y-2" role="list">
              {footerLinks.suporte.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="text-sm hover:text-white transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Legal */}
          <nav aria-label="Legal">
            <h3 className="text-white font-semibold mb-4">Legal</h3>
            <ul className="space-y-2" role="list">
              {footerLinks.legal.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="text-sm hover:text-white transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        {/* Divider */}
        <div className="border-t border-neutral-800 mb-8" />

        {/* Bottom Row */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6">
          {/* Copyright */}
          <p className="text-sm text-neutral-500">
            © {currentYear} Prime Imóveis. Todos os direitos reservados.
          </p>

          {/* Certifications */}
          <div className="flex flex-wrap items-center justify-center md:justify-start gap-6">
            {certifications.map((cert, i) => (
              <div key={i} className="flex items-center gap-2 text-sm text-neutral-500">
                <cert.icon className="h-4 w-4" aria-hidden="true" />
                <span>{cert.label}</span>
              </div>
            ))}
          </div>

          {/* Social */}
          <div className="flex items-center justify-center md:justify-end gap-4">
            {socialLinks.map((social) => (
              <a
                key={social.label}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={social.label}
                className="h-10 w-10 rounded-full bg-neutral-800 flex items-center justify-center text-neutral-400 hover:bg-neutral-700 hover:text-white transition-colors"
              >
                <social.icon className="h-5 w-5" aria-hidden="true" />
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}