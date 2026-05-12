import { cn } from '../lib/utils'

export function Button({ children, variant = 'default', size = 'md', className, ...props }) {
  const base = 'inline-flex items-center justify-center font-mono tracking-[0.15em] uppercase transition-all duration-200 disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer'

  const variants = {
    default: 'bg-[#e91e8c] text-white hover:bg-[#ff2d9f] active:scale-[0.98]',
    outline: 'border border-[#00e5ff] text-[#00e5ff] hover:bg-[#00e5ff]/10 active:scale-[0.98]',
    ghost: 'text-[#888888] hover:text-[#e8e8e8] hover:bg-[#1a1a1a]',
    destructive: 'border border-[#ff4444] text-[#ff4444] hover:bg-[#ff4444]/10',
  }

  const sizes = {
    sm: 'text-[10px] px-4 py-2',
    md: 'text-[11px] px-6 py-3',
    lg: 'text-[12px] px-8 py-4',
  }

  return (
    <button className={cn(base, variants[variant], sizes[size], className)} {...props}>
      {children}
    </button>
  )
}
