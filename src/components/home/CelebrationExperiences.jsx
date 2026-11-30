import { useState, useEffect, useCallback } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ArrowRight, X, ChevronLeft, ChevronRight, MessageCircle } from 'lucide-react'
import Container from '../common/Container'
import BRAND_INFO from '../../config/brand'

// Real Brahma Events photographs from local assets
import imgWeddings from '../../assets/images/experiences/01-royal-weddings.jpeg'
import imgEngagements from '../../assets/images/experiences/02-engagements.jpeg'
import imgSangeet from '../../assets/images/experiences/03-sangeet-evenings.jpeg'
import imgReceptionNight from '../../assets/images/legacy/exhibit-01-royal-stage.jpg'
import imgReceptionHall from '../../assets/images/experiences/04-grand-receptions.jpeg'
import imgBirthdays from '../../assets/images/experiences/05-birthdays.jpeg'
import imgAnniversaries from '../../assets/images/experiences/06-anniversaries.jpeg'
import imgBabyShowers from '../../assets/images/experiences/07-baby-showers.jpeg'
import imgTraditional from '../../assets/images/experiences/08-traditional-religious.jpeg'
import imgMarigoldSanctum from '../../assets/images/legacy/exhibit-02-marigold-sanctum.jpg'
import imgGoldenThrone from '../../assets/images/legacy/exhibit-04-golden-throne.jpg'
import imgPichwaiMandap from '../../assets/images/legacy/exhibit-05-pichwai-mandap.jpg'

