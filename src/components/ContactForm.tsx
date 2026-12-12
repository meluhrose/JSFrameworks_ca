"use client";

import { useState } from "react";
import { toast } from "sonner";
import { validateContactForm } from "../features/contact/validation/contactValidation";
import { useRouter } from "next/navigation";
import type {
  ContactFormData,
  ContactFormErrors,
} from "@/features/contact/types";

export default function ContactForm() {
  const router = useRouter();

  const [formData, setFormData] = useState<ContactFormData>({
    name: "",
    subject: "",
    email: "",
    message: "",
  });

  const [errors, setErrors] = useState<ContactFormErrors>({});

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const validationErrors: ContactFormErrors =
      validateContactForm(formData);

    setErrors(validationErrors);

    if (Object.keys(validationErrors).length === 0) {
      console.log(formData.message);
      toast.success("Message sent successfully!");
      router.push("/");
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="mx-auto my-8 w-full max-w-2xl px-4"
    >
      <div className="space-y-5 rounded-2xl border border-[var(--accent-main)] bg-white p-6 shadow-sm sm:p-8">
        <h2 className="mb-6 text-xl font-semibold text-[var(--text-h)]">
          Send us a message
        </h2>

        {/* Name and email */}
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
          <div className="flex flex-col gap-1">
            <label htmlFor="name" className="font-medium">
              Full Name
            </label>

            <input
              type="text"
              id="name"
              name="name"
              placeholder="Jane Doe"
              autoComplete="name"
              value={formData.name}
              onChange={(e) =>
                setFormData({ ...formData, name: e.target.value })
              }
              aria-invalid={Boolean(errors.name)}
              aria-describedby={errors.name ? "name-error" : undefined}
              required
              className="w-full"
            />

            {errors.name && (
              <p id="name-error" className="text-sm text-red-700">
                {errors.name}
              </p>
            )}
          </div>

          <div className="flex flex-col gap-1">
            <label htmlFor="email" className="font-medium">
              Email
            </label>

            <input
              type="email"
              id="email"
              name="email"
              placeholder="jane@example.com"
              autoComplete="email"
              value={formData.email}
              onChange={(e) =>
                setFormData({ ...formData, email: e.target.value })
              }
              aria-invalid={Boolean(errors.email)}
              aria-describedby={errors.email ? "email-error" : undefined}
              required
              className="w-full"
            />

            {errors.email && (
              <p id="email-error" className="text-sm text-red-700">
                {errors.email}
              </p>
            )}
          </div>
        </div>

        {/* Subject */}
        <div className="flex flex-col gap-1">
          <label htmlFor="subject" className="font-medium">
            Subject
          </label>

          <input
            type="text"
            id="subject"
            name="subject"
            placeholder="How can we help?"
            value={formData.subject}
            onChange={(e) =>
              setFormData({ ...formData, subject: e.target.value })
            }
            aria-invalid={Boolean(errors.subject)}
            aria-describedby={errors.subject ? "subject-error" : undefined}
            required
            className="w-full"
          />

          {errors.subject && (
            <p id="subject-error" className="text-sm text-red-700">
              {errors.subject}
            </p>
          )}
        </div>

        {/* Message */}
        <div className="flex flex-col gap-1">
          <label htmlFor="message" className="font-medium">
            Message
          </label>

          <textarea
            id="message"
            name="message"
            placeholder="Write your message here..."
            rows={5}
            value={formData.message}
            onChange={(e) =>
              setFormData({ ...formData, message: e.target.value })
            }
            aria-invalid={Boolean(errors.message)}
            aria-describedby={errors.message ? "message-error" : undefined}
            required
            className="w-full resize-y rounded-lg border-2 border-[var(--accent-main)] p-3"
          />

          {errors.message && (
            <p id="message-error" className="text-sm text-red-700">
              {errors.message}
            </p>
          )}
        </div>

        {/* Submit button */}
        <button type="submit" className="w-full">
          Send Message
        </button>
      </div>
    </form>
  );
}