import { ReactNode } from 'react';

interface SectionHeaderProps {
  eyebrow: string;
  title: string;
  subtitle: ReactNode;
}

export function SectionHeader({ eyebrow, title, subtitle }: SectionHeaderProps) {
  return (
    <div className="section-header">
      <div className="section-header__lead">
        <span className="section-header__eyebrow">{eyebrow}</span>
        <h2 className="section-header__title">{title}</h2>
      </div>
      <p className="section-header__subtitle">{subtitle}</p>
    </div>
  );
}