const EXPERIENCES_DATA = [
  {
    id: 'royal-weddings',
    number: '01',
    category: 'Signature Celebration',
    title: 'Royal Weddings',
    shortDesc:
      'Architectural floral mandaps, crystal-lit bridal avenues, and sacred Vedic sanctuaries tailored for multi-generational family grandeur.',
    editorialNote:
      'For over twenty years, our wedding ateliers have transformed courtyards and heritage grounds into living palaces. From intricate arched floral canopies and suspended crystal chandeliers to serene Varmala platforms, every structural line honors sacred ritual while enveloping guests in quiet splendour.',
    image: imgWeddings,
    secondaryImage: imgReceptionNight,
    objectPosition: 'object-center',
    details: [
      'Bespoke floral & carved timber mandap architecture',
      'Suspended crystal chandeliers & warm fairy-light ceilings',
      'Custom geometric & velvet ceremonial walkways',
      'Seamless guest flow from Baraat arrival to pheras',
    ],
  },
  {
    id: 'engagement-celebrations',
    number: '02',
    category: 'Chapter One',
    title: 'Engagement Celebrations',
    shortDesc:
      'Romantic twilight backdrops woven with marigolds, brass lanterns, and warm ambient light to herald a couple’s lifelong promise.',
    editorialNote:
      'An engagement marks the poetic opening of two families uniting. We craft intimate focal sanctuaries framed by cascading fresh blooms, circular floral medallions, and twilight fairy lighting that invite effortless conversation and luminous portraiture.',
    image: imgEngagements,
    secondaryImage: imgGoldenThrone,
    objectPosition: 'object-center',
    details: [
      'Circular marigold & seasonal botanical backdrops',
      'Warm Edison & vintage lantern canopies',
      'Regal couple seating with heirloom brass accents',
      'Refined ring-exchange dais & lounge vignettes',
    ],
  },
  {
    id: 'sangeet-musical-evenings',
    number: '03',
    category: 'Night Of Rhythm',
    title: 'Sangeet & Musical Evenings',
    shortDesc:
      'Suspended botanical foliage, sculpted light columns, and dramatic monochrome dancefloors built for unforgettable family performances.',
    editorialNote:
      'When evening falls, the celebration shifts into kinetic energy. Overhead canopies of cascading greenery and white blossoms meet rhythmic vertical light installations and expansive chevron performance floors—creating an intimate concert atmosphere where music and movement take centre stage.',
    image: imgSangeet,
    secondaryImage: imgReceptionHall,
    objectPosition: 'object-center',
    details: [
      'Overhead hanging botanical & floral ceiling installations',
      'Synchronized warm vertical light-rod backdrops',
      'Custom patterned dancefloors & elevated stage framing',
      'Private lounge corners framed with fresh white roses',
    ],
  },
  {
    id: 'grand-receptions',
    number: '04',
    category: 'Imperial Hospitality',
    title: 'Grand Receptions',
    shortDesc:
      'Towering floral arches, sparkling evening chandeliers, and refined royal lounges crafted to welcome hundreds of honoured guests.',
    editorialNote:
      'Designed as the culminating evening of a wedding week, our grand receptions balance monumental scale with heartfelt warmth. Layered golden arches draped in dense white and pastel florals crown a refined sofa dais, bathed in gentle chandelier glow under the open night sky.',
    image: imgReceptionNight,
    secondaryImage: imgReceptionHall,
    objectPosition: 'object-center',
    details: [
      'Monumental triple-arched floral reception stages',
      'Open-air string light canopies & crystal chandeliers',
      'Curated hospitality zones & formal banquet styling',
      'Flawless sightlines for family blessings & photography',
    ],
  },
  {
    id: 'birthday-celebrations',
    number: '05',
    category: 'Milestones Of Joy',
    title: 'Birthday Celebrations',
    shortDesc:
      'Vibrant chromatic artistry, playful geometric backdrops, and sunlit floral pools that turn milestone birthdays into storybook gatherings.',
    editorialNote:
      'Whether celebrating a child’s first year or a patriarch’s diamond jubilee, birthdays call for expressive colour and imaginative geometry. We layer lotus-patterned panels, festive bunting, and lush floral troughs to create joyful settings filled with warmth and wonder.',
    image: imgBirthdays,
    secondaryImage: imgBabyShowers,
    objectPosition: 'object-center',
    details: [
      'Custom-illustrated pastel & festive geometric panels',
      'Lush surrounding botanical troughs & marigold garlands',
      'Dedicated family photo-portrait installations',
      'Coordinated dining & celebratory cake-cutting pavilions',
    ],
  },
  {
    id: 'anniversaries',
    number: '06',
    category: 'Enduring Grace',
    title: 'Anniversaries',
    shortDesc:
      'Sun-dappled garden pavilions veiled in cascades of jasmine and marigold—celebrating decades of companionship with timeless serenity.',
    editorialNote:
      'Honouring years of shared devotion deserves an environment of calm elegance. Beneath an airy canopy shimmering with suspended yellow and white floral bells, cushioned golden seating and sunlit greenery frame heartfelt toasts and cherished family reunions.',
    image: imgAnniversaries,
    secondaryImage: imgGoldenThrone,
    objectPosition: 'object-center',
    details: [
      'Canopies veiled with hanging jasmine & marigold bells',
      'Comfortable cushioned seating for multi-generation families',
      'Soft daytime floral styling in ivory & golden hues',
      'Intimate luncheon & high-tea arrangement curation',
    ],
  },
  {
    id: 'baby-showers',
    number: '07',
    category: 'Auspicious Beginnings',
    title: 'Baby Showers',
    shortDesc:
      'Soft ivory palettes, sage botanical textures, and serene white floral pools designed to bless new life in peaceful grace.',
    editorialNote:
      'For traditional Seemantham ceremonies and contemporary baby showers alike, we favour soothing pastel harmonies, delicate mandala motifs, and abundant white rose clusters accented by glowing brass lanterns—surrounding expectant mothers in gentle serenity.',
    image: imgBabyShowers,
    secondaryImage: imgAnniversaries,
    objectPosition: 'object-center',
    details: [
      'Ivory, sage & cream mandala scenic backdrops',
      'Abundant white floral rings & petal urns',
      'Comfortable ceremonial throne seating for blessings',
      'Gentle lantern lighting for daytime or twilight rituals',
    ],
  },
  {
    id: 'traditional-religious',
    number: '08',
    category: 'Sacred Heritage',
    title: 'Traditional & Religious Celebrations',
    shortDesc:
      'Devotional Ganesh Puja sanctums, deep temple marigolds, hanging brass bells, and sacred Pichwai artistry rooted in Odisha’s heritage.',
    editorialNote:
      'Reverence lies at the heart of Brahma Events. From iconic Ganesh Puja pandals and emerald-and-brass sanctums to hand-painted Pichwai backdrops and brass deepa stambhas, our craftsmen compose devotional spaces steeped in aroma, tradition, and quiet sanctity.',
    image: imgTraditional,
    secondaryImage: imgPichwaiMandap,
    extraImage: imgMarigoldSanctum,
    objectPosition: 'object-top',
    details: [
      'Rich emerald, vermilion & saffron marigold sanctums',
      'Authentic brass temple bells, diyas & kalash vessels',
      'Custom devotional Ganesh Puja & Vedic havan mandaps',
      'Fragrant fresh jasmine & tulsi artisanal garlands',
    ],
  },
]

