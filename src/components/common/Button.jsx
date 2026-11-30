import { Link } from 'react-router-dom'

export default function Button({
  children,
  to,
  href,
  variant = 'primary',
  size = 'md',
  icon: Icon,
  iconPosition = 'right',
  className = '',
  onClick,
  type = 'button',
  ...props
}) {
  const baseStyles =
    'inline-flex items-center justify-center font-sans uppercase font-medium tracking-royal transition-all duration-300 disabled:opacity-50 disabled:pointer-events-none select-none'

  const sizeStyles = {
    sm: 'text-xs px-5 py-2.5 tracking-widest',
    md: 'text-xs md:text-sm px-7 py-3.5 tracking-royal',
    lg: 'text-sm md:text-base px-9 py-4 tracking-royal',
  }

  const variantStyles = {
    primary:
      'bg-burgundy-800 text-gold-200 border border-gold-500/30 hover:bg-burgundy-900 hover:border-gold-500 hover:text-gold-100 shadow-sm active:translate-y-px',
    gold:
      'bg-gold-500 text-charcoal-900 font-semibold border border-gold-400 hover:bg-gold-400 hover:text-charcoal-950 shadow-sm active:translate-y-px',
    outline:
      'bg-transparent text-gold-500 border border-gold-500/60 hover:bg-gold-500/10 hover:border-gold-500 hover:text-gold-300',
    ghost:
      'bg-transparent text-charcoal-800 hover:text-burgundy-800 underline-offset-8 hover:underline decoration-gold-500/60 p-0',
  }

  const combinedStyles = `${baseStyles} ${sizeStyles[size] || sizeStyles.md} ${
    variantStyles[variant] || variantStyles.primary
  } ${className}`

  const content = (
    <>
      {Icon && iconPosition === 'left' && <Icon className="w-4 h-4 mr-2.5 transition-transform group-hover:-translate-x-0.5" />}
      <span>{children}</span>
      {Icon && iconPosition === 'right' && <Icon className="w-4 h-4 ml-2.5 transition-transform group-hover:translate-x-0.5" />}
    </>
  )

  if (to) {
    return (
      <Link to={to} className={`group ${combinedStyles}`} {...props}>
        {content}
      </Link>
    )
  }

  if (href) {
    return (
      <a href={href} className={`group ${combinedStyles}`} {...props}>
        {content}
      </a>
    )
  }

  return (
    <button type={type} onClick={onClick} className={`group ${combinedStyles}`} {...props}>
      {content}
    </button>
  )
}
