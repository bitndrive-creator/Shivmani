'use client';

import { useState, type FormEvent } from 'react';
import { formatPropertyPrice, type LuxuryProperty } from '@/lib/properties';

export default function PropertyEnquiryForm({ property }: { property: LuxuryProperty }) {
  const [draftOpened, setDraftOpened] = useState(false);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const subject = `Property enquiry: ${property.name}`;
    const message = [
      `Property: ${property.name}`,
      `Location: ${property.location}`,
      `Price: ${formatPropertyPrice(property.priceCrore)}`,
      '',
      `Name: ${String(form.get('name') ?? '')}`,
      `Email: ${String(form.get('email') ?? '')}`,
      `Phone: ${String(form.get('phone') ?? '') || 'Not provided'}`,
      '',
      String(form.get('message') ?? ''),
    ].join('\n');
    window.location.href = `mailto:hello@indianluxuryhouse.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(message)}`;
    setDraftOpened(true);
  };

  return <form className="property-enquiry-form" onSubmit={handleSubmit}>
    <label><span>Your name</span><input name="name" autoComplete="name" required /></label>
    <label><span>Email address</span><input name="email" type="email" autoComplete="email" required /></label>
    <label><span>Phone <small>Optional</small></span><input name="phone" type="tel" autoComplete="tel" /></label>
    <label className="enquiry-message"><span>Message</span><textarea name="message" rows={4} defaultValue={`I would like more information about ${property.name}.`} required /></label>
    <button className="market-view-button" type="submit">Open email to enquire <span>↗</span></button>
    <p className="enquiry-form-note">Your email app opens with this enquiry ready to review. It won&apos;t be sent until you choose to send it.</p>
    {draftOpened && <p className="enquiry-form-status" role="status">If your email app did not open, write to <a href="mailto:hello@indianluxuryhouse.com">hello@indianluxuryhouse.com</a> and mention {property.name}.</p>}
  </form>;
}
