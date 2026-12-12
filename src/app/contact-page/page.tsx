import ContactForm from "@/components/ContactForm";

export default function ContactPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-8 sm:py-12">
      <header className="mx-auto mb-8 max-w-xl text-center">
        <h1 className="mb-4">Contact Us</h1>

        <p className="leading-relaxed">
          Have a question about our products or your order?
          We'd love to hear from you. Fill out the form below
          and we'll be happy to help.
        </p>
      </header>

      <ContactForm />
    </div>
  );
}