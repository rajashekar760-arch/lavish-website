import { useState } from 'react'
import { srcSetFor } from '../data/restaurant'

/**
 * Image with a graceful fallback: if a photo fails to load, an elegant
 * monogram panel is shown instead of a broken-image icon.
 */
export default function Img({ src, alt, className = '', eager = false, sizes = '(max-width: 600px) 100vw, (max-width: 1100px) 50vw, 33vw', ...rest }) {
  const [state, setState] = useState('loading')
  return (
    <span className={`img ${className} img--${state}`}>
      {state !== 'error' && (
        <img
          src={src}
          srcSet={srcSetFor(src)}
          alt={alt}
          loading={eager ? 'eager' : 'lazy'}
          decoding="async"
          fetchPriority={eager ? 'high' : 'auto'}
          sizes={sizes}
          onLoad={() => setState('ready')}
          onError={() => setState('error')}
          {...rest}
        />
      )}
      {state === 'error' && (
        <span className="img__fallback" role="img" aria-label={alt}>
          <span>L</span>
        </span>
      )}
    </span>
  )
}
