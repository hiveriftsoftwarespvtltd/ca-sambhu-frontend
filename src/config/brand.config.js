import logoImg from '@/assets/images/brand/logo.jpeg';

export const BRAND = Object.freeze({
  firmName: 'Shambhu Kumar & Co.',
  firmSubtitle: 'Chartered Accountants',
  fullTitle: 'Shambhu Kumar & Co., Chartered Accountants',
  logo: logoImg,
  logoNotice:
    'Logo asset currently uses the reference image downloaded during setup. Replace src/assets/images/brand/logo.jpeg with the official firm logo before production release.',
  domain: 'shambhukumar.co.in',
  // Replace placeholders with verified firm contact details before production launch
  email: 'admin@shambhukumar.co.in',
  phone: '',
  address: '',
  officeHours: 'Monday – Saturday, 10:00 AM – 6:30 PM IST',
  socialLinks: {
    linkedin: '',
    twitter: '',
    youtube: '',
  },
});

export default BRAND;
