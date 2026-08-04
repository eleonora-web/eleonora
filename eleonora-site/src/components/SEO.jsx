import React from 'react';
import { Helmet } from 'react-helmet-async';

const SITE_NAME = 'ELEONORA';
const DEFAULT_DESCRIPTION = 'ELEONORA — სტრუქტურული ელეგანტურობა. კორსეტიანი კაბები, ტეილორინგი და დღიური ჯინსის ხაზი.';

export default function SEO({ title, description = DEFAULT_DESCRIPTION, image }) {
  const fullTitle = title ? `${title} — ${SITE_NAME}` : `${SITE_NAME} — Structured Elegance`;
  return (
    <Helmet>
      <title>{fullTitle}</title>
      <meta name="description" content={description} />
      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={description} />
      <meta property="og:type" content="website" />
      {image && <meta property="og:image" content={image} />}
    </Helmet>
  );
}
