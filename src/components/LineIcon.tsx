import type { ServiceIconName } from '../data/business'

const iconPaths: Record<ServiceIconName, string> = {
  brow: 'M4 15c4-5 12-5 16 0M6 18h12',
  wax: 'M12 3c-2.8 4-6 7.3-6 11a6 6 0 0 0 12 0c0-3.7-3.2-7-6-11Z M9 15c.3 1.5 1.2 2.2 2.5 2.5',
  hand: 'M7 12V7a1.4 1.4 0 0 1 2.8 0v4-6a1.4 1.4 0 0 1 2.8 0v6-5a1.4 1.4 0 0 1 2.8 0v5-3a1.4 1.4 0 0 1 2.8 0v7c0 4-2.7 6-6.5 6h-1c-2 0-3.5-1.1-4.4-2.9L4 14a1.5 1.5 0 0 1 2.5-1.6L9 15',
  massage: 'M4 17c2.5-3 5.3-4.5 8-4.5s5.5 1.5 8 4.5M7 9.5c1.5-2 3.2-3 5-3s3.5 1 5 3M8 20h8',
  hair: 'M8 5a3 3 0 1 0 0 6 3 3 0 0 0 0-6ZM16 5a3 3 0 1 0 0 6 3 3 0 0 0 0-6ZM10.5 10.5l7 9M13.5 10.5l-7 9',
  color: 'M12 3a9 9 0 1 0 0 18h1.5a2 2 0 0 0 1.4-3.4 1.5 1.5 0 0 1 1.1-2.6H18a3 3 0 0 0 3-3 9 9 0 0 0-9-9ZM7.5 12h.01M9 7.5h.01M14.5 7.5h.01',
  makeup: 'M12 3 14.2 8.8 20 11l-5.8 2.2L12 19l-2.2-5.8L4 11l5.8-2.2L12 3ZM18 16v5M15.5 18.5h5',
  mens: 'M5 5h14M7 5l1 15h8l1-15M10 9h4M10 12h4',
}

export function LineIcon({ name, className = '' }: { name: ServiceIconName; className?: string }) {
  return <svg className={className} viewBox="0 0 24 24" aria-hidden="true"><path d={iconPaths[name]} /></svg>
}
