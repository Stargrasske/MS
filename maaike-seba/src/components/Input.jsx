import { cn } from '../lib/utils'
import { forwardRef } from 'react'

export const Input = forwardRef(({ className, label, error, ...props }, ref) => (
  <div className="flex flex-col gap-1.5">
    {label && (
      <label className="font-mono text-[10px] tracking-[0.2em] uppercase text-text-muted">
        {label}
      </label>
    )}
    <input
      ref={ref}
      className={cn(
        'w-full bg-surface border border-border text-text font-mono text-sm px-4 py-3',
        'placeholder:text-text-dim',
        'focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent/20',
        'transition-colors duration-200',
        error && 'border-error focus:border-error focus:ring-error/30',
        className
      )}
      {...props}
    />
    {error && <p className="font-mono text-[10px] text-error">{error}</p>}
  </div>
))

Input.displayName = 'Input'

export const Textarea = forwardRef(({ className, label, error, ...props }, ref) => (
  <div className="flex flex-col gap-1.5">
    {label && (
      <label className="font-mono text-[10px] tracking-[0.2em] uppercase text-text-muted">
        {label}
      </label>
    )}
    <textarea
      ref={ref}
      className={cn(
        'w-full bg-surface border border-border text-text font-mono text-sm px-4 py-3 resize-none',
        'placeholder:text-text-dim',
        'focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent/20',
        'transition-colors duration-200',
        error && 'border-error',
        className
      )}
      {...props}
    />
    {error && <p className="font-mono text-[10px] text-error">{error}</p>}
  </div>
))

Textarea.displayName = 'Textarea'
