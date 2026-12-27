import './style.css'
import cv from '../sauvegarde-cv (1).json'

cv.identity.tagline = 'Production culturelle & événementielle — Stratégie, coordination et logistique.'
cv.profile = "J'applique la gestion de projet, le pilotage budgétaire et la coordination d'équipes à des festivals, lieux culturels et projets artistiques. À l'aise sur le terrain comme dans la structuration en amont, je recherche un stage à partir de mars 2027 en France ou à l'international."
cv.qualities = [
  'Pack Weezevent',
  'Pack Office 365',
  'Excel (Tableaux croisés dynamiques)',
  'R Commander',
  'Trello',
  'Canva',
  'VS Code',
]
cv.education = [
  {
    degree: 'Master 1 — Stratégie & Management International',
    institution: 'Université Paris-Saclay (92)',
    period: '2026–2028',
  },
  {
    degree: 'Double licence Économie-Gestion, spécialisée en gestion des entreprises',
    institution: 'Université Paris-Saclay (92)',
    period: '2025–2026',
  },
  {
    degree: 'Diplôme universitaire Anglais–Allemand, niveau 2',
    institution: 'Université Paris-Saclay (91)',
    period: '2023–2024',
  },
]
cv.skills = [
  { name: "Capable de m'adapter" },
  { name: 'Consciencieuse' },
  { name: 'Curieuse' },
  { name: 'Créative' },
  { name: 'Patiente' },
  { name: 'Organisée' },
  { name: 'Indépendante' },
  { name: 'Rigoureuse' },
  { name: 'Réactive' },
]
cv.projects = [
  {
    name: 'Travail de M1 — Conscious unbossing',
    description: 'Travail universitaire de M1 sur le conscious unbossing. PDF à ajouter.',
  },
  {
    name: 'Mémoire de M1',
    description: 'Mémoire de Master 1. PDF à ajouter.',
  },
  {
    name: 'CampusScope',
    description: 'Projet CampusScope. PDF à ajouter.',
  },
]
cv.experiences[0].period = 'Stage, mars 2026 à juillet 2026 (4 mois)'
cv.experiences[1].period = 'CDD saisonnier, 21, 22, 23 juillet 2023 & 18, 19, 20 juillet 2025'
cv.experiences[2].period = 'CDD saisonnier, de juin à septembre 2023'
cv.experiences.splice(1, 0, {
  role: 'Agent enquêteur',
  organization: 'Université Paris-Saclay (91)',
  period: 'CDD étudiant, janv.–avr. 2025',
  description: 'Relances en anglais auprès des diplômés, contribution à un taux de réponse supérieur à 70 % (contre environ 50 % les années précédentes) et recensement clair et structuré des réponses.',
})
cv.experiences.push({
  role: 'Conseillère de vente',
  organization: 'Cora Mode Femme (95)',
  period: 'CDD saisonnier, juill.–août 2022',
  description: 'Réassort des stocks en rayons, suivi de disponibilité et conseil client.',
})
cv.volunteering = [
  {
    role: 'Membre du bureau des arts',
    organization: 'Faculté Jean Monnet',
    period: 'Septembre 2026 actuellement',
    description: 'Chargée du pôle event du Bureau des Arts : organisation des événements de l’année du BDA (gala, carnaval et soirées culturelles). Travail en équipe avec le pôle Arts & Culture.',
  },
  {
    role: 'Prévention VHSS',
    organization: 'FESTIVAL ROCK EN SEINE',
    period: '26 - 30 Août 2026',
    description: 'Prévention VHSS : gestion stand et maraudes.',
  },
  {
    role: 'Gestion des caisses cashless',
    organization: 'YARDLAND FESTIVAL',
    period: '4,5,6 Juillet 2025',
    description: 'Gestion des caisses dédiées au rechargement cashless des festivaliers.',
  },
  {
    role: 'Accueil et gestion des flux',
    organization: 'WE LOVE GREEN / SOLIDAYS FESTIVAL',
    period: '5/6/7 Juin 2026 - 6,7,8 Juin 2025 / 27,28,29 Juin 2025',
    description: 'Accueil des festivaliers, gestion de la billetterie/ Gestion des flux aux abords des différentes files et distribution aux abords des scènes principales.',
  },
]
cv.navigation.splice(3, 0, { label: 'Bénévolat', href: '#benevolat' })
cv.ui.benevolatHeading = 'Bénévolat'
cv.ui.formationHeading = cv.ui.educationHeading
cv.ui.competencesHeading = cv.ui.skillsHeading
cv.ui.languesHeading = cv.ui.languagesHeading
cv.ui.projetsHeading = cv.ui.projectsHeading
import {
  ArrowRight,
  BriefcaseBusiness,
  CalendarDays,
  Check,
  ChartNoAxesCombined,
  Copy,
  createIcons,
  ExternalLink,
  FolderKanban,
  GraduationCap,
  House,
  Languages,
  Link,
  Mail,
  MapPin,
  Moon,
  Printer,
  QrCode,
  Sun,
  UserRound,
  X,
} from 'lucide'

const dataElement = document.querySelector('#cv-data')
const app = document.querySelector('#app')

if (!dataElement || !app) {
  throw new Error('Impossible de charger les données du CV.')
}

const themeStorageKey = 'wendy-cv-theme'
const languageStorageKey = 'wendy-cv-language'
const mailtoLink = 'mailto:wendebou@gmail.com?subject=Opportunit%C3%A9%20-%20Management%20culturel%20%2F%20Production'
const publicCvPdfUrl = 'https://wendyparissaclay.github.io/mon-cv/cv-wendy-ebouea.pdf'

