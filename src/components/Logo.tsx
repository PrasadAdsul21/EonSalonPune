import transparentLogo from '../data/UNISEX_font_black_WoBg_web.png'
import whiteLogo from '../data/UNISEX_font_black_web.png'

export function Logo({ variant = 'transparent', className = '' }: { variant?: 'transparent' | 'white'; className?: string }) {
  return <img className={`salon-logo ${className}`} src={variant === 'white' ? whiteLogo : transparentLogo} alt="Eon Salon — Unisex & Beauty" />
}
