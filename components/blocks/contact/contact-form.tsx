"use client"

import { Field, FieldContent, FieldDescription, FieldGroup, FieldSet } from "@/components/ui/field"
import { Button } from "@/components/ui/button"
import { sendEmail } from "@/app/actions/send-email"
import { useState } from "react"

export default function ContactForm() {
  const [pending, setPending] = useState(false)
  const [message, setMessage] = useState<{ type: 'success' | 'error', text: string } | null>(null)

  async function handleSubmit(formData: FormData) {
    setPending(true)
    setMessage(null)
    
    const result = await sendEmail(formData)
    
    setPending(false)
    
    if (result.success) {
      setMessage({ type: 'success', text: 'Message sent successfully!' })
      const form = document.querySelector('form') as HTMLFormElement
      form?.reset()
    } else {
      setMessage({ type: 'error', text: result.error || 'Failed to send message' })
    }
  }

  return (
    <form action={handleSubmit} className="mt-6 flex flex-col gap-4 w-full">
      <FieldGroup>
        <FieldSet>
          <FieldDescription>
            Have any questions or want to talk, get in touch with me at{' '}
            <a className="text-primary" href="mailto:oliverfruergaard@gmail.com">
              oliverfruergaard@gmail.com
            </a>{' '}
            or use the form.
          </FieldDescription>
          <Field>
            <FieldContent>
              <input
                type="text"
                name="name"
                placeholder="Your Name"
                required
                className="w-full px-4 py-2 border border-muted rounded-md focus:outline-none focus:ring-2 focus:ring-primary"
              />
            </FieldContent>
          </Field>
          <Field>
            <FieldContent>
              <input
                type="email"
                name="email"
                placeholder="Your Email"
                required
                className="w-full px-4 py-2 border border-muted rounded-md focus:outline-none focus:ring-2 focus:ring-primary"
              />
            </FieldContent>
          </Field>
          <Field>
            <FieldContent>
              <textarea
                name="message"
                placeholder="Your Message"
                required
                className="w-full px-4 py-2 border border-muted rounded-md focus:outline-none focus:ring-2 focus:ring-primary h-32"
              ></textarea>
            </FieldContent>
          </Field>
        </FieldSet>
      </FieldGroup>
      
      {message && (
        <p className={`text-sm ${message.type === 'success' ? 'text-green-600' : 'text-red-600'}`}>
          {message.text}
        </p>
      )}
      
      <Button type="submit" className="self-end mt-4" disabled={pending}>
        {pending ? 'Sending...' : 'Send Message'}
      </Button>
    </form>
  )
}
