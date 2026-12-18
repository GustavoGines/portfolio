export const BRAND_INFO = {
  name: 'Dev4U',
  legalTagline: 'Software a medida, Sistemas Comerciales & Inteligencia Artificial',
  slogan: 'Desarrollamos para vos',
  domain: 'https://dev4u.com.ar',
  domainHost: 'dev4u.com.ar',
  location: 'Formosa, Argentina',
  coverage: 'Operación remota para toda Argentina y LATAM · Presencial en Formosa',
  founderName: 'Gustavo Alejandro Ginés',
  founderDegree: 'Técnico Universitario en Programación — UTN (FRRe · Anexo Formosa)',
  founderRole: 'Fundador & Lead Full Stack / AI Engineer',
};

export const DEV4U_SOCIALS = {
  whatsappNumber: '5493704367202',
  whatsappDisplay: '+54 9 3704 36-7202',
  whatsappUrl: 'https://wa.me/5493704367202',
  corporateEmail: 'dev4u.software@gmail.com',
  founderDirectEmail: 'ginesparker95@gmail.com',
  instagramUrl: 'https://www.instagram.com/dev4u.software/',
  instagramHandle: '@dev4u.software',
  youtubeUrl: 'https://www.youtube.com/@Dev4U.software',
  youtubeHandle: '@Dev4U.software',
  facebookUrl: 'https://www.facebook.com/profile.php?id=61596667034587',
  githubUrl: 'https://github.com/GustavoGines',
  githubHandle: '@GustavoGines',
  linkedinUrl: 'https://www.linkedin.com/in/gustavo-alejandro-gines/',
  cvPath: '/CV_Gustavo_Gines.pdf',
};

export const buildWhatsAppLink = (customMessage) => {
  const base = DEV4U_SOCIALS.whatsappUrl;
  if (!customMessage) return base;
  return `${base}?text=${encodeURIComponent(customMessage)}`;
};
