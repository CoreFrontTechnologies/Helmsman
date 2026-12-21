import React, { useState } from 'react';
import { AlertCircle, CheckCircle2, Mail } from 'lucide-react';
import { SeoHead } from '../components/SeoHead';

interface FormState {
  name: string;
  email: string;
  organisation: string;
  need: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  organisation?: string;
  need?: string;
}

export const ContactPage: React.FC = () => {
  const [form, setForm] = useState<FormState>({
    name: '',
    email: '',
    organisation: '',
    need: '',
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [checkedSuccess, setCheckedSuccess] = useState(false);

  const validate = (data: FormState): FormErrors => {
    const next: FormErrors = {};
    if (!data.name.trim()) {
      next.name = 'Please enter your name.';
    }
    if (!data.email.trim()) {
      next.email = 'Please enter your work email.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email.trim())) {
      next.email = 'Please enter a valid email address format.';
    }
    if (!data.organisation.trim()) {
      next.organisation = 'Please enter your organisation name.';
    }
    if (!data.need.trim()) {
      next.need = 'Please describe the decision or strategic challenge.';
    }
    return next;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const nextErrors = validate(form);
    setErrors(nextErrors);
    setCheckedSuccess(Object.keys(nextErrors).length === 0);
  };

  const mailtoHref = (() => {
    const subject = encodeURIComponent(
      `Helmsman strategic inquiry — ${form.organisation.trim() || 'New inquiry'}`
    );
    const body = encodeURIComponent(
      `Name: ${form.name.trim()}\nWork email: ${form.email.trim()}\nOrganisation: ${form.organisation.trim()}\n\nWhat do you need?\n${form.need.trim()}`
    );
    return `mailto:?subject=${subject}&body=${body}`;
  })();

  return (
    <>
      <SeoHead
        title="Discuss a strategic challenge — Contact — Helmsman"
        description="Tell us the decision in front of you, what you have already read, and whether anyone has been interviewed."
      />

      <section className="bg-chart-grid border-b border-border py-16 sm:py-20">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-4">
          <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-brass">
            CONTACT
          </p>
          <h1 className="font-serif text-4xl sm:text-5xl text-navy">
            Discuss a strategic challenge
          </h1>
          <p className="text-[17.5px] leading-relaxed text-ink/85 max-w-2xl">
            Tell us the decision in front of you, what you have already read, and whether anyone has been interviewed.
          </p>
        </div>
      </section>

      <section className="bg-paper py-16 sm:py-20">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Left Form */}
          <div className="lg:col-span-7 space-y-6">
            {/* Required Notice */}
            <div className="rounded-xl border border-signal/40 bg-signal/10 p-5 flex items-start gap-3">
              <AlertCircle className="w-5 h-5 text-terracotta shrink-0 mt-0.5" />
              <div className="space-y-1.5 text-[14px] text-navy">
                <p className="font-medium">
                  This form does not send email. Submitting it only checks that the fields are filled in. Nothing is delivered to an inbox.
                </p>
                <p className="text-ink/80">
                  Do not send confidential board papers through this form. It is not connected to an inbox yet.
                </p>
              </div>
            </div>

            <form
              onSubmit={handleSubmit}
              noValidate
              className="rounded-2xl border border-border bg-ivory/45 p-6 sm:p-8 space-y-5"
            >
              {/* Name */}
              <div>
                <label
                  htmlFor="contact-name"
                  className="block text-[14px] font-medium text-navy mb-1.5"
                >
                  Name <span className="text-terracotta">*</span>
                </label>
                <input
                  id="contact-name"
                  name="name"
                  type="text"
                  required
                  value={form.name}
                  onChange={(e) => {
                    setForm({ ...form, name: e.target.value });
                    if (checkedSuccess) setCheckedSuccess(false);
                  }}
                  aria-invalid={Boolean(errors.name)}
                  aria-describedby={errors.name ? 'contact-name-error' : undefined}
                  className="w-full rounded-lg border border-border bg-paper px-4 py-2.5 text-[15px] text-navy placeholder:text-slate focus:border-navy focus:outline-none"
                  placeholder="Your full name"
                />
                {errors.name && (
                  <p id="contact-name-error" className="mt-1.5 text-[13px] text-terracotta">
                    {errors.name}
                  </p>
                )}
              </div>

              {/* Work Email */}
              <div>
                <label
                  htmlFor="contact-email"
                  className="block text-[14px] font-medium text-navy mb-1.5"
                >
                  Work email <span className="text-terracotta">*</span>
                </label>
                <input
                  id="contact-email"
                  name="email"
                  type="email"
                  required
                  value={form.email}
                  onChange={(e) => {
                    setForm({ ...form, email: e.target.value });
                    if (checkedSuccess) setCheckedSuccess(false);
                  }}
                  aria-invalid={Boolean(errors.email)}
                  aria-describedby={errors.email ? 'contact-email-error' : undefined}
                  className="w-full rounded-lg border border-border bg-paper px-4 py-2.5 text-[15px] text-navy placeholder:text-slate focus:border-navy focus:outline-none"
                  placeholder="name@company.com"
                />
                {errors.email && (
                  <p id="contact-email-error" className="mt-1.5 text-[13px] text-terracotta">
                    {errors.email}
                  </p>
                )}
              </div>

              {/* Organisation */}
              <div>
                <label
                  htmlFor="contact-organisation"
                  className="block text-[14px] font-medium text-navy mb-1.5"
                >
                  Organisation <span className="text-terracotta">*</span>
                </label>
                <input
                  id="contact-organisation"
                  name="organisation"
                  type="text"
                  required
                  value={form.organisation}
                  onChange={(e) => {
                    setForm({ ...form, organisation: e.target.value });
                    if (checkedSuccess) setCheckedSuccess(false);
                  }}
                  aria-invalid={Boolean(errors.organisation)}
                  aria-describedby={
                    errors.organisation ? 'contact-organisation-error' : undefined
                  }
                  className="w-full rounded-lg border border-border bg-paper px-4 py-2.5 text-[15px] text-navy placeholder:text-slate focus:border-navy focus:outline-none"
                  placeholder="Company or team name"
                />
                {errors.organisation && (
                  <p
                    id="contact-organisation-error"
                    className="mt-1.5 text-[13px] text-terracotta"
                  >
                    {errors.organisation}
                  </p>
                )}
              </div>

              {/* What do you need? */}
              <div>
                <label
                  htmlFor="contact-need"
                  className="block text-[14px] font-medium text-navy mb-1.5"
                >
                  What do you need? <span className="text-terracotta">*</span>
                </label>
                <textarea
                  id="contact-need"
                  name="need"
                  rows={4}
                  required
                  value={form.need}
                  onChange={(e) => {
                    setForm({ ...form, need: e.target.value });
                    if (checkedSuccess) setCheckedSuccess(false);
                  }}
                  aria-invalid={Boolean(errors.need)}
                  aria-describedby={errors.need ? 'contact-need-error' : undefined}
                  className="w-full rounded-lg border border-border bg-paper px-4 py-2.5 text-[15px] text-navy placeholder:text-slate focus:border-navy focus:outline-none"
                  placeholder="State the decision in front of your team, what you have already read, and whether anyone has been interviewed."
                />
                {errors.need && (
                  <p id="contact-need-error" className="mt-1.5 text-[13px] text-terracotta">
                    {errors.need}
                  </p>
                )}
              </div>

              <div className="pt-2 flex flex-wrap items-center gap-3">
                <button
                  type="submit"
                  className="inline-flex items-center justify-center rounded-full bg-terracotta hover:bg-[#9F4620] text-paper text-[14.5px] font-medium px-6 py-3 transition-colors"
                >
                  Check message
                </button>

                <a
                  href={mailtoHref}
                  className="inline-flex items-center gap-2 rounded-full border border-border bg-paper hover:bg-ivory text-navy text-[14px] font-medium px-5 py-3 transition-colors"
                >
                  <Mail className="w-4 h-4 text-brass" />
                  Open in email client (mailto:)
                </a>
              </div>

              {checkedSuccess && (
                <div
                  role="status"
                  className="rounded-xl border border-teal/35 bg-teal/10 p-4 flex items-start gap-3 text-[14px] text-navy"
                >
                  <CheckCircle2 className="w-5 h-5 text-teal shrink-0 mt-0.5" />
                  <div className="space-y-1">
                    <p className="font-medium">
                      All required fields are filled in and valid.
                    </p>
                    <p className="text-ink/85">
                      Nothing was sent or delivered to an inbox—this check runs locally in your browser. If you would like to compose a draft in your local email application, use the “Open in email client (mailto:)” button above.
                    </p>
                  </div>
                </div>
              )}
            </form>
          </div>

          {/* Right Context Panel */}
          <div className="lg:col-span-5 space-y-6">
            <div className="rounded-2xl bg-navy text-ivory p-7 border border-ink space-y-5">
              <p className="font-mono text-[11px] uppercase tracking-wider text-brass">
                BEFORE YOU WRITE
              </p>
              <h2 className="font-serif text-2xl text-paper">
                Start with the question, not a predetermined document.
              </h2>
              <ul className="space-y-3 text-[14.5px] text-ivory/85">
                <li>1. Name the decision your team is actually facing.</li>
                <li>2. Note what desk sources you have already reviewed.</li>
                <li>3. State whether any primary interviews or surveys have been run.</li>
              </ul>
              <div className="pt-4 border-t border-white/15 text-[13px] text-slate space-y-1">
                <p className="text-ivory/80 font-medium">Nxtfluencez LLC (Helmsman)</p>
                <p>8 The Green, STE A, Dover, DE 19901, United States</p>
                <p>Company address supplied for the site, not a visitor office.</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};