const cvEn = {
  pageTitle: 'Wendy EBOUEA — Cultural Production & Event Management',
  metaDescription: 'CV of Wendy EBOUEA, cultural event production and project management.',
  ui: {
    ...cv.ui,
    skipLink: 'Skip to main content',
    navigationLabel: 'Main navigation',
    printButton: 'Print / PDF',
    themeDarkLabel: 'Dark mode',
    themeLightLabel: 'Light mode',
    switchToDark: 'Enable dark mode',
    switchToLight: 'Enable light mode',
    copyLinkButton: 'Copy link',
    copyLinkSuccess: 'Link copied',
    copyLinkError: 'Copy failed',
    copyLinkErrorMessage: 'Copy failed. Copy the address from the browser bar.',
    themeSaveError: 'The theme preference could not be saved in this browser.',
    qrCodeOpen: 'Show QR code',
    qrCodeClose: 'Hide QR code',
    qrCodeDescription: 'Scan this code to open the CV.',
    qrCodeLoading: 'Preparing QR code…',
    qrCodeReady: 'QR code ready to scan.',
    qrCodeError: 'The QR code could not be generated.',
    introLabel: 'Profile',
    introLink: 'Explore my experience',
    contactLink: 'Contact me',
    profileHeading: 'Profile',
    experienceHeading: 'Experience',
    benevolatHeading: 'Volunteering',
    formationHeading: 'Education',
    competencesHeading: 'Skills',
    languesHeading: 'Languages',
    projetsHeading: 'Projects',
    educationHeading: 'Education',
    skillsHeading: 'Skills',
    languagesHeading: 'Languages',
    projectsHeading: 'Projects',
    contactHeading: 'Contact',
    legalLink: 'Legal notice',
    availabilityLabel: 'Available from',
    mobilityLabel: 'Mobility',
    photoPlaceholder: 'Photo to add',
    emptyProjects: 'Projects can be added here.',
    contactMessage: 'Seeking an internship in cultural production.',
    contactUnavailable: 'Contact details can be added here.',
    footer: 'Online CV',
  },
  navigation: [
    { label: 'Home', href: '#accueil' },
    { label: 'Profile', href: '#profil' },
    { label: 'Experience', href: '#experiences' },
    { label: 'Volunteering', href: '#benevolat' },
    { label: 'Education', href: '#formation' },
    { label: 'Skills', href: '#competences' },
    { label: 'Languages', href: '#langues' },
    { label: 'Projects', href: '#projets' },
    { label: 'Contact', href: '#contact' },
  ],
  identity: {
    ...cv.identity,
    title: 'Cultural Event Production & Project Management',
    tagline: 'Cultural & event production — Strategy, coordination, and logistics.',
    availability: {
      from: 'March 2027',
      mobility: 'France and international',
    },
  },
  profile: 'I apply project management, budgeting, and team coordination to festivals, cultural venues, and artistic projects. Comfortable both on site and in upstream planning, I am looking for an internship starting March 2027 in France or abroad.',
  experiences: [
    { role: 'Production Assistant (Accreditation / Cashless / Invitations)', organization: 'Beauregard Festival (14)', period: 'Internship, March–July 2026 (4 months)', description: 'Configured sales points through Weezpay before the festival and monitored cashless operations. Managed ticketing with Excel and partner invitation deliveries. Prepared accreditation badges for teams, providers, suppliers, artists and exhibitors. Supported artist hospitality operations and coordinated course requests. Welcomed teams and artists on site, distributed access credentials and followed ticketing reports using cross-referenced tables.' },
    { role: 'Survey Interviewer', organization: 'Université Paris-Saclay (91)', period: 'Student fixed-term contract, Jan–Apr 2025', description: 'Followed up with graduates in English, contributing to a response rate above 70% (versus approximately 50% in previous years), and compiled responses in a clear, structured format.' },
    { role: 'Guest Services Agent', organization: 'Lollapalooza Festival (75)', period: 'Seasonal fixed-term contract, 21, 22, 23 July 2023 & 18, 19, 20 July 2025', description: 'Verified ticket validity with Weezevent scanners, managed visitor flows at entrances, worked collaboratively and resolved disputes.' },
    { role: 'Guest Services Agent', organization: 'Gardens of the Palace of Versailles (78)', period: 'Seasonal fixed-term contract, June–September 2023', description: 'Welcomed visitors warmly and provided information in English, while managing visitor flows around the train stations.' },
    { role: 'Sales Assistant', organization: 'Cora Mode Femme (95)', period: 'Seasonal fixed-term contract, Jul–Aug 2022', description: 'Restocked shop-floor shelves, monitored product availability and advised customers.' },
  ],
  volunteering: [
    { role: 'Member of the Bureau des Arts', organization: 'Jean Monnet Faculty', period: 'September 2026 – present', description: 'Events lead for the Bureau des Arts: organised BDA events throughout the year (gala, carnival and cultural evenings). Worked as part of a team with the Arts & Culture division.' },
    { role: 'VHSS prevention', organization: 'ROCK EN SEINE FESTIVAL', period: '26–30 August 2026', description: 'VHSS prevention: managed the stand and conducted outreach.' },
    { role: 'Cashless till management', organization: 'YARDLAND FESTIVAL', period: '4, 5, 6 July 2025', description: 'Managed cashless top-up tills for festival-goers.' },
    { role: 'Guest services and crowd flow management', organization: 'WE LOVE GREEN / SOLIDAYS FESTIVAL', period: '5/6/7 June 2026 - 6,7,8 June 2025 / 27,28,29 June 2025', description: 'Welcomed festival-goers, managed ticketing and visitor flows around queues, and supported distribution near the main stages.' },
  ],
  education: [
    { degree: 'Master 1 — Strategy & International Management', institution: 'Paris-Saclay University (92)', period: '2026–2028' },
    { degree: 'Double Bachelor’s degree in Economics and Management, specialising in Business Management', institution: 'Paris-Saclay University (92)', period: '2025–2026' },
    { degree: 'University Diploma in English–German, Level 2', institution: 'Paris-Saclay University (91)', period: '2023–2024' },
  ],
  skills: [
    { name: 'Adaptable' },
    { name: 'Conscientious' },
    { name: 'Curious' },
    { name: 'Creative' },
    { name: 'Patient' },
    { name: 'Organised' },
    { name: 'Independent' },
    { name: 'Rigorous' },
    { name: 'Responsive' },
  ],
  qualities: [
    'Pack Weezevent',
    'Pack Office 365',
    'Excel (Tableaux croisés dynamiques)',
    'R Commander',
    'Trello',
    'Canva',
    'VS Code',
  ],
  languages: [
    { name: 'English', level: 'Fluent (C1)' },
    { name: 'German', level: 'Intermediate (B1–B2)' },
    { name: 'Russian', level: 'Beginner (high school)' },
  ],
  projects: [
    {
      name: 'M1 project — Conscious unbossing',
      description: 'M1 academic project on conscious unbossing. PDF to be added.',
    },
    {
      name: 'M1 thesis',
      description: 'Master’s thesis. PDF to be added.',
    },
    {
      name: 'CampusScope',
      description: 'CampusScope project. PDF to be added.',
    },
  ],
  contact: cv.contact,
}
const systemTheme = window.matchMedia('(prefers-color-scheme: dark)')
let savedTheme = null
let themeStorageIssue = false

