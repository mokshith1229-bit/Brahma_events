export default function GoldDivider({ className = '', withMotif = true, motifText = '♦' }) {
  return (
    <div className={`relative flex items-center justify-center my-8 ${className}`}>
      <div className="h-px w-full bg-gradient-to-r from-transparent via-gold-500/40 to-transparent" />
      {withMotif && (
        <span className="absolute px-3 bg-inherit text-gold-500 font-serif text-xs tracking-widest select-none">
          {motifText}
        </span>
      )}
    </div>
  )
}
