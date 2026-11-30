import { useState, useEffect, useCallback } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  X,
  ChevronLeft,
  ChevronRight,
  MapPin,
  Sparkles,
  MessageCircle,
  Eye,
  Info,
  Layers,
} from 'lucide-react'
import Container from '../common/Container'
import { SALON_EXHIBITS, SALON_WALL_MASTER } from '../../data/legacyArchive'

export default function LegacyWall() {
  const [selectedExhibit, setSelectedExhibit] = useState(null)
  const [hoveredExhibit, setHoveredExhibit] = useState(null)
  const [tooltipPos, setTooltipPos] = useState({ x: 0, y: 0 })
  const [textureTheme, setTextureTheme] = useState('velvet') // 'velvet' | 'parchment'

  // Keyboard navigation for modal
  const handleKeyDown = useCallback(
    (e) => {
      if (!selectedExhibit) return
      if (e.key === 'Escape') {
        setSelectedExhibit(null)
      } else if (e.key === 'ArrowRight') {
        const currentIndex = SALON_EXHIBITS.findIndex(
          (item) => item.id === selectedExhibit.id
        )
        const nextIndex = (currentIndex + 1) % SALON_EXHIBITS.length
        setSelectedExhibit(SALON_EXHIBITS[nextIndex])
      } else if (e.key === 'ArrowLeft') {
        const currentIndex = SALON_EXHIBITS.findIndex(
          (item) => item.id === selectedExhibit.id
        )
        const prevIndex =
          (currentIndex - 1 + SALON_EXHIBITS.length) % SALON_EXHIBITS.length
        setSelectedExhibit(SALON_EXHIBITS[prevIndex])
      }
    },
    [selectedExhibit]
  )

  useEffect(() => {
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [handleKeyDown])

  // Lock body scroll when modal is active
  useEffect(() => {
    if (selectedExhibit) {
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = 'unset'
    }
    return () => {
      document.body.style.overflow = 'unset'
    }
  }, [selectedExhibit])

  const navigateExhibit = (direction) => {
    if (!selectedExhibit) return
    const currentIndex = SALON_EXHIBITS.findIndex(
      (item) => item.id === selectedExhibit.id
    )
    if (direction === 'next') {
      const nextIndex = (currentIndex + 1) % SALON_EXHIBITS.length
      setSelectedExhibit(SALON_EXHIBITS[nextIndex])
    } else {
      const prevIndex =
        (currentIndex - 1 + SALON_EXHIBITS.length) % SALON_EXHIBITS.length
      setSelectedExhibit(SALON_EXHIBITS[prevIndex])
    }
  }

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect()
    setTooltipPos({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    })
  }

  const isVelvet = textureTheme === 'velvet'

  return (
    <section
      id="legacy"
      style={{
        backgroundImage: isVelvet
          ? `radial-gradient(circle at 50% 18%, rgba(197, 163, 107, 0.22) 0%, rgba(28, 6, 14, 0.75) 50%, rgba(12, 1, 5, 0.98) 100%), url('/images/legacy/royal_velvet_damask_texture.jpg')`
          : `radial-gradient(circle at 50% 20%, rgba(255, 255, 255, 0.45) 0%, rgba(224, 212, 194, 0.75) 55%, rgba(175, 150, 125, 0.98) 100%), url('/images/legacy/antique_parchment_texture.jpg')`,
        backgroundRepeat: 'repeat',
        backgroundSize: isVelvet ? '320px 320px' : '256px 256px',
      }}
      className={`relative py-20 sm:py-28 overflow-hidden border-t transition-colors duration-500 ${
        isVelvet
          ? 'bg-[#18030B] text-ivory-100 border-[#C5A36B]/25'
          : 'bg-[#EFE7D8] text-charcoal-900 border-[#8C6F3D]/30'
      }`}
    >
      {/* Museum Ceiling Ambient Light */}
      <div className="absolute top-0 inset-x-0 h-48 bg-gradient-to-b from-[#C5A36B]/15 via-transparent to-transparent pointer-events-none" />
      <div className="absolute -top-32 left-1/2 -translate-x-1/2 w-[900px] h-[350px] bg-[#E8D19F]/12 blur-[130px] rounded-full pointer-events-none" />
      <div className="absolute -bottom-32 left-1/2 -translate-x-1/2 w-[900px] h-[350px] bg-black/70 blur-[140px] pointer-events-none" />

      <Container size="wide" className="relative z-10">
        {/* Curatorial Header */}
        <div className="text-center max-w-4xl mx-auto mb-10 sm:mb-14">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className={`inline-flex items-center gap-3 px-5 py-2 rounded-full border backdrop-blur-md mb-6 shadow-md ${
              isVelvet
                ? 'border-gold-500/40 bg-[#35101D]/70 text-gold-300'
                : 'border-burgundy-800/30 bg-ivory-100/80 text-burgundy-900'
            }`}
          >
            <Sparkles className="w-3.5 h-3.5 text-gold-500" />
            <span className="text-xs uppercase tracking-royal font-sans font-semibold">
              The Brahma Heritage Archive • Est. 2003
            </span>
            <Sparkles className="w-3.5 h-3.5 text-gold-500" />
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className={`font-serif text-3xl sm:text-5xl lg:text-6xl tracking-tight leading-[1.15] ${
              isVelvet ? 'text-gold-200' : 'text-burgundy-950'
            }`}
          >
            A Legacy Beyond Celebrations
          </motion.h2>

          {/* Decorative Gold Filigree Divider */}
          <div className="flex items-center justify-center gap-4 my-5 sm:my-6">
            <span className="w-12 sm:w-20 h-px bg-gradient-to-r from-transparent to-gold-400/60" />
            <span className="w-2.5 h-2.5 rotate-45 bg-gold-400 border border-gold-200 shadow-[0_0_8px_rgba(197,163,107,0.7)]" />
            <span className="w-12 sm:w-20 h-px bg-gradient-to-l from-transparent to-gold-400/60" />
          </div>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className={`font-sans text-sm sm:text-base lg:text-lg max-w-2xl mx-auto leading-relaxed ${
              isVelvet ? 'text-ivory-200/90' : 'text-charcoal-800/85'
            }`}
          >
            Two decades of master craftsmanship, royal Vedic mandaps, and monumental celebrations across
            Odisha. Click any framed photograph to unveil its complete archival record.
          </motion.p>

          {/* Texture Theme Selector (Tactile Options) */}
          <div className="flex items-center justify-center gap-2 mt-6">
            <div
              className={`inline-flex items-center p-1 rounded-full border shadow-inner ${
                isVelvet
                  ? 'bg-burgundy-950/80 border-gold-500/30'
                  : 'bg-ivory-200/90 border-burgundy-800/25'
              }`}
            >
              <button
                type="button"
                onClick={() => setTextureTheme('velvet')}
                className={`flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-sans font-medium transition-all ${
                  isVelvet
                    ? 'bg-gradient-to-r from-[#A37B3C] via-[#C5A36B] to-[#8C6F3D] text-[#241A19] shadow'
                    : 'text-charcoal-700 hover:text-burgundy-900'
                }`}
              >
                <Layers className="w-3.5 h-3.5" />
                <span>Royal Velvet Damask Texture</span>
              </button>

              <button
                type="button"
                onClick={() => setTextureTheme('parchment')}
                className={`flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-sans font-medium transition-all ${
                  !isVelvet
                    ? 'bg-gradient-to-r from-[#8C6F3D] via-[#DFBA7F] to-[#8C6F3D] text-[#241A19] shadow'
                    : 'text-gold-300/80 hover:text-gold-200'
                }`}
              >
                <Layers className="w-3.5 h-3.5" />
                <span>Antique Parchment Texture</span>
              </button>
            </div>
          </div>
        </div>

        {/* THE ROYAL SALON EXHIBITION WALL */}
        <div className="relative max-w-5xl mx-auto">
          {/* Main Exhibition Wall Container with Realistic Shadow */}
          <div className="relative rounded-xs overflow-hidden shadow-[0_30px_90px_rgba(0,0,0,0.95)] border border-[#C5A36B]/40 bg-[#20050E]">
            
            {/* Interactive Wall Canvas (Exact 1:1 Aspect Ratio from Reference) */}
            <div
              onMouseMove={handleMouseMove}
              className="relative w-full aspect-square overflow-hidden bg-[#240510] select-none"
            >
              {/* Photorealistic Master Salon Wall Base (Carved Gold Frames, Damask Wall, Sofa & Rug) */}
              <img
                src={SALON_WALL_MASTER}
                alt="The Brahma Royal Heritage Salon Wall"
                className="w-full h-full object-cover object-center pointer-events-none"
                loading="eager"
              />

              {/* EXACT PHOTO APERTURES: Each photo is fitted mathematically inside its frame */}
              {SALON_EXHIBITS.map((exhibit) => {
                const isOval = exhibit.shape === 'oval'

                return (
                  <div
                    key={`photo-${exhibit.id}`}
                    style={{
                      position: 'absolute',
                      left: exhibit.aperture.left,
                      top: exhibit.aperture.top,
                      width: exhibit.aperture.width,
                      height: exhibit.aperture.height,
                    }}
                    className={`pointer-events-none z-10 overflow-hidden ${
                      isOval ? 'rounded-[50%]' : 'rounded-[1px]'
                    } shadow-[inset_0_2px_4px_rgba(0,0,0,0.7)]`}
                  >
                    {/* The Exact Photo for this Frame */}
                    <img
                      src={exhibit.image}
                      alt={exhibit.title}
                      className="w-full h-full object-cover filter sepia-[0.35] contrast-[1.12] brightness-[0.96] transition-transform duration-500"
                      loading="lazy"
                    />
                  </div>
                )
              })}

              {/* Mapped Interactive Click / Hover Hotspots Over All 31 Frames */}
              {SALON_EXHIBITS.map((exhibit) => {
                const isHovered = hoveredExhibit?.id === exhibit.id
                const isSelected = selectedExhibit?.id === exhibit.id
                const isOval = exhibit.shape === 'oval'

                return (
                  <button
                    key={exhibit.id}
                    type="button"
                    onClick={() => setSelectedExhibit(exhibit)}
                    onMouseEnter={() => setHoveredExhibit(exhibit)}
                    onMouseLeave={() => setHoveredExhibit(null)}
                    aria-label={`View Exhibit #${exhibit.id}: ${exhibit.title}`}
                    style={{
                      position: 'absolute',
                      left: exhibit.position.left,
                      top: exhibit.position.top,
                      width: exhibit.position.width,
                      height: exhibit.position.height,
                    }}
                    className={`z-20 cursor-pointer focus:outline-none transition-all duration-300 ${
                      isOval ? 'rounded-[50%]' : 'rounded-[2px]'
                    } ${
                      isHovered || isSelected
                        ? 'ring-2 sm:ring-[3px] ring-[#FFE299] shadow-[0_0_20px_rgba(255,226,153,0.9),inset_0_0_12px_rgba(255,226,153,0.4)] backdrop-brightness-110 scale-[1.03]'
                        : 'hover:ring-2 hover:ring-gold-300/80 hover:shadow-[0_0_14px_rgba(197,163,107,0.7)]'
                    }`}
                  >
                    {/* Hover Pulse Glow */}
                    {isHovered && (
                      <span className="absolute inset-0 flex items-center justify-center pointer-events-none">
                        <span className="w-2.5 h-2.5 rounded-full bg-gold-100 border border-white shadow-[0_0_8px_white] animate-ping" />
                      </span>
                    )}
                  </button>
                )
              })}

              {/* Interactive Tooltip Following Cursor (Desktop) */}
              {hoveredExhibit && (
                <div
                  style={{
                    left: `${Math.min(Math.max(tooltipPos.x, 130), 860)}px`,
                    top: `${Math.max(tooltipPos.y - 48, 14)}px`,
                  }}
                  className="hidden md:flex absolute pointer-events-none z-30 -translate-x-1/2 -translate-y-full flex-col items-center animate-fadeIn"
                >
                  <div className="bg-[#17040B]/95 text-gold-200 border border-gold-400/90 px-4 py-2 rounded-xs shadow-[0_10px_30px_rgba(0,0,0,0.95)] backdrop-blur-md text-center whitespace-nowrap">
                    <p className="text-[10px] uppercase tracking-widest text-gold-400 font-serif font-bold">
                      EXHIBIT #{String(hoveredExhibit.id).padStart(2, '0')} • {hoveredExhibit.year}
                    </p>
                    <p className="text-xs font-serif font-medium text-ivory-100">
                      {hoveredExhibit.title}
                    </p>
                    <p className="text-[9px] font-sans tracking-wide text-ivory-300/80 mt-0.5 flex items-center justify-center gap-1">
                      <Eye className="w-2.5 h-2.5 text-gold-400" />
                      <span>Click to open archival record</span>
                    </p>
                  </div>
                  <div className="w-2.5 h-2.5 rotate-45 bg-[#17040B] border-r border-b border-gold-400/90 -mt-1.5" />
                </div>
              )}
            </div>

            {/* Brass Wall Identification Bar at Bottom */}
            <div className="py-3 px-5 sm:px-8 bg-gradient-to-r from-[#1E050D] via-[#2F0A18] to-[#1E050D] border-t border-[#C5A36B]/40 flex flex-wrap items-center justify-between gap-3 text-xs">
              <div className="flex items-center gap-2.5 text-gold-300 font-sans tracking-wider text-xs">
                <Info className="w-3.5 h-3.5 text-gold-400 flex-shrink-0" />
                <span className="font-medium">
                  31 Curated Royal Masterworks (2003–2023)
                </span>
              </div>
              <div className="flex items-center gap-4 text-ivory-300/80 font-sans text-[11px] sm:text-xs">
                <span className="hidden sm:inline">Rayagada Atelier, Odisha</span>
                <span className="text-gold-400 font-serif font-semibold">
                  Click any frame to inspect ✦
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Archival Exhibit Filmstrip Below Wall */}
        <div className="mt-14 max-w-5xl mx-auto">
          <div className="flex items-center justify-between mb-4 px-2">
            <div>
              <h3
                className={`font-serif text-lg tracking-wide ${
                  isVelvet ? 'text-gold-300' : 'text-burgundy-950 font-semibold'
                }`}
              >
                Archival Exhibit Gallery
              </h3>
              <p
                className={`text-xs font-sans ${
                  isVelvet ? 'text-ivory-300/70' : 'text-charcoal-700/80'
                }`}
              >
                Browse through all 31 curated historical celebrations
              </p>
            </div>
            <span
              className={`text-xs font-sans hidden sm:inline ${
                isVelvet ? 'text-gold-400' : 'text-burgundy-800 font-medium'
              }`}
            >
              31 Records Preserved
            </span>
          </div>

          <div className="flex items-center gap-3 overflow-x-auto pb-4 pt-1 px-2 no-scrollbar scroll-smooth">
            {SALON_EXHIBITS.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setSelectedExhibit(item)}
                className="group flex-shrink-0 relative w-24 sm:w-28 text-left cursor-pointer focus:outline-none"
              >
                <div className="relative aspect-[4/5] rounded-xs overflow-hidden border border-gold-500/40 group-hover:border-gold-300 transition-all duration-300 group-hover:scale-105 shadow-md bg-charcoal-950">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-full h-full object-cover filter sepia-[0.3] group-hover:sepia-0 group-hover:scale-110 transition-all duration-500"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent" />
                  <span className="absolute bottom-1.5 left-1.5 right-1.5 text-[9px] font-serif text-gold-200 truncate">
                    #{item.id} • {item.year}
                  </span>
                </div>
              </button>
            ))}
          </div>
        </div>
      </Container>

      {/* FULL-SCREEN ROYAL ARCHIVAL DOSSIER MODAL */}
      <AnimatePresence>
        {selectedExhibit && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 lg:p-10 select-none">
            {/* Dark Blur Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedExhibit(null)}
              className="absolute inset-0 bg-black/88 backdrop-blur-md"
            />

            {/* Dossier Card Container */}
            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.94, y: 20 }}
              transition={{ duration: 0.35, ease: 'easeOut' }}
              className="relative w-full max-w-4xl max-h-[92vh] overflow-y-auto bg-gradient-to-br from-[#240813] via-[#1A050D] to-[#120207] border-2 border-gold-400/60 shadow-[0_30px_90px_rgba(0,0,0,0.98)] rounded-xs z-10 flex flex-col no-scrollbar"
            >
              {/* Modal Top Header Bar */}
              <div className="sticky top-0 z-20 flex items-center justify-between px-5 sm:px-8 py-3.5 bg-[#17030A]/95 border-b border-gold-500/30 backdrop-blur-md">
                <div className="flex items-center gap-3">
                  <span className="w-2 h-2 rotate-45 bg-gold-400" />
                  <span className="text-[11px] sm:text-xs uppercase tracking-royal text-gold-300 font-sans font-medium">
                    Brahma Royal Archive • {selectedExhibit.chapter}
                  </span>
                </div>

                <div className="flex items-center gap-2">
                  {/* Prev / Next Exhibit Buttons */}
                  <div className="flex items-center mr-2 border border-gold-500/30 rounded-xs overflow-hidden">
                    <button
                      type="button"
                      onClick={() => navigateExhibit('prev')}
                      title="Previous exhibit (Left arrow)"
                      className="p-1.5 hover:bg-gold-500/20 text-gold-300 transition-colors"
                    >
                      <ChevronLeft className="w-4 h-4" />
                    </button>
                    <span className="px-2 text-[10px] font-serif text-gold-300/80 border-x border-gold-500/30">
                      {selectedExhibit.id} / {SALON_EXHIBITS.length}
                    </span>
                    <button
                      type="button"
                      onClick={() => navigateExhibit('next')}
                      title="Next exhibit (Right arrow)"
                      className="p-1.5 hover:bg-gold-500/20 text-gold-300 transition-colors"
                    >
                      <ChevronRight className="w-4 h-4" />
                    </button>
                  </div>

                  {/* Close Modal Button */}
                  <button
                    type="button"
                    onClick={() => setSelectedExhibit(null)}
                    className="p-1.5 rounded-full hover:bg-gold-500/20 text-gold-300 hover:text-white transition-colors"
                    aria-label="Close dossier"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>
              </div>

              {/* Dossier Body: Split Grid Layout */}
              <div className="p-6 sm:p-8 lg:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                {/* Left Column: Framed Archival Photograph */}
                <div className="lg:col-span-6 flex flex-col items-center">
                  <div className="relative p-3 sm:p-4 rounded-xs bg-gradient-to-br from-[#D8BD8A] via-[#B89458] to-[#6E4F22] border-2 sm:border-4 border-[#E2C58F] shadow-[0_20px_50px_rgba(0,0,0,0.9),inset_0_1px_3px_rgba(255,255,255,0.7),inset_0_-2px_4px_rgba(0,0,0,0.6)] w-full">
                    {/* Inner Ivory Passe-Partout Mat */}
                    <div className="p-2 sm:p-3 bg-[#F6F0E6] border border-[#8C6F3D]/50 shadow-inner">
                      <div className="relative aspect-square sm:aspect-[4/3] overflow-hidden bg-charcoal-950">
                        {/* High-Resolution Crystal-Clear Photograph */}
                        <img
                          src={selectedExhibit.image}
                          alt={selectedExhibit.title}
                          className="w-full h-full object-cover filter contrast-[1.06] brightness-[0.98]"
                        />
                      </div>
                    </div>
                  </div>

                  {/* Brass Engraved Identification Plaque */}
                  <div className="mt-4 w-full text-center">
                    <div className="inline-block px-5 py-1.5 bg-gradient-to-r from-[#8C6F3D] via-[#DFBA7F] to-[#8C6F3D] text-[#1F1206] font-serif font-bold text-xs uppercase tracking-widest rounded-xs shadow-[0_3px_10px_rgba(0,0,0,0.5)] border border-[#FFE7B3]">
                      EXHIBIT #{String(selectedExhibit.id).padStart(3, '0')} • YEAR {selectedExhibit.year}
                    </div>
                  </div>
                </div>

                {/* Right Column: Curatorial Dossier & Backstory */}
                <div className="lg:col-span-6 flex flex-col space-y-5 text-left">
                  <div>
                    <span className="inline-block px-3 py-1 text-[10px] uppercase tracking-royal text-gold-300 bg-burgundy-900/60 border border-gold-500/30 rounded-xs mb-3">
                      {selectedExhibit.category}
                    </span>
                    <h3 className="font-serif text-2xl sm:text-3xl text-gold-200 leading-tight">
                      {selectedExhibit.title}
                    </h3>
                    <div className="flex items-center gap-2 text-ivory-300/70 text-xs sm:text-sm font-sans mt-2">
                      <MapPin className="w-3.5 h-3.5 text-gold-400 flex-shrink-0" />
                      <span>{selectedExhibit.provenance}</span>
                    </div>
                  </div>

                  {/* Story Description */}
                  <p className="text-ivory-200/90 font-sans text-sm sm:text-base leading-relaxed">
                    {selectedExhibit.description}
                  </p>

                  {/* Archival Field Note */}
                  <div className="p-4 bg-[#2D0F1B]/70 border-l-2 border-gold-400 rounded-r-xs shadow-inner">
                    <p className="text-[10px] uppercase tracking-wider text-gold-400 font-serif font-bold mb-1">
                      Curator’s Field Observation:
                    </p>
                    <p className="font-serif italic text-xs sm:text-sm text-ivory-100/90">
                      “{selectedExhibit.fieldNote}”
                    </p>
                  </div>

                  {/* Provenance Metadata Table */}
                  <div className="grid grid-cols-2 gap-3 pt-2 text-xs border-t border-gold-500/20">
                    <div>
                      <p className="text-[10px] uppercase text-ivory-300/50 font-sans tracking-wide">
                        Master Artisans
                      </p>
                      <p className="text-ivory-100 font-serif font-medium mt-0.5">
                        {selectedExhibit.artisans}
                      </p>
                    </div>
                    <div>
                      <p className="text-[10px] uppercase text-ivory-300/50 font-sans tracking-wide">
                        Archival Venue
                      </p>
                      <p className="text-ivory-100 font-serif font-medium mt-0.5">
                        {selectedExhibit.venue}
                      </p>
                    </div>
                  </div>

                  {/* Direct Consultation CTA via WhatsApp */}
                  <div className="pt-3">
                    <a
                      href={`https://wa.me/919437000000?text=${encodeURIComponent(
                        `Hello Brahma Events, I am exploring your Heritage Salon Archive and was captivated by Exhibit #${selectedExhibit.id}: "${selectedExhibit.title}" (${selectedExhibit.year}). I would like to consult with your design atelier about creating a celebration inspired by this craftsmanship.`
                      )}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-2.5 w-full py-3 px-6 bg-gradient-to-r from-[#A37B3C] via-[#C5A36B] to-[#8C6F3D] hover:from-[#B89458] hover:via-[#DFBA7F] hover:to-[#A37B3C] text-[#241A19] font-sans font-semibold text-xs uppercase tracking-royal rounded-xs shadow-[0_6px_20px_rgba(0,0,0,0.6)] transition-all duration-300"
                    >
                      <MessageCircle className="w-4 h-4 fill-current" />
                      <span>Consult Atelier About This Style</span>
                    </a>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  )
}
