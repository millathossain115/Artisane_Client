import { useState } from 'react'
import { Mail } from 'lucide-react'
import { toast } from 'sonner'

function HomeNewsletter() {
  const [email, setEmail] = useState('')

  function handleSubmit(event: React.FormEvent) {
    event.preventDefault()
    if (!email.trim() || !email.includes('@')) {
      toast.error('Please enter a valid email address.')
      return
    }
    toast.success('Thank you for joining the Artisane studio list!')
    setEmail('')
  }

  return (
    <section className="bg-clay-paper px-4 py-14 sm:px-6 lg:px-8">
      <div className="mx-auto grid max-w-7xl gap-8 border-y border-clay/20 py-10 md:grid-cols-[1fr_0.9fr] md:items-center">
        <div>
          <p className="text-sm font-bold uppercase tracking-[0.16em] text-clay-deep">
            Studio list
          </p>
          <h2 className="mt-3 max-w-2xl text-3xl font-bold sm:text-4xl">
            Get new drops before they reach the shelf.
          </h2>
        </div>
        <form
          className="flex flex-col gap-3 sm:flex-row"
          onSubmit={handleSubmit}
        >
          <input
            className="min-h-12 flex-1 border border-black/10 bg-paper px-4 text-sm outline-none placeholder:text-muted-light focus:border-ink"
            placeholder="Email address"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
          <button
            className="inline-flex min-h-12 items-center justify-center gap-2 bg-ink px-5 text-sm font-bold text-white transition hover:bg-clay-deep"
            type="submit"
          >
            Join list
            <Mail className="h-4 w-4" />
          </button>
        </form>
      </div>
    </section>
  )
}

export default HomeNewsletter
