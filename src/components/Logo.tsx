'use client';

import { Home, Building2 } from 'lucide-react';
import { cn } from '@/lib/utils';

interface LogoProps {
  variant?: 'default' | 'horizontal' | 'icon-only';
  size?: 'sm' | 'md' | 'lg' | 'xl';
  className?: string;
}

const sizeClasses = {
  sm: 'h-6 w-6 text-xl',
  md: 'h-8 w-8 text-2xl',
  lg: 'h-10 w-10 text-3xl',
  xl: 'h-12 w-12 text-4xl',
};

const textSizeClasses = {
  sm: 'text-lg',
  md: 'text-xl',
  lg: 'text-2xl',
  xl: 'text-3xl',
};

export function Logo({ variant = 'default', size = 'md', className }: LogoProps) {
  const iconSize = sizeClasses[size];
  const textSize = textSizeClasses[size];

  const Icon = variant === 'icon-only' ? null : (
    <div className={cn('flex items-center justify-center rounded-xl bg-gradient-to-br from-blue-600 to-blue-800', iconSize)} aria-hidden="true">
      <Home className="h-full w-full text-white" />
    </div>
  );

  const iconOnly = (
    <div className={cn('flex items-center justify-center rounded-xl bg-gradient-to-br from-blue-600 to-blue-800', iconSize)} aria-hidden="true">
      <Building2 className="h-full w-full text-white" />
    </div>
  );

  if (variant === 'icon-only') {
    return <span className={cn('inline-flex', className)}>{iconOnly}</span>;
  }

  return (
    <span className={cn('inline-flex items-center gap-2 font-bold text-neutral-900', className)}>
      {Icon}
      <span className={cn('hidden sm:block', textSize)}>
        Marilândia Figueredo
      </span>
      <span className={cn('block sm:hidden', textSize)}>
        MF
      </span>
    </span>
  );
}

// Logo para uso no Header (com link)
import Link from 'next/link';

interface HeaderLogoProps {
  href?: string;
  className?: string;
}

export function HeaderLogo({ href = '/', className }: HeaderLogoProps) {
  return (
    <Link
      href={href}
      className={cn('flex items-center gap-2 text-xl font-bold text-neutral-900 hover:text-blue-600 transition-colors', className)}
      aria-label="Marilândia Figueredo - Página inicial"
    >
      <div className="h-8 w-8 rounded-xl bg-gradient-to-br from-blue-600 to-blue-800 flex items-center justify-center" aria-hidden="true">
        <Home className="h-5 w-5 text-white" />
      </div>
      <span>Marilândia Figueredo</span>
    </Link>
  );
}

// Logo para o Footer
export function FooterLogo({ className }: { className?: string }) {
  return (
    <Link
      href="/"
      className={cn('flex items-center gap-2 text-xl font-bold text-white hover:text-blue-400 transition-colors', className)}
      aria-label="Marilândia Figueredo - Página inicial"
    >
      <div className="h-8 w-8 rounded-xl bg-gradient-to-br from-blue-600 to-blue-800 flex items-center justify-center" aria-hidden="true">
        <Home className="h-5 w-5 text-white" />
      </div>
      <span>Marilândia Figueredo</span>
    </Link>
  );
}