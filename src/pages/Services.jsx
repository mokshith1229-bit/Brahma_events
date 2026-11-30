import Container from '../components/common/Container'
import SectionHeading from '../components/common/SectionHeading'
import Button from '../components/common/Button'
import BRAND_INFO from '../config/brand'

export default function Services() {
  return (
    <div className="py-20 lg:py-28 bg-ivory text-charcoal">
      <Container>
        <SectionHeading
          eyebrow="Royal Curations"
          title="Bespoke Event Architecture"
          subtitle="From sacred temple wedding mandaps to royal palace banquets and corporate galas in Rayagada and Odisha."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mt-12">
          {BRAND_INFO.services.map((service, idx) => (
            <div
              key={idx}
              className="border border-gold-500/25 bg-ivory-50 p-8 flex flex-col justify-between hover:border-gold-500/60 transition-colors"
            >
              <div>
                <span className="font-serif text-2xl text-gold-600 italic block mb-3">0{idx + 1}</span>
                <h3 className="font-serif text-2xl text-burgundy-900 mb-3">{service}</h3>
                <p className="font-sans text-xs text-charcoal-700 leading-relaxed font-light">
                  Custom engineered, curated with sacred traditions, bespoke lighting, artisanal fabrics, and royal hospitality protocols.
                </p>
              </div>
              <div className="pt-6 mt-6 border-t border-gold-500/15">
                <Button to="/contact" variant="ghost" size="sm">
                  Inquire Experience &rarr;
                </Button>
              </div>
            </div>
          ))}
        </div>
      </Container>
    </div>
  )
}
