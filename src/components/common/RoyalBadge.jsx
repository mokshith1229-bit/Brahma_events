export default function RoyalBadge({ children, variant = 'gold', className = '' }) {
  const variants = {
    gold: 'border-gold-500/40 text-gold-700 bg-gold-100/60',
    burgundy: 'border-burgundy-700/30 text-burgundy-800 bg-burgundy-800/5',
    dark: 'border-gold-500/40 text-gold-300 bg-burgundy-950/80',
  }

  return (
    <span
      className={`inline-flex items-center px-3.5 py-1 text-[11px] font-royal uppercase tracking-royal border ${
        variants[variant] || variants.gold
      } ${className}`}
    >
      {children}
    </span>
  )
}
