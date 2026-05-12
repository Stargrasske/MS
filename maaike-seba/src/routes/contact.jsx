import { createFileRoute } from '@tanstack/react-router'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { Input, Textarea } from '../components/Input'
import { Button } from '../components/Button'
import { useState } from 'react'

export const Route = createFileRoute('/contact')({
  component: ContactPage,
})

const schema = z.object({
  name: z.string().min(1, 'Required'),
  email: z.string().email('Invalid email'),
  subject: z.string().min(1, 'Required'),
  message: z.string().min(10, 'Please write at least 10 characters'),
})

function ContactPage() {
  const [sent, setSent] = useState(false)
  const { register, handleSubmit, formState: { errors }, reset } = useForm({ resolver: zodResolver(schema) })

  const onSubmit = async () => {
    await new Promise((r) => setTimeout(r, 800))
    setSent(true)
    reset()
  }

  return (
    <div className="max-w-360 mx-auto px-6 py-16">
      {/* Header */}
      <div className="border-b border-border pb-8 mb-12">
        <p className="font-mono text-[10px] tracking-[0.3em] uppercase text-text-dim mb-2">Get in Touch</p>
        <h1 className="text-3xl font-medium text-text">Contact &amp; Support</h1>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
        {/* Form */}
        <div>
          <p className="text-sm text-text-muted mb-8 leading-relaxed">
            Please fill out the form below. All fields are required unless marked optional.
          </p>

          {sent ? (
            <div className="border border-success/30 bg-success/5 p-8 text-center">
              <p className="font-mono text-[10px] uppercase tracking-widest text-success mb-2">Message Sent</p>
              <p className="text-sm text-text-muted">We'll be in touch soon.</p>
              <button
                onClick={() => setSent(false)}
                className="mt-6 font-mono text-[10px] uppercase tracking-widest text-text-dim hover:text-text-muted underline transition-colors"
              >
                Send another message
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-5">
              <Input label="Full Name" error={errors.name?.message} {...register('name')} placeholder="Your full name" />
              <Input label="Email Address" type="email" error={errors.email?.message} {...register('email')} placeholder="you@example.com" />
              <Input label="Subject" error={errors.subject?.message} {...register('subject')} placeholder="Inquiry about..." />
              <Textarea label="Message" rows={6} error={errors.message?.message} {...register('message')} placeholder="Your message..." />
              <Button type="submit" size="lg" className="self-start">Send Message</Button>
            </form>
          )}
        </div>

        {/* Info sidebar */}
        <div className="flex flex-col gap-8">
          {[
            { label: 'Studio Amsterdam', lines: ['Keizersgracht 123', '1015 CJ Amsterdam', 'Netherlands'] },
            { label: 'Studio Tokyo', lines: ['Minami-Aoyama 5-chome', 'Minato-ku, Tokyo 107-0062', 'Japan'] },
            { label: 'General Inquiries', lines: ['hello@maaike-seba.com'] },
            { label: 'Press & Commissions', lines: ['press@maaike-seba.com'] },
          ].map(({ label, lines }) => (
            <div key={label} className="border-l-2 border-border pl-6">
              <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-accent mb-2">{label}</p>
              {lines.map((line) => (
                <p key={line} className="text-sm text-text-muted">{line}</p>
              ))}
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
