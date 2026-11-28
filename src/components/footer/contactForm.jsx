import { Send } from "lucide-react";

const fieldClassName =
  "mt-2.5 h-[3.2rem] w-full rounded-2xl border border-neutral-200 bg-neutral-100/90 px-5 text-base text-neutral-900 shadow-none outline-none transition placeholder:text-neutral-400 focus-visible:border-neutral-400 focus-visible:ring-2 focus-visible:ring-neutral-900/10";

export default function ContactForm() {
  function handleSubmit(event) {
    event.preventDefault();

    const formData = new FormData(event.currentTarget);
    const name = formData.get("name");
    const email = formData.get("email");
    const message = formData.get("message");
    const subject = encodeURIComponent(`Portfolio message from ${name}`);
    const body = encodeURIComponent(`${message}\n\nFrom: ${name}\nEmail: ${email}`);

    window.location.assign(
      `https://mail.google.com/mail/?view=cm&fs=1&to=macsavandal%40gmail.com&su=${subject}&body=${body}`,
    );
  }

  return (
    <form
      className="w-full min-w-0 rounded-3xl border border-border bg-card p-5 shadow-sm sm:p-6 lg:w-full lg:max-w-[34rem] lg:justify-self-end lg:p-8"
      onSubmit={handleSubmit}
    >
      <div className="space-y-5 sm:space-y-6">
        <label className="block text-base font-normal text-neutral-600">
          Your Name
          <input
            autoComplete="name"
            className={fieldClassName}
            name="name"
            placeholder="John Doe"
            required
          />
        </label>

        <label className="block text-base font-normal text-neutral-600">
          Your Email
          <input
            autoComplete="email"
            className={fieldClassName}
            name="email"
            placeholder="john@example.com"
            required
            type="email"
          />
        </label>

        <label className="block text-base font-normal text-neutral-600">
          Message
          <textarea
            className="mt-2.5 min-h-36 w-full resize-y rounded-2xl border border-neutral-200 bg-neutral-100/90 px-5 py-4 text-base text-neutral-900 shadow-none outline-none transition placeholder:text-neutral-400 focus-visible:border-neutral-400 focus-visible:ring-2 focus-visible:ring-neutral-900/10"
            name="message"
            placeholder="How can I help you?"
            required
            rows={5}
          />
        </label>

        <button
          className="flex min-h-[3.75rem] w-full items-center justify-center gap-3 rounded-2xl bg-black px-5 font-semibold text-white shadow-[0_8px_28px_rgba(80,40,150,0.17)] transition hover:bg-neutral-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neutral-900 focus-visible:ring-offset-2 active:scale-[0.99]"
          type="submit"
        >
          Send Message
          <Send aria-hidden="true" className="size-5" />
        </button>
      </div>
    </form>
  );
}
