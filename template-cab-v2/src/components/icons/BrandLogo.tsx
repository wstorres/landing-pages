interface BrandLogoProps {
  className?: string
  variant?: 'light' | 'dark'
}

export function BrandLogo({ className = 'h-9 w-9', variant = 'dark' }: BrandLogoProps) {
  const strokeMain = variant === 'light' ? 'var(--color-text-on-dark)' : 'var(--color-dark)'

  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M18 14C18 10.6863 20.6863 8 24 8H40C43.3137 8 46 10.6863 46 14V26C46 33.732 39.732 40 32 40C24.268 40 18 33.732 18 26V14Z"
        stroke={strokeMain}
        strokeWidth="3.5"
        strokeLinejoin="round"
      />
      <path
        d="M16 28C16 38.4934 23.1634 48 32 54C40.8366 48 48 38.4934 48 28V24C44.5 29.5 38.7 33 32 33C25.3 33 19.5 29.5 16 24V28Z"
        fill="var(--color-accent)"
      />
      <path
        d="M25 21H39"
        stroke={strokeMain}
        strokeWidth="3.5"
        strokeLinecap="round"
      />
    </svg>
  )
}
