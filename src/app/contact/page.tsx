import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";

export default function ContactPage() {
  return (
    <div className="mx-auto max-w-2xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold tracking-tight">Contact</h1>
        <p className="mt-2 text-muted-foreground">
          Got a question, feedback, or partnership idea? We'd love to hear from you.
        </p>
      </div>

      <div className="grid gap-6 sm:grid-cols-[1fr_250px]">
        <form className="space-y-4">
          <div>
            <label htmlFor="name" className="mb-1 block text-sm font-medium">
              Name
            </label>
            <Input id="name" name="name" placeholder="Your name" required />
          </div>
          <div>
            <label htmlFor="email" className="mb-1 block text-sm font-medium">
              Email
            </label>
            <Input
              id="email"
              name="email"
              type="email"
              placeholder="you@example.com"
              required
            />
          </div>
          <div>
            <label htmlFor="subject" className="mb-1 block text-sm font-medium">
              Subject
            </label>
            <Input
              id="subject"
              name="subject"
              placeholder="What is this about?"
            />
          </div>
          <div>
            <label htmlFor="message" className="mb-1 block text-sm font-medium">
              Message
            </label>
            <Textarea
              id="message"
              name="message"
              placeholder="Your message..."
              rows={6}
              required
            />
          </div>
          <Button type="submit" className="w-full sm:w-auto">
            Send Message
          </Button>
          <p className="text-xs text-muted-foreground">
            Note: This is a demo form. Connect to Formspree, Netlify Forms, or your own backend.
          </p>
        </form>

        <aside className="space-y-6">
          <div>
            <h2 className="text-sm font-semibold text-muted-foreground">Email</h2>
            <a
              href="mailto:hello@devtoolsdigest.com"
              className="mt-1 block text-sm text-primary hover:underline"
            >
              hello@devtoolsdigest.com
            </a>
          </div>
          <div>
            <h2 className="text-sm font-semibold text-muted-foreground">Response Time</h2>
            <p className="mt-1 text-sm text-muted-foreground">
              We typically respond within 24-48 hours.
            </p>
          </div>
          <div>
            <h2 className="text-sm font-semibold text-muted-foreground">Topics</h2>
            <ul className="mt-1 space-y-1 text-sm text-muted-foreground">
              <li>Article inquiries</li>
              <li>Partnership proposals</li>
              <li>General feedback</li>
              <li>Bug reports</li>
            </ul>
          </div>
        </aside>
      </div>
    </div>
  );
}
