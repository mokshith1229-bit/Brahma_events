import Container from '../components/common/Container'
import SectionHeading from '../components/common/SectionHeading'
import Button from '../components/common/Button'
import BRAND_INFO from '../config/brand'
import { MapPin, Phone, Mail, Clock } from 'lucide-react'

export default function Contact() {
  return (
    <div className="py-20 lg:py-28 bg-ivory text-charcoal">
      <Container>
        <SectionHeading
          eyebrow="Private Consultation"
          title="Reserve Your Celebration"
          subtitle="Our bespoke curations are intentionally limited per season to ensure royal exclusivity and undivided attention."
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 mt-12">
          {/* Contact Details */}
          <div className="lg:col-span-5 bg-burgundy-950 text-ivory-100 border border-gold-500/30 p-8 sm:p-10 flex flex-col justify-between">
            <div>
              <span className="font-royal text-xs uppercase tracking-royal text-gold-400 block mb-4">
                Headquarters &bull; Rayagada
              </span>
              <h3 className="font-serif text-3xl text-ivory-50 mb-6">
                Brahma Events &amp; Traders
              </h3>

              <div className="space-y-6 text-sm font-sans">
                <div className="flex items-start space-x-3">
                  <MapPin className="w-5 h-5 text-gold-400 shrink-0 mt-0.5" />
                  <div>
                    <strong className="text-ivory-100 block font-medium">Location</strong>
                    <span className="text-ivory-200/75 text-xs">{BRAND_INFO.location.fullAddress}</span>
                  </div>
                </div>

                <div className="flex items-start space-x-3">
                  <Phone className="w-5 h-5 text-gold-400 shrink-0 mt-0.5" />
                  <div>
                    <strong className="text-ivory-100 block font-medium">Telephone</strong>
                    <span className="text-ivory-200/75 text-xs">{BRAND_INFO.contact.phone}</span>
                  </div>
                </div>

                <div className="flex items-start space-x-3">
                  <Mail className="w-5 h-5 text-gold-400 shrink-0 mt-0.5" />
                  <div>
                    <strong className="text-ivory-100 block font-medium">Inquiry Mail</strong>
                    <span className="text-ivory-200/75 text-xs">{BRAND_INFO.contact.email}</span>
                  </div>
                </div>

                <div className="flex items-start space-x-3">
                  <Clock className="w-5 h-5 text-gold-400 shrink-0 mt-0.5" />
                  <div>
                    <strong className="text-ivory-100 block font-medium">Concierge Hours</strong>
                    <span className="text-ivory-200/75 text-xs">{BRAND_INFO.contact.hours}</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-10 pt-6 border-t border-gold-500/20 text-xs font-serif italic text-gold-400/90">
              Personalized appointments available for wedding families across Rayagada and Odisha.
            </div>
          </div>

          {/* Inquiry Form */}
          <div className="lg:col-span-7 bg-ivory-50 border border-gold-500/30 p-8 sm:p-12">
            <h4 className="font-serif text-2xl text-burgundy-900 mb-6">
              Begin an Inquiry
            </h4>
            <form onSubmit={(e) => e.preventDefault()} className="space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <label className="block text-xs font-royal uppercase tracking-royal text-charcoal-700 mb-2 font-semibold">
                    Full Name *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Maharani / Sri"
                    className="w-full bg-white border border-gold-500/30 px-4 py-3 text-sm focus:outline-none focus:border-gold-500 text-charcoal"
                  />
                </div>
                <div>
                  <label className="block text-xs font-royal uppercase tracking-royal text-charcoal-700 mb-2 font-semibold">
                    Contact Phone *
                  </label>
                  <input
                    type="tel"
                    required
                    placeholder="+91"
                    className="w-full bg-white border border-gold-500/30 px-4 py-3 text-sm focus:outline-none focus:border-gold-500 text-charcoal"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <label className="block text-xs font-royal uppercase tracking-royal text-charcoal-700 mb-2 font-semibold">
                    Occasion Type
                  </label>
                  <select className="w-full bg-white border border-gold-500/30 px-4 py-3 text-sm focus:outline-none focus:border-gold-500 text-charcoal">
                    <option>Regal Wedding &amp; Mandap</option>
                    <option>Palace Reception Gala</option>
                    <option>Corporate Summit</option>
                    <option>Custom Thematic Event</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-royal uppercase tracking-royal text-charcoal-700 mb-2 font-semibold">
                    Expected Date
                  </label>
                  <input
                    type="date"
                    className="w-full bg-white border border-gold-500/30 px-4 py-3 text-sm focus:outline-none focus:border-gold-500 text-charcoal"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-royal uppercase tracking-royal text-charcoal-700 mb-2 font-semibold">
                  Event Vision &amp; Notes
                </label>
                <textarea
                  rows="4"
                  placeholder="Tell us about your estimated guest count, preferred venue, and architectural vision..."
                  className="w-full bg-white border border-gold-500/30 px-4 py-3 text-sm focus:outline-none focus:border-gold-500 text-charcoal"
                ></textarea>
              </div>

              <Button type="submit" variant="primary" size="lg" className="w-full sm:w-auto">
                Transmit Consultation Request
              </Button>
            </form>
          </div>
        </div>
      </Container>
    </div>
  )
}
