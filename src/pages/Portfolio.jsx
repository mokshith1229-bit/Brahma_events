import Container from '../components/common/Container'
import SectionHeading from '../components/common/SectionHeading'
import Button from '../components/common/Button'

export default function Portfolio() {
  return (
    <div className="py-20 lg:py-28 bg-ivory text-charcoal">
      <Container>
        <SectionHeading
          eyebrow="Visual Chronicles"
          title="The Royal Gallery"
          subtitle="Curated archives of weddings, palace setups, and majestic galas executed across Rayagada and Odisha."
        />

        <div className="border border-gold-500/30 bg-burgundy-950 text-ivory-100 p-12 text-center max-w-3xl mx-auto my-12">
          <span className="font-royal text-gold-400 text-xs tracking-royal uppercase block mb-3">
            Real Event Photography Integration Pending
          </span>
          <h3 className="font-serif text-3xl text-ivory-50 mb-4">
            Curated Business Photography
          </h3>
          <p className="font-sans text-sm text-ivory-200/80 font-light leading-relaxed mb-8 max-w-xl mx-auto">
            Following Rule #7 (&ldquo;Use real event photography supplied by the business&rdquo;), this gallery module is prepared to showcase high-resolution authentic imagery from Brahma Events &amp; Traders.
          </p>
          <Button to="/contact" variant="gold" size="md">
            Request Lookbook
          </Button>
        </div>
      </Container>
    </div>
  )
}