try {
  savedTheme = window.localStorage.getItem(themeStorageKey)
} catch (error) {
  themeStorageIssue = true
  console.error('Impossible de lire la préférence de thème enregistrée.', error)
}

let hasSavedTheme = savedTheme === 'light' || savedTheme === 'dark'
let currentTheme = hasSavedTheme ? savedTheme : systemTheme.matches ? 'dark' : 'light'

const applyTheme = (theme) => {
  document.documentElement.dataset.theme = theme
  document.querySelector('meta[name="theme-color"]')?.setAttribute(
    'content',
    theme === 'dark' ? '#0f172a' : '#faf8f5',
  )
}

applyTheme(currentTheme)

document.title = cv.pageTitle
document.querySelector('meta[name="description"]')?.setAttribute('content', cv.metaDescription)

const escapeHtml = (value) =>
  String(value).replace(/[&<>"']/g, (character) => ({
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#39;',
  })[character])

const lucideIcons = {
  ArrowRight,
  BriefcaseBusiness,
  CalendarDays,
  Check,
  ChartNoAxesCombined,
  Copy,
  ExternalLink,
  FolderKanban,
  GraduationCap,
  House,
  Languages,
  Link,
  Mail,
  MapPin,
  Moon,
  Printer,
  QrCode,
  Sun,
  UserRound,
  X,
}

const replaceButtonIcon = (button, name, sizeClass) => {
  const placeholder = document.createElement('i')
  placeholder.setAttribute('data-lucide', name)
  placeholder.setAttribute('aria-hidden', 'true')
  placeholder.className = sizeClass

  const currentIcon = button.querySelector('svg.lucide')
  if (currentIcon) currentIcon.replaceWith(placeholder)
  else button.prepend(placeholder)

  createIcons({ icons: lucideIcons, root: button })
}

const getShareUrl = () => {
  const href = window.location.href

  try {
    const url = new URL(href)
    url.hash = ''
    return url.href
  } catch (error) {
    const fallback = href.split('#', 1)[0]
    if (fallback) {
      console.warn('Impossible de normaliser l’URL du CV, utilisation de l’adresse brute.', error)
      return fallback
    }
    throw error
  }
}

const photo = /^data:image\/(?:jpeg|png|webp);base64,[A-Za-z0-9+/]+=*$/.test(cv.identity.photo || '')
  ? `<img class="size-28 shrink-0 rounded-md border border-white/40 object-cover shadow-sm sm:size-36" src="${escapeHtml(cv.identity.photo)}" alt="${escapeHtml(cv.identity.name)}" />`
  : `<div class="grid size-28 shrink-0 place-items-center rounded-md border border-dashed border-[#E5DFD7] bg-white/10 text-center shadow-sm sm:size-36" role="img" aria-label="${escapeHtml(cv.ui.photoPlaceholder)}"><span><span class="block text-3xl font-semibold">${escapeHtml(cv.identity.initials)}</span><span class="mt-2 block max-w-20 text-xs leading-4 text-slate-100" data-i18n="photoPlaceholder">${escapeHtml(cv.ui.photoPlaceholder)}</span></span></div>`

