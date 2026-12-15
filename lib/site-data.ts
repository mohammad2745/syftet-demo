export const navItems = [
  { label: 'Services', href: '#services' },
  { label: 'Industries', href: '#industries' },
  { label: 'Work', href: '#work' },
  { label: 'AI Lab', href: '#ai-lab' },
  { label: 'Company', href: '#why-syftet' },
  { label: 'Insights', href: '#process' },
] as const

export const serviceGroups = [
  {
    title: 'Build',
    links: ['Custom software', 'Web development', 'Mobile apps', 'Desktop applications'],
  },
  {
    title: 'Design & scale',
    links: ['UX/UI design', 'Enterprise integration', 'Business automation', 'AI / ML solutions'],
  },
  {
    title: 'Operate',
    links: ['Cloud & DevOps', 'Quality assurance', 'Maintenance & support'],
  },
] as const

export const clients = [
  { name: 'Daily Islam', src: '/brand/clients/daily-islam.png', href: 'https://bit.ly/40Pnf51', w: 251, h: 190 },
  { name: 'Islami Bank Bangladesh', src: '/brand/clients/islami-bank.webp', href: 'https://www.islamibankbd.com', w: 400, h: 120 },
  { name: 'PianoMe', src: '/brand/clients/pianome.png', href: 'https://piano.me/', w: 407, h: 186 },
  { name: 'inWe', src: '/brand/clients/inwe.png', href: 'https://inweapp.com/', w: 700, h: 200 },
  { name: 'Modhumoti Bank', src: '/brand/clients/modhumoti.webp', href: 'https://www.modhumotibankplc.com/', w: 400, h: 120 },
] as const

export const offices = [
  {
    country: 'Bangladesh',
    address: '4th Floor, House 512, Road 07, Avenue 03, Mirpur DOHS, Pallabi, Dhaka 1216',
  },
  { country: 'Australia', address: 'Suite 523, 368 Sussex Street, Sydney, NSW 2000' },
  { country: 'United Kingdom', address: 'Level 39, One Canada Square, Canary Wharf, London E14 5AB' },
] as const

export const techStack = [
  { group: 'Frontend', items: ['React', 'Angular', 'JavaScript', 'Bootstrap'] },
  { group: 'Backend', items: ['Ruby on Rails', 'Ruby', 'Node.js', 'PHP', 'Laravel', 'Java'] },
  { group: 'Microsoft', items: ['.NET', 'ASP.NET', 'C#'] },
  { group: 'Mobile', items: ['Android', 'Kotlin', 'Flutter', 'Dart'] },
] as const
