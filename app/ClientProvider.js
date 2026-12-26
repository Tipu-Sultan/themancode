'use client';

import { SessionProvider } from 'next-auth/react';

// Only the session lives here. reCAPTCHA used to wrap the whole site, which
// loaded Google's script (and its cookies) on every page and hurt mobile
// performance; it now wraps just the contact form (see app/contact/page.js).
export default function ClientProvider({ children }) {
  return <SessionProvider>{children}</SessionProvider>;
}