const safeHref = (value) => {
  if (/^#[\w-]+$/.test(value) || /^mailto:[^\s]+$/i.test(value)) return value
  if (/^https?:\/\/[^\s]+$/i.test(value)) return value
  return null
}

const sectionIcons = {
  profil: 'user-round',
  experiences: 'briefcase-business',
  benevolat: 'folder-kanban',
  formation: 'graduation-cap',
  competences: 'chart-no-axes-combined',
  langues: 'languages',
  projets: 'folder-kanban',
  contact: 'mail',
}

const navigationIcons = {
  '#accueil': 'house',
  '#profil': 'user-round',
  '#experiences': 'briefcase-business',
  '#benevolat': 'folder-kanban',
  '#formation': 'graduation-cap',
  '#competences': 'chart-no-axes-combined',
  '#langues': 'languages',
  '#projets': 'folder-kanban',
  '#contact': 'mail',
}

const sectionHeading = (id, title) =>
  `<h2 id="${id}-heading" class="mb-7 flex items-center gap-3 font-serif text-3xl font-semibold tracking-tight text-slate-950 sm:text-4xl"><i data-lucide="${sectionIcons[id]}" class="size-5 shrink-0 text-accent sm:size-6" aria-hidden="true"></i><span data-i18n="${id}Heading">${escapeHtml(title)}</span></h2>`

const experienceCards = cv.experiences.map((experience, index) => `
  <article class="rounded-md border border-slate-200 bg-white p-6 shadow-sm sm:p-8" data-reveal-item data-experience="${index}">
    <div class="mb-4 h-px w-12 bg-accent" aria-hidden="true"></div>
    <h3 class="font-serif text-xl font-semibold text-slate-950" data-experience-role>${escapeHtml(experience.role)}</h3>
    <p class="mt-1 font-medium text-accent" data-experience-org>${escapeHtml(experience.organization)}</p>
    ${experience.period ? `<p class="mt-2 text-sm text-slate-600" data-experience-period>${escapeHtml(experience.period)}</p>` : ''}
    <p class="mt-4 leading-7 text-slate-700" data-experience-description>${escapeHtml(experience.description)}</p>
  </article>
`).join('')

const volunteeringCards = cv.volunteering.map((item, index) => `
  <article class="rounded-md border border-slate-200 bg-white p-6 shadow-sm sm:p-8" data-reveal-item data-volunteering="${index}">
    <div class="mb-4 h-px w-12 bg-accent" aria-hidden="true"></div>
    <h3 class="font-serif text-xl font-semibold text-slate-950" data-volunteering-role>${escapeHtml(item.role)}</h3>
    ${item.organization ? `<p class="mt-1 font-medium text-accent" data-volunteering-org>${escapeHtml(item.organization)}</p>` : ''}
    <p class="mt-2 text-sm text-slate-600" data-volunteering-period>${escapeHtml(item.period)}</p>
    <p class="mt-4 leading-7 text-slate-700" data-volunteering-description>${escapeHtml(item.description)}</p>
  </article>
`).join('')

const educationCards = cv.education.map((item, index) => `
  <article class="rounded-md border border-slate-200 bg-white p-6 shadow-sm sm:p-8" data-reveal-item data-education="${index}">
    <h3 class="font-serif text-xl font-semibold text-slate-950" data-education-degree>${escapeHtml(item.degree)}</h3>
    ${item.period ? `<p class="mt-2 text-sm text-slate-600" data-education-period>${escapeHtml(item.period)}</p>` : ''}
    <p class="mt-2 leading-7 text-slate-700" data-education-institution>${escapeHtml(item.institution)}</p>
  </article>
`).join('')

const skillCards = cv.skills.map((skill, index) => `
  <li class="flex items-center justify-between gap-4 rounded-md border border-slate-200 bg-white p-5 shadow-sm" data-skill="${index}">
    <span class="font-medium text-slate-900" data-skill-name>${escapeHtml(skill.name)}</span>
    ${skill.level ? `<span class="shrink-0 rounded-md bg-accent/5 px-3 py-1 text-sm font-medium text-accent" data-skill-level>${escapeHtml(skill.level)}</span>` : ''}
  </li>
`).join('')

const languageCards = cv.languages.map((language) => `
  <li class="flex items-center justify-between gap-4 border-b border-slate-200 py-4 last:border-b-0" data-language="${cv.languages.indexOf(language)}">
    <span class="font-medium text-slate-900" data-language-name>${escapeHtml(language.name)}</span>
    <span class="text-sm text-slate-600" data-language-level>${escapeHtml(language.level)}</span>
  </li>
`).join('')

const projectCards = cv.projects.length
  ? cv.projects.map((project, index) => `
    <article class="rounded-md border border-slate-200 bg-white p-6 shadow-sm" data-reveal-item data-project="${index}">
      <h3 class="font-serif text-xl font-semibold text-slate-950" data-project-name>${escapeHtml(project.name)}</h3>
      <p class="mt-3 leading-7 text-slate-700" data-project-description>${escapeHtml(project.description)}</p>
    </article>
  `).join('')
  : `<p class="rounded-md border border-dashed border-slate-300 bg-white p-6 leading-7 text-slate-700" data-reveal-item data-i18n="emptyProjects">${escapeHtml(cv.ui.emptyProjects)}</p>`

const contactLinks = [
  ...(cv.contact.email && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cv.contact.email)
    ? [{ label: cv.contact.email, href: mailtoLink }]
    : []),
  ...cv.contact.links,
].map((link) => {
  const href = safeHref(link.href)
  if (!href) return ''
  const external = /^https?:\/\//i.test(href)
  const icon = href.startsWith('mailto:') ? 'mail' : external ? 'external-link' : 'link'
  return `<a class="inline-flex min-h-11 items-center justify-center gap-2 rounded-md bg-accent px-5 py-2 font-medium text-white transition-colors hover:bg-primary focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent" href="${escapeHtml(href)}"${external ? ' target="_blank" rel="noreferrer"' : ''}><i data-lucide="${icon}" class="size-4 shrink-0" aria-hidden="true"></i>${escapeHtml(link.label)}</a>`
}).join('')

const themeActionText = currentTheme === 'dark' ? cv.ui.switchToLight : cv.ui.switchToDark

