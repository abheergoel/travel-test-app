import type { ButtonHTMLAttributes, ReactNode } from 'react'
import { Link } from 'react-router-dom'
import styles from './Button.module.css'

type Variant = 'primary' | 'secondary' | 'ghost'
type Size = 'md' | 'lg'

interface StyleProps {
  variant?: Variant
  size?: Size
  className?: string
  children: ReactNode
}

export type ButtonProps =
  | (StyleProps & { to: string })
  | (StyleProps & Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'className' | 'children'> & { to?: undefined })

/** A button, or a router link styled as one when given `to`. */
export function Button({ variant = 'primary', size = 'md', className, children, ...rest }: ButtonProps) {
  const classes = [styles.button, styles[variant], styles[size], className].filter(Boolean).join(' ')

  if ('to' in rest && rest.to !== undefined) {
    return (
      <Link to={rest.to} className={classes}>
        {children}
      </Link>
    )
  }

  const { type = 'button', ...buttonProps } = rest as ButtonHTMLAttributes<HTMLButtonElement> & { to?: undefined }
  delete buttonProps.to
  return (
    <button type={type} className={classes} {...buttonProps}>
      {children}
    </button>
  )
}
