import type { ButtonHTMLAttributes, ReactNode } from 'react'

type RemoteButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  children: ReactNode
  label: string
  variant?: 'round' | 'wide' | 'danger'
}

export function RemoteButton({
  children,
  className = '',
  label,
  title,
  variant = 'round',
  ...props
}: RemoteButtonProps) {
  return (
    <button
      aria-label={label}
      className={`remote-button remote-button-${variant} ${className}`.trim()}
      title={title ?? label}
      type="button"
      {...props}
    >
      {children}
    </button>
  )
}