app.innerHTML = `
  <div id="reading-progress" class="pointer-events-none fixed inset-x-0 top-0 z-[60] h-1 bg-slate-200 print:hidden" aria-hidden="true">
    <span class="block h-full w-full bg-accent"></span>
  </div>
  <a class="sr-only fixed left-4 top-4 z-50 rounded-lg bg-white px-4 py-3 font-semibold text-slate-950 shadow-lg focus:not-sr-only focus:outline-2 focus:outline-offset-2 focus:outline-accent" href="#main">${escapeHtml(cv.ui.skipLink)}</a>
  <header class="fixed inset-x-0 top-0 z-40 border-b border-slate-200 bg-white/95 shadow-sm backdrop-blur print:hidden">
    <div class="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-3 sm:px-6 lg:px-8">
      <a class="flex min-w-0 items-center gap-3 rounded-lg focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent" href="#accueil">
        <span class="grid size-10 shrink-0 place-items-center rounded-xl bg-primary text-sm font-bold text-white" aria-hidden="true">${escapeHtml(cv.identity.initials)}</span>
        <span class="truncate text-sm font-semibold text-slate-950 sm:text-base">${escapeHtml(cv.identity.name)}</span>
      </a>
      <div class="flex shrink-0 items-center gap-2">
        <button id="language-toggle" class="inline-flex min-h-11 shrink-0 items-center justify-center rounded-md border border-[#E5DFD7] px-3 text-sm font-semibold text-[#4A3525] transition-colors hover:bg-[#F9F7F4] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent" type="button" aria-label="Changer de langue / Change language" aria-pressed="false"><span id="language-label">FR | EN</span></button>
        <button id="theme-toggle" class="inline-flex min-h-11 shrink-0 items-center justify-center gap-2 rounded-md border border-slate-300 bg-white px-2 text-slate-800 transition-colors hover:bg-slate-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent sm:px-3" type="button" aria-label="${escapeHtml(themeActionText)}" aria-pressed="${currentTheme === 'dark'}" title="${escapeHtml(themeActionText)}"><i data-lucide="${currentTheme === 'dark' ? 'sun' : 'moon'}" class="size-5" aria-hidden="true"></i><span class="hidden text-sm font-semibold sm:inline" data-theme-visible>${escapeHtml(currentTheme === 'dark' ? cv.ui.themeLightLabel : cv.ui.themeDarkLabel)}</span></button>
        <button id="print-cv" class="inline-flex min-h-11 shrink-0 items-center gap-2 rounded-md border border-slate-300 px-4 py-2 text-sm font-semibold text-slate-800 transition-colors hover:bg-slate-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent" type="button"><i data-lucide="printer" class="size-4 shrink-0" aria-hidden="true"></i><span data-i18n="printButton">${escapeHtml(cv.ui.printButton)}</span></button>
      </div>
    </div>
    <nav class="border-t border-slate-100" aria-label="${escapeHtml(cv.ui.navigationLabel)}">
      <ul class="mx-auto flex max-w-6xl gap-1 overflow-x-auto px-3 py-2 sm:justify-center sm:px-6 lg:px-8">
        ${cv.navigation.map((item) => {
          const href = safeHref(item.href)
          return href
            ? `<li class="shrink-0"><a class="inline-flex min-h-10 items-center gap-2 rounded-md px-3 text-sm font-medium text-slate-700 transition-colors hover:bg-accent/5 hover:text-primary focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-accent" href="${escapeHtml(href)}" data-nav="${escapeHtml(href)}">${navigationIcons[href] ? `<i data-lucide="${navigationIcons[href]}" class="size-4 shrink-0" aria-hidden="true"></i>` : ''}${escapeHtml(item.label)}</a></li>`
            : ''
        }).join('')}
      </ul>
    </nav>
  </header>

  <main id="main" class="mx-auto max-w-6xl px-4 pb-16 pt-36 sm:px-6 sm:pt-32 lg:px-8">
    <section id="accueil" class="scroll-mt-36 grid items-center gap-8 rounded-md border border-[#E5DFD7] bg-primary px-6 py-8 text-white sm:grid-cols-[9rem_minmax(0,1fr)] sm:gap-10 sm:px-10 sm:py-12">
      ${photo}
      <div class="min-w-0">
        <p class="text-sm font-semibold uppercase tracking-[0.18em] text-slate-200" data-i18n="introLabel">${escapeHtml(cv.ui.introLabel)}</p>
        <h1 class="mt-3 text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl" data-hero-heading>${escapeHtml(cv.identity.name)}</h1>
        <p class="mt-3 font-serif text-xl font-medium text-slate-100 sm:text-2xl" data-hero-subtitle>${escapeHtml(cv.identity.title)}</p>
        <p class="mt-4 max-w-3xl text-base leading-7 text-slate-100 sm:text-lg sm:leading-8" data-hero-tagline>${escapeHtml(cv.identity.tagline)}</p>
        <ul class="mt-5 flex flex-wrap gap-2" aria-label="${escapeHtml(cv.ui.availabilityLabel)}">
          <li class="inline-flex items-center gap-2 rounded-md border border-white/40 bg-black/15 px-4 py-2 text-sm leading-5 text-white"><i data-lucide="calendar-days" class="size-4 shrink-0" aria-hidden="true"></i><span><span class="font-semibold" data-i18n="availabilityLabel">${escapeHtml(cv.ui.availabilityLabel)} :</span> <span data-availability-from>${escapeHtml(cv.identity.availability.from)}</span></span></li>
          <li class="inline-flex items-center gap-2 rounded-md border border-white/40 bg-black/15 px-4 py-2 text-sm leading-5 text-white"><i data-lucide="map-pin" class="size-4 shrink-0" aria-hidden="true"></i><span><span class="font-semibold" data-i18n="mobilityLabel">${escapeHtml(cv.ui.mobilityLabel)} :</span> <span data-availability-mobility>${escapeHtml(cv.identity.availability.mobility)}</span></span></li>
        </ul>
        <div class="mt-7 flex flex-wrap gap-3" data-hero-actions>
          <a class="inline-flex min-h-11 items-center justify-center gap-2 rounded-md bg-white px-5 py-2 font-semibold text-primary transition-colors hover:bg-background focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white" href="#experiences"><i data-lucide="arrow-right" class="size-4 shrink-0" aria-hidden="true"></i><span data-i18n="introLink">${escapeHtml(cv.ui.introLink)}</span></a>
          <a class="inline-flex min-h-11 items-center justify-center gap-2 rounded-md border border-white/50 px-5 py-2 font-semibold text-white transition-colors hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white" href="${mailtoLink}"><i data-lucide="mail" class="size-4 shrink-0" aria-hidden="true"></i><span data-i18n="contactLink">${escapeHtml(cv.ui.contactLink)}</span></a>
          <button id="copy-link" class="inline-flex min-h-11 items-center justify-center gap-2 rounded-md border border-white/50 bg-white/10 px-5 py-2 font-semibold text-white transition-colors hover:bg-white/20 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white print:hidden" type="button"><i data-lucide="copy" class="size-4 shrink-0" aria-hidden="true"></i><span id="copy-link-label" aria-live="polite" data-i18n="copyLinkButton">${escapeHtml(cv.ui.copyLinkButton)}</span></button>
        </div>
        <details id="share-qr" class="mt-3 w-fit print:hidden">
          <summary class="inline-flex min-h-11 cursor-pointer list-none items-center gap-2 rounded-md border border-white/50 bg-white/10 px-4 py-2 font-semibold text-white transition-colors hover:bg-white/20 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"><i data-lucide="qr-code" class="size-4 shrink-0" aria-hidden="true"></i><span data-qr-label>${escapeHtml(cv.ui.qrCodeOpen)}</span></summary>
          <div class="qr-panel mt-3 flex w-fit max-w-full flex-col items-center gap-2 rounded-md border p-3 shadow-sm">
            <div id="qr-code" class="qr-square"><span id="qr-message" class="qr-message">${escapeHtml(cv.ui.qrCodeLoading)}</span></div>
            <p class="qr-description" data-i18n="qrCodeDescription">${escapeHtml(cv.ui.qrCodeDescription)}</p>
            <span id="qr-status" class="sr-only" role="status" aria-live="polite"></span>
          </div>
        </details>
      </div>
    </section>

    <section id="profil" class="scroll-mt-36 py-14 sm:py-16" aria-labelledby="profil-heading">
      ${sectionHeading('profil', cv.ui.profileHeading)}
      <p class="max-w-4xl text-lg leading-8 text-slate-700" data-reveal-item data-profile>${escapeHtml(cv.profile)}</p>
      <ul class="mt-6 flex flex-wrap gap-2" aria-label="${escapeHtml(cv.ui.profileHeading)}">
        ${cv.qualities.map((quality, index) => `<li class="rounded-md border border-accent/30 bg-accent/5 px-4 py-2 text-sm font-medium text-accent" data-reveal-item data-quality="${index}">${escapeHtml(quality)}</li>`).join('')}
      </ul>
    </section>

    <section id="experiences" class="scroll-mt-36 border-t border-slate-200 py-14 sm:py-16" aria-labelledby="experiences-heading">
      ${sectionHeading('experiences', cv.ui.experienceHeading)}
      <div class="grid gap-4 md:grid-cols-2">${experienceCards}</div>
    </section>

    <section id="benevolat" class="scroll-mt-36 border-t border-slate-200 py-14 sm:py-16" aria-labelledby="benevolat-heading">
      ${sectionHeading('benevolat', cv.ui.benevolatHeading)}
      <div class="grid gap-4 md:grid-cols-2">${volunteeringCards}</div>
    </section>

    <section id="formation" class="scroll-mt-36 border-t border-slate-200 py-14 sm:py-16" aria-labelledby="formation-heading">
      ${sectionHeading('formation', cv.ui.educationHeading)}
      <div class="grid gap-4 md:grid-cols-2">${educationCards}</div>
    </section>

    <section id="competences" class="scroll-mt-36 border-t border-slate-200 py-14 sm:py-16" aria-labelledby="competences-heading">
      ${sectionHeading('competences', cv.ui.skillsHeading)}
      <ul class="grid gap-3 sm:grid-cols-2">${skillCards}</ul>
    </section>

    <section id="langues" class="scroll-mt-36 border-t border-slate-200 py-14 sm:py-16" aria-labelledby="langues-heading">
      ${sectionHeading('langues', cv.ui.languagesHeading)}
      <ul class="max-w-2xl rounded-md border border-slate-200 bg-white px-5 shadow-sm sm:px-7">${languageCards}</ul>
    </section>

    <section id="projets" class="scroll-mt-36 border-t border-slate-200 py-14 sm:py-16" aria-labelledby="projets-heading">
      ${sectionHeading('projets', cv.ui.projectsHeading)}
      <div class="grid gap-4 sm:grid-cols-2">${projectCards}</div>
    </section>

    <section id="contact" class="scroll-mt-36 border-t border-slate-200 py-14 sm:py-16" aria-labelledby="contact-heading">
      ${sectionHeading('contact', cv.ui.contactHeading)}
      <div class="rounded-md border border-[#E5DFD7] bg-slate-100 p-6 sm:p-8">
        <p class="text-lg font-medium text-slate-900" data-i18n="contactMessage">${escapeHtml(cv.ui.contactMessage)}</p>
        ${contactLinks
          ? `<div class="mt-5 flex flex-wrap gap-3">${contactLinks}</div>`
          : `<p class="mt-3 leading-7 text-slate-700">${escapeHtml(cv.ui.contactUnavailable)}</p>`}
      </div>
    </section>
  </main>

  <footer class="border-t border-slate-200 bg-white px-4 py-6 text-center text-sm text-slate-600">
    <p>${escapeHtml(cv.identity.name)} · <span data-i18n="footer">${escapeHtml(cv.ui.footer)}</span> · <a class="font-medium text-accent underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent" href="./mentions-legales.html" data-i18n="legalLink">${escapeHtml(cv.ui.legalLink)}</a></p>
  </footer>
  <div id="action-status" class="pointer-events-none fixed bottom-4 left-4 right-4 z-[70] mx-auto hidden w-fit max-w-lg rounded-xl bg-slate-900 px-4 py-3 text-center text-sm font-medium text-white shadow-lg print:hidden" role="status" aria-live="polite"></div>
`

