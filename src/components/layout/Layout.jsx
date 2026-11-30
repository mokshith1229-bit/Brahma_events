import { Outlet } from 'react-router-dom'
import Navbar from './Navbar'
import Footer from './Footer'
import SmoothScrollProvider from '../providers/SmoothScrollProvider'

export default function Layout({ children }) {
  return (
    <SmoothScrollProvider>
      <div className="min-h-screen flex flex-col bg-ivory text-charcoal selection:bg-gold-500 selection:text-burgundy-950 font-sans">
        <Navbar />
        <main className="flex-grow">
          {children || <Outlet />}
        </main>
        <Footer />
      </div>
    </SmoothScrollProvider>
  )
}
