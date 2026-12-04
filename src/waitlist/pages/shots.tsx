import { useState } from 'react'

export function Shot({
  src,
  alt,
  className,
}: {
  src: string
  alt: string
  className?: string
}) {
  const [hide, setHide] = useState(false)
  if (hide) {
    return <div className={`mkt-shot ${className ?? ''}`} role="img" aria-label={alt} />
  }
  return (
    <img
      className={className}
      src={src}
      alt={alt}
      onError={() => setHide(true)}
      style={{ maxWidth: '100%', display: 'block' }}
    />
  )
}