createIcons({ icons: lucideIcons })

let currentLanguage = 'fr'
try {
  const savedLanguage = window.localStorage.getItem(languageStorageKey)
  if (savedLanguage === 'fr' || savedLanguage === 'en') currentLanguage = savedLanguage
} catch (error) {
  console.warn('Impossible de lire la langue enregistrée.', error)
}

const setLanguage = (language, persist = false) => {
  currentLanguage = language
  const localized = language === 'en' ? cvEn : cv
  document.documentElement.lang = language
  document.title = localized.pageTitle
  document.querySelector('meta[name="description"]')?.setAttribute('content', localized.metaDescription)

  document.querySelectorAll('[data-i18n]').forEach((element) => {
    const key = element.dataset.i18n
    if (localized.ui[key] !== undefined) element.textContent = localized.ui[key]
  })

  document.querySelector('[data-hero-subtitle]').textContent = localized.identity.title
  document.querySelector('[data-hero-tagline]').textContent = localized.identity.tagline
  document.querySelector('[data-availability-from]').textContent = localized.identity.availability.from
  document.querySelector('[data-availability-mobility]').textContent = localized.identity.availability.mobility
  document.querySelector('[data-profile]').textContent = localized.profile
  const qrLabel = document.querySelector('[data-qr-label]')
  if (qrLabel) qrLabel.textContent = document.querySelector('#share-qr').open
    ? localized.ui.qrCodeClose
    : localized.ui.qrCodeOpen

  document.querySelectorAll('[data-nav]').forEach((element) => {
    const item = localized.navigation.find((entry) => entry.href === element.dataset.nav)
    if (item) element.lastChild.textContent = item.label
  })

  document.querySelectorAll('[data-quality]').forEach((element) => {
    const quality = localized.qualities[Number(element.dataset.quality)]
    if (quality) element.textContent = quality
  })
  document.querySelectorAll('[data-experience]').forEach((element) => {
    const experience = localized.experiences[Number(element.dataset.experience)]
    if (!experience) return
    element.querySelector('[data-experience-role]').textContent = experience.role
    element.querySelector('[data-experience-org]').textContent = experience.organization
    const period = element.querySelector('[data-experience-period]')
    if (period && experience.period) period.textContent = experience.period
    element.querySelector('[data-experience-description]').textContent = experience.description
  })
  document.querySelectorAll('[data-volunteering]').forEach((element) => {
    const item = localized.volunteering[Number(element.dataset.volunteering)]
    if (!item) return
    element.querySelector('[data-volunteering-role]').textContent = item.role
    const organization = element.querySelector('[data-volunteering-org]')
    if (organization && item.organization) organization.textContent = item.organization
    element.querySelector('[data-volunteering-period]').textContent = item.period
    element.querySelector('[data-volunteering-description]').textContent = item.description
  })
  document.querySelectorAll('[data-education]').forEach((element) => {
    const item = localized.education[Number(element.dataset.education)]
    if (!item) return
    element.querySelector('[data-education-degree]').textContent = item.degree
    element.querySelector('[data-education-institution]').textContent = item.institution
    const period = element.querySelector('[data-education-period]')
    if (period && item.period) period.textContent = item.period
  })
  document.querySelectorAll('[data-project]').forEach((element) => {
    const project = localized.projects[Number(element.dataset.project)]
    if (!project) return
    element.querySelector('[data-project-name]').textContent = project.name
    element.querySelector('[data-project-description]').textContent = project.description
  })
  document.querySelectorAll('[data-skill]').forEach((element) => {
    const skill = localized.skills[Number(element.dataset.skill)]
    if (!skill) return
    element.querySelector('[data-skill-name]').textContent = skill.name
    const level = element.querySelector('[data-skill-level]')
    if (level && skill.level) level.textContent = skill.level
  })
  document.querySelectorAll('[data-language]').forEach((element) => {
    const item = localized.languages[Number(element.dataset.language)]
    if (!item) return
    element.querySelector('[data-language-name]').textContent = item.name
    element.querySelector('[data-language-level]').textContent = item.level
  })

  const languageButton = document.querySelector('#language-toggle')
  languageButton.setAttribute('aria-pressed', String(language === 'en'))
  document.querySelector('#language-label').textContent = language === 'en' ? 'EN | FR' : 'FR | EN'

  updateThemeButton()
  if (persist) {
    try {
      window.localStorage.setItem(languageStorageKey, language)
    } catch (error) {
      console.warn('Impossible d’enregistrer la langue.', error)
    }
  }
}

