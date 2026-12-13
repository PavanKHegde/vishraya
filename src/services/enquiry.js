import { CONTACT_ACCESS_KEY, CONTACT_ENDPOINT } from '../config/site';
import { company } from '../data/company';

export const MESSAGE_MAX = 2000;

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PHONE_RE = /^\+?[\d\s()-]{7,20}$/;

/** Returns `{ field: message }` for every invalid field; an empty object means valid. */
export function validateEnquiry(data) {
  const errors = {};
  if (!data.name || data.name.trim().length < 2) errors.name = 'Please enter your name.';
  if (!data.email?.trim()) errors.email = 'Please enter your e-mail address.';
  else if (!EMAIL_RE.test(data.email.trim())) errors.email = 'Please enter a valid e-mail address, e.g. you@example.com.';
  if (data.phone?.trim() && !PHONE_RE.test(data.phone.trim())) errors.phone = 'Please enter a valid phone number, e.g. +91 98765 43210.';
  if (!data.message || data.message.trim().length < 10) errors.message = 'Please tell us a little about your requirement (at least 10 characters).';
  else if (data.message.length > MESSAGE_MAX) errors.message = `Please keep your message under ${MESSAGE_MAX} characters.`;
  return errors;
}

const subjectFor = (data) => `Website enquiry: ${data.service || 'General'}`;

/** A mailto: link with the enquiry pre-filled — used when no form backend is configured. */
export function buildMailtoUrl(data) {
  const body = [
    `Name: ${data.name}`,
    `Phone: ${data.phone || '-'}`,
    `Email: ${data.email}`,
    `Location: ${data.location || '-'}`,
    `Service: ${data.service || '-'}`,
    '',
    data.message,
  ].join('\n');
  return `mailto:${company.email}?subject=${encodeURIComponent(subjectFor(data))}&body=${encodeURIComponent(body)}`;
}

/** Hands a mailto: link to the visitor's e-mail app. */
export function openMailClient(url) {
  const link = document.createElement('a');
  link.href = url;
  link.hidden = true;
  document.body.appendChild(link);
  link.click();
  link.remove();
}

export const hasFormBackend = Boolean(CONTACT_ENDPOINT);

/**
 * Sends the enquiry to the configured form backend as JSON.
 * Works with Formspree, Web3Forms and most JSON form endpoints. Throws on failure.
 */
export async function sendEnquiry(data, { timeoutMs = 15000 } = {}) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  try {
    const response = await fetch(CONTACT_ENDPOINT, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify({
        ...(CONTACT_ACCESS_KEY && { access_key: CONTACT_ACCESS_KEY }),
        subject: subjectFor(data),
        from_name: company.name,
        name: data.name.trim(),
        email: data.email.trim(),
        phone: data.phone?.trim() || '',
        location: data.location?.trim() || '',
        service: data.service || '',
        message: data.message.trim(),
      }),
      signal: controller.signal,
    });
    if (!response.ok) throw new Error(`Form service responded with ${response.status}`);
    // Some services (e.g. Web3Forms) report failures in the body with a 200 status.
    const result = await response.json().catch(() => ({}));
    if (result.success === false) throw new Error(result.message || 'Form service rejected the enquiry');
  } finally {
    clearTimeout(timer);
  }
}
