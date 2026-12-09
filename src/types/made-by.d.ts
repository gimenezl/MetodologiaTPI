import type { DetailedHTMLProps, HTMLAttributes } from 'react'

declare module 'react' {
  namespace JSX {
    interface IntrinsicElements {
      'made-by': DetailedHTMLProps<HTMLAttributes<HTMLElement>, HTMLElement> & {
        variant?: string
        label?: string
        name?: string
        href?: string
        whatsapp?: string
        message?: string
        accent?: string
        theme?: 'light' | 'dark'
        motion?: 'reduce'
      }
    }
  }
}