document.querySelector('#language-toggle').addEventListener('click', () => {
  setLanguage(currentLanguage === 'fr' ? 'en' : 'fr', true)
})

const actionStatus = document.querySelector('#action-status')
let actionStatusTimer = 0

const showActionFeedback = (message) => {
  actionStatus.textContent = message
  actionStatus.classList.remove('hidden')
  window.clearTimeout(actionStatusTimer)
  actionStatusTimer = window.setTimeout(() => actionStatus.classList.add('hidden'), 4000)
}

const updateThemeButton = () => {
  const button = document.querySelector('#theme-toggle')
  const localized = currentLanguage === 'en' ? cvEn : cv
  const actionText = currentTheme === 'dark' ? localized.ui.switchToLight : localized.ui.switchToDark
  const visibleText = currentTheme === 'dark' ? localized.ui.themeLightLabel : localized.ui.themeDarkLabel
  button.setAttribute('aria-label', actionText)
  button.setAttribute('aria-pressed', String(currentTheme === 'dark'))
  button.title = actionText
  button.querySelector('[data-theme-visible]').textContent = visibleText
  replaceButtonIcon(button, currentTheme === 'dark' ? 'sun' : 'moon', 'size-5')
}

const setTheme = (theme, persist = false) => {
  currentTheme = theme
  applyTheme(theme)
  updateThemeButton()

  if (!persist) return

  hasSavedTheme = true
  try {
    window.localStorage.setItem(themeStorageKey, theme)
    themeStorageIssue = false
  } catch (error) {
    themeStorageIssue = true
    console.error('Impossible d’enregistrer la préférence de thème.', error)
    showActionFeedback(cv.ui.themeSaveError)
  }
}

if (currentLanguage === 'en') setLanguage('en')

document.querySelector('#theme-toggle').addEventListener('click', () => {
  setTheme(currentTheme === 'dark' ? 'light' : 'dark', true)
})

systemTheme.addEventListener('change', (event) => {
  if (!hasSavedTheme) setTheme(event.matches ? 'dark' : 'light')
})

if (themeStorageIssue) showActionFeedback(cv.ui.themeSaveError)

document.querySelector('#print-cv').addEventListener('click', () => {
  window.open('./cv-wendy-ebouea.pdf', '_blank', 'noopener')
})

const copyTextToClipboard = async (text) => {
  if (navigator.clipboard && window.isSecureContext) {
    try {
      await navigator.clipboard.writeText(text)
      return
    } catch (error) {
      console.warn('La copie via Clipboard API a échoué, essai de la méthode de secours.', error)
    }
  }

  const input = document.createElement('textarea')
  input.value = text
  input.setAttribute('readonly', '')
  input.style.position = 'fixed'
  input.style.top = '0'
  input.style.left = '-9999px'
  document.body.append(input)

  let copied = false
  try {
    input.select()
    copied = document.execCommand('copy')
  } finally {
    input.remove()
  }

  if (!copied) throw new Error('Le navigateur a refusé la copie du lien.')
}

const copyButton = document.querySelector('#copy-link')
const copyButtonLabel = document.querySelector('#copy-link-label')
let copyResetTimer = 0