const featuredWedding = EXPERIENCES_DATA[0]
const engagementItem = EXPERIENCES_DATA[1]
const sangeetItem = EXPERIENCES_DATA[2]
const receptionItem = EXPERIENCES_DATA[3]
const birthdayItem = EXPERIENCES_DATA[4]
const anniversaryItem = EXPERIENCES_DATA[5]
const babyShowerItem = EXPERIENCES_DATA[6]
const traditionalItem = EXPERIENCES_DATA[7]

function EditorialImage({ src, alt, aspectClass, objectPosition = 'object-center', onClick }) {
  return (
    <div
      onClick={onClick}
      className={`group relative overflow-hidden bg-[#EBE2D3] cursor-pointer ${aspectClass}`}
    >
      <img
        src={src}
        alt={alt}
        loading="lazy"
        className={`w-full h-full object-cover ${objectPosition} transition-transform duration-700 ease-out group-hover:scale-[1.035]`}
      />
      <div className="pointer-events-none absolute inset-0 ring-1 ring-inset ring-[#35151F]/10" />
    </div>
  )
}

function EditorialTextBlock({ item, onExplore, className = '' }) {
  return (
    <div className={`flex flex-col items-start ${className}`}>
      <div className="flex items-center gap-3 mb-3">
        <span className="font-sans text-[11px] font-medium tracking-[0.22em] uppercase text-[#C5A36B]">
          {item.number} &mdash; {item.category}
        </span>
      </div>
      <h3 className="font-serif text-3xl sm:text-4xl text-[#35151F] font-normal leading-[1.15] mb-4">
        {item.title}
      </h3>
      <p className="font-sans text-sm text-[#241A19]/80 leading-[1.75] font-light mb-6 max-w-md">
        {item.shortDesc}
      </p>
      <button
        type="button"
        onClick={() => onExplore(item)}
        className="group/btn inline-flex items-center gap-3 font-sans text-xs uppercase tracking-[0.2em] text-[#421724] font-medium pb-1.5 border-b border-[#C5A36B]/70 hover:border-[#35151F] hover:text-[#35151F] transition-colors cursor-pointer"
      >
        <span>Explore Experience</span>
        <ArrowRight className="w-3.5 h-3.5 text-[#C5A36B] transition-transform duration-300 group-hover/btn:translate-x-1.5" />
      </button>
    </div>
  )
}

