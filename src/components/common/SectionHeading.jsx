export default function SectionHeading({
  eyebrow,
  title,
  subtitle,
  align = 'center',
  light = false,
  className = '',
}) {
  const alignmentClass = {
    center: 'text-center mx-auto items-center',
    left: 'text-left items-start',
    right: 'text-right items-end ml-auto',
  }[align] || 'text-center mx-auto items-center'

  return (
    <div className={`flex flex-col max-w-3xl mb-12 lg:mb-16 ${alignmentClass} ${className}`}>
      {eyebrow && (
        <span className="font-royal text-xs uppercase tracking-royal text-gold-600 mb-3 block font-semibold">
          {eyebrow}
        </span>
      )}
      <h2
        className={`font-serif text-3xl sm:text-4xl lg:text-5xl font-normal tracking-wide leading-tight ${
          light ? 'text-ivory-50' : 'text-burgundy-900'
        }`}
      >
        {title}
      </h2>
      <div className={`h-px w-24 bg-gradient-to-r from-transparent via-gold-500 to-transparent my-4`} />
      {subtitle && (
        <p
          className={`font-sans text-sm sm:text-base leading-relaxed font-light ${
            light ? 'text-ivory-200/80' : 'text-charcoal-700'
          }`}
        >
          {subtitle}
        </p>
      )}
    </div>
  )
}