copyButton.addEventListener('click', async () => {
  try {
    await copyTextToClipboard(getShareUrl())
    copyButtonLabel.textContent = cv.ui.copyLinkSuccess
    replaceButtonIcon(copyButton, 'check', 'size-4 shrink-0')
  } catch (error) {
    console.error('Impossible de copier le lien du CV.', error)
    copyButtonLabel.textContent = cv.ui.copyLinkError
    replaceButtonIcon(copyButton, 'x', 'size-4 shrink-0')
    showActionFeedback(cv.ui.copyLinkErrorMessage)
  }

  window.clearTimeout(copyResetTimer)
  copyResetTimer = window.setTimeout(() => {
    copyButtonLabel.textContent = cv.ui.copyLinkButton
    replaceButtonIcon(copyButton, 'copy', 'size-4 shrink-0')
  }, 2200)
})

const qrDisclosure = document.querySelector('#share-qr')
const qrCode = document.querySelector('#qr-code')
const qrMessage = document.querySelector('#qr-message')
const qrStatus = document.querySelector('#qr-status')
let generatedQrUrl = ''
let qrGenerationId = 0

const renderQrCode = (qr) => {
  const namespace = 'http://www.w3.org/2000/svg'
  const localized = currentLanguage === 'en' ? cvEn : cv
  const moduleCount = qr.getModuleCount()
  const quietZone = 4
  const dimension = moduleCount + quietZone * 2
  const svg = document.createElementNS(namespace, 'svg')
  svg.setAttribute('class', 'qr-svg')
  svg.setAttribute('viewBox', `0 0 ${dimension} ${dimension}`)
  svg.setAttribute('role', 'img')
  svg.setAttribute('aria-label', localized.ui.qrCodeDescription)
  svg.setAttribute('focusable', 'false')
  svg.setAttribute('shape-rendering', 'crispEdges')

  const background = document.createElementNS(namespace, 'rect')
  background.setAttribute('width', String(dimension))
  background.setAttribute('height', String(dimension))
  background.setAttribute('fill', '#ffffff')
  svg.append(background)

  const modules = []
  for (let row = 0; row < moduleCount; row += 1) {
    for (let column = 0; column < moduleCount; column += 1) {
      if (qr.isDark(row, column)) {
        modules.push(`M${column + quietZone} ${row + quietZone}h1v1h-1z`)
      }
    }
  }

  const foreground = document.createElementNS(namespace, 'path')
  foreground.setAttribute('d', modules.join(''))
  foreground.setAttribute('fill', '#0f172a')
  svg.append(foreground)
  qrCode.replaceChildren(svg)
}

qrDisclosure.addEventListener('toggle', async () => {
  const requestId = ++qrGenerationId
  const qrLabel = qrDisclosure.querySelector('[data-qr-label]')
  const localized = currentLanguage === 'en' ? cvEn : cv
  qrLabel.textContent = qrDisclosure.open ? localized.ui.qrCodeClose : localized.ui.qrCodeOpen
  if (!qrDisclosure.open) return

  try {
    const url = publicCvPdfUrl
    if (url === generatedQrUrl && qrCode.querySelector('svg')) return

    qrMessage.textContent = cv.ui.qrCodeLoading
    qrMessage.classList.remove('qr-error')
    qrCode.replaceChildren(qrMessage)
    qrStatus.textContent = cv.ui.qrCodeLoading

    const { default: createQrCode } = await import('qrcode-generator')
    if (!qrDisclosure.open || requestId !== qrGenerationId) return

    const qr = createQrCode(0, 'M')
    qr.addData(url, 'Byte')
    qr.make()
    renderQrCode(qr)
    generatedQrUrl = url
    qrStatus.textContent = cv.ui.qrCodeReady
  } catch (error) {
    if (!qrDisclosure.open || requestId !== qrGenerationId) return
    console.error('Impossible de générer le QR code du CV.', error)
    qrMessage.textContent = cv.ui.qrCodeError
    qrMessage.classList.add('qr-error')
    qrCode.replaceChildren(qrMessage)
    qrStatus.textContent = cv.ui.qrCodeError
  }
})

const setupAnimations = async () => {
  const [{ gsap }, { ScrollTrigger }] = await Promise.all([
    import('gsap'),
    import('gsap/ScrollTrigger'),
  ])

  gsap.registerPlugin(ScrollTrigger)

  const motion = gsap.matchMedia()
  motion.add(
    {
      reduceMotion: '(prefers-reduced-motion: reduce)',
      allowMotion: '(prefers-reduced-motion: no-preference)',
    },
    ({ conditions }) => {
      const progressFill = document.querySelector('#reading-progress > span')
      const updateProgress = (progress) => {
        const clampedProgress = Math.min(1, Math.max(0, progress))
        progressFill.style.transform = `scaleX(${clampedProgress})`
      }

      ScrollTrigger.create({
        trigger: document.documentElement,
        start: 0,
        end: 'max',
        onUpdate: ({ progress }) => updateProgress(progress),
      })
      updateProgress(
        ScrollTrigger.maxScroll(window)
          ? window.scrollY / ScrollTrigger.maxScroll(window)
          : 0,
      )

      if (!conditions.allowMotion || conditions.reduceMotion) return

      const heroTargets = [
        document.querySelector('[data-hero-heading]'),
        document.querySelector('[data-hero-subtitle]'),
        ...document.querySelectorAll('[data-hero-actions] > a, [data-hero-actions] > button'),
      ].filter(Boolean)

      gsap.from(heroTargets, {
        autoAlpha: 0,
        y: 12,
        duration: 0.5,
        stagger: 0.1,
        ease: 'power2.out',
        clearProps: 'opacity,visibility,transform',
      })

      document.querySelectorAll('#profil, #experiences, #benevolat, #formation, #projets').forEach((section) => {
        const targets = section.querySelectorAll('[data-reveal-item]')
        if (!targets.length) return

        gsap.fromTo(
          targets,
          { autoAlpha: 0, y: 12 },
          {
            autoAlpha: 1,
            y: 0,
            duration: 0.45,
            stagger: 0.08,
            ease: 'power2.out',
            immediateRender: false,
            clearProps: 'opacity,visibility,transform',
            scrollTrigger: {
              trigger: section,
              start: 'top 82%',
              once: true,
            },
          },
        )
      })
    },
  )
}

setupAnimations().catch((error) => {
  console.error('Impossible d’initialiser les animations du CV.', error)
})