export default function CelebrationExperiences() {
  const [selectedExperience, setSelectedExperience] = useState(null)

  const handleKeyDown = useCallback(
    (e) => {
      if (!selectedExperience) return
      const currentIdx = EXPERIENCES_DATA.findIndex((x) => x.id === selectedExperience.id)
      if (e.key === 'Escape') {
        setSelectedExperience(null)
      } else if (e.key === 'ArrowRight') {
        setSelectedExperience(EXPERIENCES_DATA[(currentIdx + 1) % EXPERIENCES_DATA.length])
      } else if (e.key === 'ArrowLeft') {
        setSelectedExperience(
          EXPERIENCES_DATA[(currentIdx - 1 + EXPERIENCES_DATA.length) % EXPERIENCES_DATA.length]
        )
      }
    },
    [selectedExperience]
  )

  useEffect(() => {
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [handleKeyDown])

  useEffect(() => {
    if (selectedExperience) {
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = 'unset'
    }
    return () => {
      document.body.style.overflow = 'unset'
    }
  }, [selectedExperience])

  const stepExperience = (dir) => {
    if (!selectedExperience) return
    const idx = EXPERIENCES_DATA.findIndex((x) => x.id === selectedExperience.id)
    const nextIdx =
      dir === 'next'
        ? (idx + 1) % EXPERIENCES_DATA.length
        : (idx - 1 + EXPERIENCES_DATA.length) % EXPERIENCES_DATA.length
    setSelectedExperience(EXPERIENCES_DATA[nextIdx])
  }

  return (
    <section
      id="experiences"
      className="bg-[#F7F2E9] text-[#241A19] pt-24 sm:pt-32 lg:pt-36 overflow-x-hidden relative"
    >
      <Container>
        {/* =========================================================
            2. EDITORIAL SECTION INTRODUCTION
            ========================================================= */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-3xl mx-auto text-center mb-20 sm:mb-28"
        >
          <span className="font-sans text-[11px] uppercase tracking-[0.28em] text-[#C5A36B] font-semibold block mb-4">
            The Art Of Celebration
          </span>

          <h2 className="font-serif text-4xl sm:text-5xl lg:text-[3.75rem] font-normal text-[#35151F] leading-[1.08] tracking-tight">
            Every Occasion Deserves Its Own Grandeur.
          </h2>

          <div className="h-px w-20 bg-[#C5A36B] mx-auto my-7" />

          <p className="font-sans text-sm sm:text-base text-[#241A19]/75 font-light leading-relaxed max-w-xl mx-auto">
            From intimate family gatherings to magnificent royal celebrations, we create experiences
            that become unforgettable memories.
          </p>
        </motion.div>

        {/* =========================================================
            3. SIGNATURE FEATURED EXPERIENCE — 01. ROYAL WEDDINGS
            ========================================================= */}
        <motion.article
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-center pb-24 sm:pb-32 border-b border-[#C5A36B]/30"
        >
          {/* Visually Dominant Landscape Event Photograph */}
          <div className="lg:col-span-7 xl:col-span-8">
            <EditorialImage
              src={featuredWedding.image}
              alt={featuredWedding.title}
              aspectClass="aspect-[4/3] sm:aspect-[16/10]"
              objectPosition={featuredWedding.objectPosition}
              onClick={() => setSelectedExperience(featuredWedding)}
            />
          </div>

          {/* Editorial Narrative Column */}
          <div className="lg:col-span-5 xl:col-span-4 lg:pl-2">
            <span className="font-sans text-[11px] uppercase tracking-[0.24em] text-[#C5A36B] font-semibold block mb-3">
              {featuredWedding.number} &mdash; {featuredWedding.category}
            </span>

            <h3 className="font-serif text-4xl sm:text-5xl text-[#35151F] font-normal leading-[1.08] mb-5">
              {featuredWedding.title}
            </h3>

            <div className="w-12 h-px bg-[#C5A36B] mb-6" />

            <p className="font-sans text-sm sm:text-[15px] text-[#241A19]/80 leading-[1.8] font-light mb-8">
              {featuredWedding.editorialNote}
            </p>

            <button
              type="button"
              onClick={() => setSelectedExperience(featuredWedding)}
              className="group/btn inline-flex items-center gap-3.5 font-sans text-xs uppercase tracking-[0.22em] text-[#35151F] font-semibold pb-2 border-b border-[#C5A36B] hover:border-[#35151F] transition-colors cursor-pointer"
            >
              <span>Explore Experience</span>
              <ArrowRight className="w-4 h-4 text-[#C5A36B] transition-transform duration-300 group-hover/btn:translate-x-1.5" />
            </button>
          </div>
        </motion.article>

        {/* =========================================================
            4. EDITORIAL EXPERIENCE PORTFOLIO (Asymmetric Magazine Spreads)
            ========================================================= */}
        <div className="py-24 sm:py-32 space-y-24 sm:space-y-32 lg:space-y-36">
          {/* SPREAD 1: 02. Engagement (Vertical Offset) + 03. Sangeet (Wide Landscape) */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 lg:gap-14 items-start">
            {/* 02. Engagement Celebrations */}
            <motion.article
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.7 }}
              className="lg:col-span-5 lg:mt-16"
            >
              <EditorialImage
                src={engagementItem.image}
                alt={engagementItem.title}
                aspectClass="aspect-[4/4.5]"
                objectPosition={engagementItem.objectPosition}
                onClick={() => setSelectedExperience(engagementItem)}
              />
              <EditorialTextBlock
                item={engagementItem}
                onExplore={setSelectedExperience}
                className="mt-7"
              />
            </motion.article>

            {/* 03. Sangeet & Musical Evenings */}
            <motion.article
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.7, delay: 0.1 }}
              className="lg:col-span-7"
            >
              <EditorialImage
                src={sangeetItem.image}
                alt={sangeetItem.title}
                aspectClass="aspect-[16/10]"
                objectPosition={sangeetItem.objectPosition}
                onClick={() => setSelectedExperience(sangeetItem)}
              />
              <EditorialTextBlock
                item={sangeetItem}
                onExplore={setSelectedExperience}
                className="mt-8 lg:max-w-lg"
              />
            </motion.article>
          </div>

          {/* SPREAD 2: 04. Grand Receptions (Reversed Editorial Feature) */}
          <motion.article
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.75 }}
            className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center"
          >
            <div className="lg:col-span-4 order-2 lg:order-1">
              <EditorialTextBlock item={receptionItem} onExplore={setSelectedExperience} />
            </div>
            <div className="lg:col-span-8 order-1 lg:order-2">
              <EditorialImage
                src={receptionItem.image}
                alt={receptionItem.title}
                aspectClass="aspect-[4/3] sm:aspect-[16/10]"
                objectPosition={receptionItem.objectPosition}
                onClick={() => setSelectedExperience(receptionItem)}
              />
            </div>
          </motion.article>

          {/* SPREAD 3: 05. Birthday Celebrations (Wide) + 06. Anniversaries (Staggered) */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 lg:gap-14 items-start">
            {/* 05. Birthday Celebrations */}
            <motion.article
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.7 }}
              className="lg:col-span-7"
            >
              <EditorialImage
                src={birthdayItem.image}
                alt={birthdayItem.title}
                aspectClass="aspect-[16/11]"
                objectPosition={birthdayItem.objectPosition}
                onClick={() => setSelectedExperience(birthdayItem)}
              />
              <EditorialTextBlock
                item={birthdayItem}
                onExplore={setSelectedExperience}
                className="mt-8 lg:max-w-lg"
              />
            </motion.article>

            {/* 06. Anniversaries */}
            <motion.article
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.7, delay: 0.1 }}
              className="lg:col-span-5 lg:mt-20"
            >
              <EditorialImage
                src={anniversaryItem.image}
                alt={anniversaryItem.title}
                aspectClass="aspect-[5/4]"
                objectPosition={anniversaryItem.objectPosition}
                onClick={() => setSelectedExperience(anniversaryItem)}
              />
              <EditorialTextBlock
                item={anniversaryItem}
                onExplore={setSelectedExperience}
                className="mt-7"
              />
            </motion.article>
          </div>

          {/* SPREAD 4: 07. Baby Showers (Square Offset) + 08. Traditional & Religious (Tall Portrait Spread) */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 lg:gap-14 items-start">
            {/* 07. Baby Showers */}
            <motion.article
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.7 }}
              className="lg:col-span-5 lg:mt-16"
            >
              <EditorialImage
                src={babyShowerItem.image}
                alt={babyShowerItem.title}
                aspectClass="aspect-square"
                objectPosition={babyShowerItem.objectPosition}
                onClick={() => setSelectedExperience(babyShowerItem)}
              />
              <EditorialTextBlock
                item={babyShowerItem}
                onExplore={setSelectedExperience}
                className="mt-7"
              />
            </motion.article>

            {/* 08. Traditional & Religious Celebrations — Portrait Highlight */}
            <motion.article
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.7, delay: 0.1 }}
              className="lg:col-span-7 grid grid-cols-1 lg:grid-cols-12 gap-7 lg:gap-8 items-start lg:items-center"
            >
              <div className="lg:col-span-7">
                <EditorialImage
                  src={traditionalItem.image}
                  alt={traditionalItem.title}
                  aspectClass="aspect-[4/5]"
                  objectPosition={traditionalItem.objectPosition}
                  onClick={() => setSelectedExperience(traditionalItem)}
                />
              </div>
              <div className="lg:col-span-5">
                <EditorialTextBlock item={traditionalItem} onExplore={setSelectedExperience} />
              </div>
            </motion.article>
          </div>
        </div>
      </Container>

      {/* =========================================================
          7. FINAL ENQUIRY SECTION (Large Premium Burgundy Banner)
          ========================================================= */}
      <div className="bg-[#35151F] text-[#F7F2E9] py-20 sm:py-28 relative border-y border-[#C5A36B]/30">
        <Container>
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.75 }}
            className="max-w-3xl mx-auto text-center px-4"
          >
            <span className="font-sans text-[11px] uppercase tracking-[0.28em] text-[#C5A36B] font-medium block mb-5">
              Private Consultation
            </span>

            <h3 className="font-serif text-3xl sm:text-5xl lg:text-[3.25rem] font-normal text-[#F7F2E9] leading-[1.12] mb-5">
              Let&apos;s Create a Celebration Worth Remembering.
            </h3>

            <div className="h-px w-20 bg-[#C5A36B]/70 mx-auto my-6" />

            <p className="font-sans text-sm sm:text-base text-[#F7F2E9]/80 font-light leading-relaxed max-w-xl mx-auto mb-10">
              Your vision deserves thoughtful planning, extraordinary detail and beautiful
              execution.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <a
                href={`https://wa.me/${BRAND_INFO.contact.whatsapp}?text=${encodeURIComponent(
                  'Namaste Brahma Events, I explored your Celebration Experiences and would like to arrange a consultation.'
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-3 px-8 py-4 bg-[#C5A36B] hover:bg-[#D4B57C] text-[#241A19] font-sans text-xs uppercase tracking-[0.22em] font-semibold transition-colors duration-300"
              >
                <MessageCircle className="w-4 h-4" />
                <span>Enquire on WhatsApp</span>
              </a>

              <a
                href="#contact"
                className="inline-flex items-center justify-center gap-2 px-8 py-4 border border-[#C5A36B]/60 hover:border-[#C5A36B] text-[#F7F2E9] hover:text-[#C5A36B] font-sans text-xs uppercase tracking-[0.22em] transition-colors duration-300"
              >
                <span>Reserve Consultation Date</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </a>
            </div>
          </motion.div>
        </Container>
      </div>

      {/* =========================================================
          EDITORIAL EXPERIENCE LOOKBOOK MODAL
          ========================================================= */}
      <AnimatePresence>
        {selectedExperience && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 lg:p-10">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedExperience(null)}
              className="absolute inset-0 bg-[#1A080D]/85 backdrop-blur-sm"
            />

            <motion.div
              initial={{ opacity: 0, y: 20, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 20, scale: 0.98 }}
              transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
              className="relative z-10 w-full max-w-5xl max-h-[92vh] overflow-y-auto bg-[#F7F2E9] text-[#241A19] border border-[#C5A36B]/50 shadow-2xl no-scrollbar"
            >
              {/* Modal Top Bar */}
              <div className="sticky top-0 z-20 flex items-center justify-between px-6 sm:px-8 py-4 bg-[#F7F2E9]/95 backdrop-blur-md border-b border-[#C5A36B]/30">
                <span className="font-sans text-[11px] uppercase tracking-[0.22em] text-[#421724] font-semibold">
                  {selectedExperience.number} &mdash; {selectedExperience.category}
                </span>

                <div className="flex items-center gap-3">
                  <div className="flex items-center border border-[#C5A36B]/40">
                    <button
                      type="button"
                      onClick={() => stepExperience('prev')}
                      className="p-2 hover:bg-[#35151F] hover:text-[#F7F2E9] text-[#35151F] transition-colors cursor-pointer"
                      aria-label="Previous experience"
                    >
                      <ChevronLeft className="w-4 h-4" />
                    </button>
                    <span className="px-3 font-sans text-[11px] text-[#35151F] border-x border-[#C5A36B]/30">
                      {selectedExperience.number} / 08
                    </span>
                    <button
                      type="button"
                      onClick={() => stepExperience('next')}
                      className="p-2 hover:bg-[#35151F] hover:text-[#F7F2E9] text-[#35151F] transition-colors cursor-pointer"
                      aria-label="Next experience"
                    >
                      <ChevronRight className="w-4 h-4" />
                    </button>
                  </div>

                  <button
                    type="button"
                    onClick={() => setSelectedExperience(null)}
                    className="p-2 text-[#35151F] hover:text-[#C5A36B] transition-colors cursor-pointer"
                    aria-label="Close modal"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>
              </div>

              {/* Modal Content */}
              <div className="p-6 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
                {/* Photographs */}
                <div className="lg:col-span-7 space-y-4">
                  <div className="aspect-[4/3] overflow-hidden bg-[#EBE2D3]">
                    <img
                      src={selectedExperience.image}
                      alt={selectedExperience.title}
                      className={`w-full h-full object-cover ${selectedExperience.objectPosition}`}
                    />
                  </div>
                  {selectedExperience.secondaryImage && (
                    <div className="grid grid-cols-2 gap-4">
                      <div className="aspect-[4/3] overflow-hidden bg-[#EBE2D3]">
                        <img
                          src={selectedExperience.secondaryImage}
                          alt={`${selectedExperience.title} detail`}
                          className="w-full h-full object-cover"
                        />
                      </div>
                      {selectedExperience.extraImage ? (
                        <div className="aspect-[4/3] overflow-hidden bg-[#EBE2D3]">
                          <img
                            src={selectedExperience.extraImage}
                            alt={`${selectedExperience.title} sanctum`}
                            className="w-full h-full object-cover"
                          />
                        </div>
                      ) : (
                        <div className="bg-[#35151F] text-[#F7F2E9] p-5 flex flex-col justify-center">
                          <span className="font-sans text-[10px] uppercase tracking-[0.2em] text-[#C5A36B] mb-2">
                            Brahma Craftsmanship
                          </span>
                          <p className="font-serif text-lg leading-snug">
                            Handcrafted in Rayagada &amp; executed across Odisha.
                          </p>
                        </div>
                      )}
                    </div>
                  )}
                </div>

                {/* Editorial Details */}
                <div className="lg:col-span-5 flex flex-col">
                  <span className="font-sans text-[11px] uppercase tracking-[0.22em] text-[#C5A36B] font-semibold mb-2">
                    Curated Experience
                  </span>
                  <h3 className="font-serif text-3xl sm:text-4xl text-[#35151F] leading-tight mb-4">
                    {selectedExperience.title}
                  </h3>
                  <div className="w-12 h-px bg-[#C5A36B] mb-5" />

                  <p className="font-sans text-sm text-[#241A19]/85 leading-[1.8] font-light mb-6">
                    {selectedExperience.editorialNote}
                  </p>

                  <div className="border-t border-[#C5A36B]/30 pt-5 mb-8">
                    <span className="font-sans text-[10px] uppercase tracking-[0.22em] text-[#421724] font-semibold block mb-3">
                      Signature Elements
                    </span>
                    <ul className="space-y-2.5">
                      {selectedExperience.details.map((d, i) => (
                        <li
                          key={i}
                          className="font-sans text-xs sm:text-sm text-[#241A19]/80 flex items-start gap-2.5"
                        >
                          <span className="text-[#C5A36B] mt-0.5">&mdash;</span>
                          <span>{d}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <a
                    href={`https://wa.me/${BRAND_INFO.contact.whatsapp}?text=${encodeURIComponent(
                      `Namaste Brahma Events, I would like to enquire about curating a "${selectedExperience.title}" celebration.`
                    )}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-3 w-full py-4 px-6 bg-[#35151F] hover:bg-[#421724] text-[#F7F2E9] font-sans text-xs uppercase tracking-[0.22em] font-medium transition-colors"
                  >
                    <MessageCircle className="w-4 h-4 text-[#C5A36B]" />
                    <span>Enquire About {selectedExperience.title}</span>
                  </a>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  )
}
