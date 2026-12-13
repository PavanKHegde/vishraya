import { company, fullAddress } from './company.js';

/**
 * Privacy Policy and Terms of Use.
 * Plain-language baseline texts — have them reviewed by your legal adviser
 * before relying on them, and update `updated` whenever the wording changes.
 */
export const legalPages = {
  privacy: {
    path: '/privacy',
    title: 'Privacy Policy',
    meta: {
      title: 'Privacy Policy | Vishraya Global Ventures',
      description: `How ${company.legalName} collects, uses and protects the personal data you share with us.`,
    },
    updated: '13 December 2026',
    intro: `${company.legalName} (“Vishraya”, “we”, “us”) respects your privacy. This policy explains what personal data we collect through this website and how we use it, in line with India’s Digital Personal Data Protection Act, 2023 and other applicable laws.`,
    sections: [
      {
        heading: 'Information we collect',
        paragraphs: [
          'We only collect the information you choose to give us — for example when you send an enquiry through our contact form, e-mail us, call us or message us on WhatsApp.',
        ],
        list: [
          'Contact details: name, e-mail address, phone number, and city or country.',
          'Enquiry details: the service you are interested in and the message you send.',
          'Basic technical data that web servers record automatically, such as IP address, browser type and pages visited, used for security and to keep the site running.',
        ],
      },
      {
        heading: 'How we use your information',
        list: [
          'To respond to your enquiry and provide the services you request.',
          'To prepare quotes, proposals, agreements and invoices.',
          'To meet legal, tax and regulatory obligations.',
          'To protect this website and our business against fraud and misuse.',
        ],
        paragraphs: ['We do not sell your personal data, and we do not use it for unrelated marketing without your consent.'],
      },
      {
        heading: 'Sharing your information',
        paragraphs: [
          'Your data is shared only with Vishraya team members who need it to handle your request, and with trusted service providers — such as e-mail, hosting and form-processing services — that process it on our behalf under confidentiality obligations. We may also disclose data where required by law or by a lawful order of a government authority.',
        ],
      },
      {
        heading: 'Cookies',
        paragraphs: [
          'This website does not use advertising or tracking cookies. Our hosting and font providers may set technical cookies or record standard server logs needed to deliver the site securely.',
        ],
      },
      {
        heading: 'How long we keep data',
        paragraphs: [
          'We keep enquiry data for as long as needed to respond to you and to maintain our business relationship, and afterwards only as long as required by law (for example, for accounting or tax records).',
        ],
      },
      {
        heading: 'Your rights',
        paragraphs: [
          `You may ask us to access, correct, update or erase the personal data we hold about you, or withdraw any consent you have given. To do so, write to ${company.email}. We will respond within a reasonable time and as required by law.`,
        ],
      },
      {
        heading: 'Security',
        paragraphs: [
          'We use reasonable technical and organisational measures to protect your data, including encrypted (HTTPS) connections to this website. No method of transmission over the internet is completely secure, however, so we cannot guarantee absolute security.',
        ],
      },
      {
        heading: 'Changes to this policy',
        paragraphs: ['We may update this policy from time to time. The date at the top of this page shows when it was last revised.'],
      },
      {
        heading: 'Contact us',
        paragraphs: [`For any privacy question or grievance, contact: ${company.legalName}, ${fullAddress}. E-mail: ${company.email}. Phone: ${company.phone.display}.`],
      },
    ],
  },

  terms: {
    path: '/terms',
    title: 'Terms of Use',
    meta: {
      title: 'Terms of Use | Vishraya Global Ventures',
      description: `The terms that apply when you use the ${company.name} website.`,
    },
    updated: '13 December 2026',
    intro: `These terms govern your use of this website, operated by ${company.legalName}. By using the website you agree to them. If you do not agree, please do not use the site.`,
    sections: [
      {
        heading: 'About this website',
        paragraphs: [
          'This website provides general information about Vishraya and its business verticals: business, finance and consulting; real estate; software and technology; fashion and apparel; and commercial crop trade.',
        ],
      },
      {
        heading: 'No professional advice or offer',
        paragraphs: [
          'Content on this website is for general information only. It is not financial, legal, tax, investment or property advice, and it is not an offer to buy, sell or supply any product, property or service. Any engagement is governed only by a separate written agreement, quotation or invoice.',
        ],
      },
      {
        heading: 'Accuracy of information',
        paragraphs: [
          'We work to keep information accurate and current, but we do not guarantee that it is complete or free from errors. Descriptions, availability and prices of products, properties and services may change without notice.',
        ],
      },
      {
        heading: 'Intellectual property',
        paragraphs: [
          `The Vishraya name, eagle emblem, logo, text, graphics and design of this website belong to ${company.legalName} or its licensors. You may view and print pages for personal, non-commercial use. Any other copying, reproduction or use requires our written permission.`,
        ],
      },
      {
        heading: 'Acceptable use',
        list: [
          'Do not use the website for any unlawful purpose.',
          'Do not attempt to gain unauthorised access to the website or its systems, or interfere with how it works.',
          'Do not submit false information, spam or harmful content through our forms.',
        ],
      },
      {
        heading: 'Third-party links',
        paragraphs: [
          'The website may link to third-party sites and services such as maps, e-mail or WhatsApp. We are not responsible for their content or privacy practices.',
        ],
      },
      {
        heading: 'Limitation of liability',
        paragraphs: [
          'To the fullest extent permitted by law, Vishraya is not liable for any loss or damage arising from the use of, or reliance on, this website or its content.',
        ],
      },
      {
        heading: 'Governing law',
        paragraphs: ['These terms are governed by the laws of India. The courts at Bengaluru, Karnataka have exclusive jurisdiction.'],
      },
      {
        heading: 'Contact us',
        paragraphs: [`Questions about these terms can be sent to ${company.email}.`],
      },
    ],
  },
};
