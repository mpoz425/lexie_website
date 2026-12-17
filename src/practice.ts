import profile from '../content/practice.json' with { type: 'json' };

export const supervision = '/clinical-supervision-illinois/';
export const therapy = '/services/';
export const practice = {
  ...profile,
  name: `${profile.fullName}, ${profile.credentials}`,
  tel: `+1${profile.phone.replace(/\D/g, '')}`,
  // The destination for private inquiries is not an editable website field.
  email: 'lexie@martinbrownelcsw.com',
};

export const navigation = [
  { url: '/', label: 'Home' },
  { url: '/about/', label: 'About Me' },
  { url: therapy, label: 'Therapy' },
  { url: supervision, label: 'Clinical Supervision' },
  { url: '/fees-insurance/', label: 'Fees & Insurance' },
];
