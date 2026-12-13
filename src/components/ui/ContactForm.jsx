import { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { CircleAlert, CircleCheck, Send } from 'lucide-react';
import { company } from '../../data/company';
import { verticals } from '../../data/services';
import {
  MESSAGE_MAX,
  buildMailtoUrl,
  hasFormBackend,
  openMailClient,
  sendEnquiry,
  validateEnquiry,
} from '../../services/enquiry';
import Button from '../common/Button';
import { PhoneLink } from '../common/ContactLinks';
import styles from './ContactForm.module.css';

const fields = [
  [
    { name: 'name', label: 'Full name', placeholder: 'Your name', required: true, autoComplete: 'name', maxLength: 100 },
    { name: 'phone', label: 'Phone', type: 'tel', placeholder: '+91', autoComplete: 'tel', inputMode: 'tel', maxLength: 20 },
  ],
  [
    { name: 'email', label: 'Email', type: 'email', placeholder: 'you@example.com', required: true, autoComplete: 'email', maxLength: 150 },
    { name: 'location', label: 'Country / City', placeholder: 'Location', autoComplete: 'address-level2', maxLength: 100 },
  ],
];

const serviceOptions = [...verticals.map((v) => v.labels.form), 'General enquiry'];

const readForm = (form) => Object.fromEntries(new FormData(form));

/**
 * Enquiry form. Sends to the form backend configured in VITE_CONTACT_ENDPOINT;
 * without one it opens the visitor's e-mail app with the enquiry pre-filled.
 */
export default function ContactForm({ id }) {
  const formRef = useRef(null);
  const statusRef = useRef(null);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('idle'); // idle | sending | sent | mailto | error
  const [mailtoUrl, setMailtoUrl] = useState('');

  const showStatus = (next) => {
    setStatus(next);
    // Let the status panel render, then move focus to it so screen readers announce it.
    requestAnimationFrame(() => statusRef.current?.focus());
  };

  const revalidate = (event) => {
    const { name } = event.target;
    if (!errors[name]) return;
    const fieldError = validateEnquiry(readForm(formRef.current))[name];
    setErrors((prev) => ({ ...prev, [name]: fieldError }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    const form = event.currentTarget;
    const data = readForm(form);

    // Honeypot: real visitors never see or fill this field; bots usually do.
    if (data.website) {
      form.reset();
      showStatus('sent');
      return;
    }

    const found = validateEnquiry(data);
    setErrors(found);
    const firstInvalid = Object.keys(found)[0];
    if (firstInvalid) {
      const field = form.elements[firstInvalid];
      // Centre the field (with its label) rather than tucking it under the sticky header.
      field?.focus({ preventScroll: true });
      field?.scrollIntoView({ block: 'center', behavior: 'smooth' });
      return;
    }

    if (!hasFormBackend) {
      const url = buildMailtoUrl(data);
      setMailtoUrl(url);
      openMailClient(url);
      showStatus('mailto');
      return;
    }

    setStatus('sending');
    try {
      await sendEnquiry(data);
      form.reset();
      showStatus('sent');
    } catch (error) {
      console.error('Enquiry could not be sent:', error);
      setMailtoUrl(buildMailtoUrl(data));
      showStatus('error');
    }
  };

  const describedBy = (name) => (errors[name] ? `f-${name}-error` : undefined);

  return (
    <form id={id} ref={formRef} className={styles.form} onSubmit={handleSubmit} noValidate aria-labelledby={`${id}-heading`}>
      <p className="eyebrow">Enquiry form</p>
      <h2 className={styles.heading} id={`${id}-heading`}>Send us a message</h2>

      {fields.map((row) => (
        <div className={styles.row} key={row[0].name}>
          {row.map(({ name, label, type = 'text', required, ...rest }) => (
            <div key={name}>
              <label className={styles.label} htmlFor={`f-${name}`}>
                {label}
                {required && <span className={styles.required} aria-hidden="true">*</span>}
              </label>
              <input
                className={styles.input}
                id={`f-${name}`}
                name={name}
                type={type}
                required={required}
                aria-required={required || undefined}
                aria-invalid={errors[name] ? true : undefined}
                aria-describedby={describedBy(name)}
                onChange={revalidate}
                {...rest}
              />
              {errors[name] && <p className={styles.error} id={`f-${name}-error`}>{errors[name]}</p>}
            </div>
          ))}
        </div>
      ))}

      <fieldset className={styles.pills}>
        <legend className={styles.legend}>Service of interest</legend>
        <div className={styles.options}>
          {serviceOptions.map((option, i) => (
            <label className={styles.option} key={option}>
              <input type="radio" name="service" value={option} defaultChecked={i === 0} />
              <span>{option}</span>
            </label>
          ))}
        </div>
      </fieldset>

      <label className={styles.label} htmlFor="f-message">
        Message<span className={styles.required} aria-hidden="true">*</span>
      </label>
      <textarea
        className={styles.input}
        id="f-message"
        name="message"
        placeholder="Tell us about your requirement…"
        required
        aria-required="true"
        maxLength={MESSAGE_MAX}
        aria-invalid={errors.message ? true : undefined}
        aria-describedby={describedBy('message')}
        onChange={revalidate}
      />
      {errors.message && <p className={styles.error} id="f-message-error">{errors.message}</p>}

      {/* Honeypot — hidden from people and assistive tech. */}
      <div className={styles.trap} aria-hidden="true">
        <label htmlFor="f-website">Website</label>
        <input id="f-website" name="website" type="text" tabIndex={-1} autoComplete="off" />
      </div>

      <Button type="submit" block disabled={status === 'sending'} aria-busy={status === 'sending' || undefined}>
        {status === 'sending' ? 'Sending…' : <>Submit enquiry <Send size={15} aria-hidden="true" /></>}
      </Button>

      <p className={styles.note}>
        {hasFormBackend
          ? 'We’ll reply to the e-mail address you provide. '
          : `Submitting opens your e-mail app with the enquiry ready to send to ${company.email}. `}
        See our <Link to="/privacy">Privacy Policy</Link>.
      </p>

      <div ref={statusRef} tabIndex={-1} className={styles.statusWrap} aria-live="polite">
        {status === 'sent' && (
          <div className={`${styles.status} ${styles.success}`}>
            <CircleCheck size={20} aria-hidden="true" />
            <p>Thank you — your enquiry has been sent. {company.responseTime}</p>
          </div>
        )}
        {status === 'mailto' && (
          <div className={`${styles.status} ${styles.info}`}>
            <CircleCheck size={20} aria-hidden="true" />
            <p>
              Your e-mail app should now open with the enquiry ready — just press send. If nothing opened,{' '}
              <a href={mailtoUrl}>try again</a>, e-mail us at <a href={`mailto:${company.email}`}>{company.email}</a> or call{' '}
              <PhoneLink />.
            </p>
          </div>
        )}
        {status === 'error' && (
          <div className={`${styles.status} ${styles.failure}`} role="alert">
            <CircleAlert size={20} aria-hidden="true" />
            <p>
              Sorry, your enquiry couldn’t be sent just now. Please <a href={mailtoUrl}>send it by e-mail</a> instead, or
              call <PhoneLink />.
            </p>
          </div>
        )}
      </div>
    </form>
  );
}
