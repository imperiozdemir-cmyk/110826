import React from 'react';

interface PageHeroProps {
  eyebrow?: string;
  title: React.ReactNode;
  description?: React.ReactNode;
  children?: React.ReactNode;
  centered?: boolean;
}

export const PageHero: React.FC<PageHeroProps> = ({ eyebrow, title, description, children, centered = false }) => {
  return (
    <section className="page-hero">
      <div className={`page-wrap ${centered ? 'text-center' : ''}`}>
        <div className={centered ? 'mx-auto max-w-4xl' : 'max-w-4xl'}>
          {eyebrow && <div className={`page-kicker ${centered ? 'justify-center' : ''}`}>{eyebrow}</div>}
          <h1 className="page-title">{title}</h1>
          {description && <div className={`page-lead ${centered ? 'mx-auto' : ''}`}>{description}</div>}
          {children && <div className="mt-8">{children}</div>}
        </div>
      </div>
    </section>
  );
};
