'use client';

import { GoogleReCaptchaProvider } from 'react-google-recaptcha-v3';

const siteKey = process.env.NEXT_PUBLIC_RECAPTCHA_SITE_KEY;

// Loaded only on /contact so the rest of the site stays light.
export default function RecaptchaProvider({ children }) {
  if (!siteKey) return children;
  return (
    <GoogleReCaptchaProvider reCaptchaKey={siteKey}>
      {children}
    </GoogleReCaptchaProvider>
  );
}
