export default function Container({ children, className = '', size = 'default' }) {
  const sizeMap = {
    narrow: 'max-w-5xl',
    default: 'max-w-7xl',
    wide: 'max-w-screen-2xl',
    full: 'max-w-full',
  }

  return (
    <div className={`w-full mx-auto px-6 sm:px-8 lg:px-12 ${sizeMap[size] || sizeMap.default} ${className}`}>
      {children}
    </div>
  )
}
