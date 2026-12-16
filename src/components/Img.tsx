import { useState, type ImgHTMLAttributes } from 'react'
import { img } from '../lib/data'

/** Responsive product image: small + large WebP, fades in once decoded. */
export function Img({ name, alt, className = '', sizes = '(min-width: 1024px) 50vw, 100vw', eager, ...rest }: { name: string; alt: string; eager?: boolean } & ImgHTMLAttributes<HTMLImageElement>) {
  const [loaded, setLoaded] = useState(false)
  return (
    <img
      src={img(name)}
      srcSet={`${img(name, true)} 640w, ${img(name)} 1400w`}
      sizes={sizes}
      alt={alt}
      loading={eager ? 'eager' : 'lazy'}
      decoding="async"
      // eslint-disable-next-line react/no-unknown-property
      fetchPriority={eager ? 'high' : undefined}
      onLoad={() => setLoaded(true)}
      className={`transition-opacity duration-700 ${loaded ? 'opacity-100' : 'opacity-0'} ${className}`}
      {...rest}
    />
  )
}
