import Container from '../components/common/Container'
import Button from '../components/common/Button'

export default function NotFound() {
  return (
    <div className="py-32 bg-ivory text-charcoal text-center">
      <Container>
        <span className="font-serif text-6xl text-gold-600 block mb-4">404</span>
        <h1 className="font-serif text-3xl sm:text-4xl text-burgundy-900 mb-4">
          Curated Realm Not Found
        </h1>
        <p className="font-sans text-sm text-charcoal-700 max-w-md mx-auto mb-8 font-light">
          The requested page could not be located in our archives. Return to the grandeur of our home portal.
        </p>
        <Button to="/" variant="primary" size="md">
          Return to Maison
        </Button>
      </Container>
    </div>
  )
}
