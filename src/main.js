import './style.css'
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

const cv = JSON.parse(dataElement.textContent)

const themeStorageKey = 'wendy-cv-theme'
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
  ? `<img class="size-28 shrink-0 rounded-2xl border-2 border-white/40 object-cover shadow-xl sm:size-36" src="${escapeHtml(cv.identity.photo)}" alt="${escapeHtml(cv.identity.name)}" />`
  : `<div class="grid size-28 shrink-0 place-items-center rounded-2xl border-2 border-dashed border-white/50 bg-white/10 text-center shadow-xl sm:size-36" role="img" aria-label="${escapeHtml(cv.ui.photoPlaceholder)}"><span><span class="block text-3xl font-semibold">${escapeHtml(cv.identity.initials)}</span><span class="mt-2 block max-w-20 text-xs leading-4 text-slate-100">${escapeHtml(cv.ui.photoPlaceholder)}</span></span></div>`

const safeHref = (value) => {
  if (/^#[\w-]+$/.test(value) || /^mailto:[^\s@]+@[^\s@]+$/.test(value)) return value
  if (/^https?:\/\/[^\s]+$/i.test(value)) return value
  return null
}

const sectionIcons = {
  profil: 'user-round',
  experiences: 'briefcase-business',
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
  '#formation': 'graduation-cap',
  '#competences': 'chart-no-axes-combined',
  '#langues': 'languages',
  '#projets': 'folder-kanban',
  '#contact': 'mail',
}

const sectionHeading = (id, title) =>
  `<h2 id="${id}-heading" class="mb-7 flex items-center gap-3 text-2xl font-semibold tracking-tight text-slate-950 sm:text-3xl"><i data-lucide="${sectionIcons[id]}" class="size-5 shrink-0 text-accent sm:size-6" aria-hidden="true"></i>${escapeHtml(title)}</h2>`

const experienceCards = cv.experiences.map((experience) => `
  <article class="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8" data-reveal-item>
    <div class="mb-4 h-1 w-12 rounded-full bg-accent" aria-hidden="true"></div>
    <h3 class="text-lg font-semibold text-slate-950">${escapeHtml(experience.role)}</h3>
    <p class="mt-1 font-medium text-accent">${escapeHtml(experience.organization)}</p>
    <p class="mt-4 leading-7 text-slate-700">${escapeHtml(experience.description)}</p>
  </article>
`).join('')

const educationCards = cv.education.map((item) => `
  <article class="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8" data-reveal-item>
    <h3 class="text-lg font-semibold text-slate-950">${escapeHtml(item.degree)}</h3>
    <p class="mt-2 leading-7 text-slate-700">${escapeHtml(item.institution)}</p>
  </article>
`).join('')

const skillCards = cv.skills.map((skill) => `
  <li class="flex items-center justify-between gap-4 rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
    <span class="font-medium text-slate-900">${escapeHtml(skill.name)}</span>
    <span class="shrink-0 rounded-full bg-accent/5 px-3 py-1 text-sm font-medium text-accent">${escapeHtml(skill.level)}</span>
  </li>
`).join('')

const languageCards = cv.languages.map((language) => `
  <li class="flex items-center justify-between gap-4 border-b border-slate-200 py-4 last:border-b-0">
    <span class="font-medium text-slate-900">${escapeHtml(language.name)}</span>
    <span class="text-sm text-slate-600">${escapeHtml(language.level)}</span>
  </li>
`).join('')

const projectCards = cv.projects.length
  ? cv.projects.map((project) => `
    <article class="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm" data-reveal-item>
      <h3 class="font-semibold text-slate-950">${escapeHtml(project.name)}</h3>
      <p class="mt-3 leading-7 text-slate-700">${escapeHtml(project.description)}</p>
    </article>
  `).join('')
  : `<p class="rounded-2xl border border-dashed border-slate-300 bg-white p-6 leading-7 text-slate-700" data-reveal-item>${escapeHtml(cv.ui.emptyProjects)}</p>`

const contactLinks = [
  ...(cv.contact.email && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cv.contact.email)
    ? [{ label: cv.contact.email, href: `mailto:${cv.contact.email}` }]
    : []),
  ...cv.contact.links,
].map((link) => {
  const href = safeHref(link.href)
  if (!href) return ''
  const external = /^https?:\/\//i.test(href)
  const icon = href.startsWith('mailto:') ? 'mail' : external ? 'external-link' : 'link'
  return `<a class="inline-flex min-h-11 items-center justify-center gap-2 rounded-full bg-accent px-5 py-2 font-medium text-white transition-colors hover:bg-primary focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent" href="${escapeHtml(href)}"${external ? ' target="_blank" rel="noreferrer"' : ''}><i data-lucide="${icon}" class="size-4 shrink-0" aria-hidden="true"></i>${escapeHtml(link.label)}</a>`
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
        <button id="theme-toggle" class="inline-flex min-h-11 shrink-0 items-center justify-center gap-2 rounded-full border border-slate-300 bg-white px-2 text-slate-800 transition-colors hover:bg-slate-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent sm:px-3" type="button" aria-label="${escapeHtml(themeActionText)}" aria-pressed="${currentTheme === 'dark'}" title="${escapeHtml(themeActionText)}"><i data-lucide="${currentTheme === 'dark' ? 'sun' : 'moon'}" class="size-5" aria-hidden="true"></i><span class="hidden text-sm font-semibold sm:inline" data-theme-visible>${escapeHtml(currentTheme === 'dark' ? cv.ui.themeLightLabel : cv.ui.themeDarkLabel)}</span></button>
        <button id="print-cv" class="inline-flex min-h-11 shrink-0 items-center gap-2 rounded-full border border-slate-300 px-4 py-2 text-sm font-semibold text-slate-800 transition-colors hover:bg-slate-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent" type="button"><i data-lucide="printer" class="size-4 shrink-0" aria-hidden="true"></i>${escapeHtml(cv.ui.printButton)}</button>
      </div>
    </div>
    <nav class="border-t border-slate-100" aria-label="${escapeHtml(cv.ui.navigationLabel)}">
      <ul class="mx-auto flex max-w-6xl gap-1 overflow-x-auto px-3 py-2 sm:justify-center sm:px-6 lg:px-8">
        ${cv.navigation.map((item) => {
          const href = safeHref(item.href)
          return href
            ? `<li class="shrink-0"><a class="inline-flex min-h-10 items-center gap-2 rounded-full px-3 text-sm font-medium text-slate-700 transition-colors hover:bg-accent/5 hover:text-primary focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-accent" href="${escapeHtml(href)}">${navigationIcons[href] ? `<i data-lucide="${navigationIcons[href]}" class="size-4 shrink-0" aria-hidden="true"></i>` : ''}${escapeHtml(item.label)}</a></li>`
            : ''
        }).join('')}
      </ul>
    </nav>
  </header>

  <main id="main" class="mx-auto max-w-6xl px-4 pb-16 pt-36 sm:px-6 sm:pt-32 lg:px-8">
    <section id="accueil" class="scroll-mt-36 grid items-center gap-6 rounded-3xl bg-primary px-6 py-8 text-white sm:grid-cols-[9rem_minmax(0,1fr)] sm:gap-9 sm:px-10 sm:py-12">
      ${photo}
      <div class="min-w-0">
        <p class="text-sm font-semibold uppercase tracking-[0.18em] text-slate-200">${escapeHtml(cv.ui.introLabel)}</p>
        <h1 class="mt-3 text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl" data-hero-heading>${escapeHtml(cv.identity.name)}</h1>
        <p class="mt-3 text-xl font-medium text-slate-100 sm:text-2xl" data-hero-subtitle>${escapeHtml(cv.identity.title)}</p>
        <p class="mt-4 max-w-3xl text-base leading-7 text-slate-100 sm:text-lg sm:leading-8">${escapeHtml(cv.identity.tagline)}</p>
        <ul class="mt-5 flex flex-wrap gap-2" aria-label="${escapeHtml(cv.ui.availabilityLabel)}">
          <li class="inline-flex items-center gap-2 rounded-full border border-white/40 bg-black/15 px-4 py-2 text-sm leading-5 text-white"><i data-lucide="calendar-days" class="size-4 shrink-0" aria-hidden="true"></i><span><span class="font-semibold">${escapeHtml(cv.ui.availabilityLabel)} :</span> ${escapeHtml(cv.identity.availability.from)}</span></li>
          <li class="inline-flex items-center gap-2 rounded-full border border-white/40 bg-black/15 px-4 py-2 text-sm leading-5 text-white"><i data-lucide="map-pin" class="size-4 shrink-0" aria-hidden="true"></i><span><span class="font-semibold">${escapeHtml(cv.ui.mobilityLabel)} :</span> ${escapeHtml(cv.identity.availability.mobility)}</span></li>
        </ul>
        <div class="mt-7 flex flex-wrap gap-3" data-hero-actions>
          <a class="inline-flex min-h-11 items-center justify-center gap-2 rounded-full bg-white px-5 py-2 font-semibold text-primary transition-colors hover:bg-background focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white" href="#experiences"><i data-lucide="arrow-right" class="size-4 shrink-0" aria-hidden="true"></i>${escapeHtml(cv.ui.introLink)}</a>
          <a class="inline-flex min-h-11 items-center justify-center gap-2 rounded-full border border-white/50 px-5 py-2 font-semibold text-white transition-colors hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white" href="#contact"><i data-lucide="mail" class="size-4 shrink-0" aria-hidden="true"></i>${escapeHtml(cv.ui.contactLink)}</a>
          <button id="copy-link" class="inline-flex min-h-11 items-center justify-center gap-2 rounded-full border border-white/50 bg-white/10 px-5 py-2 font-semibold text-white transition-colors hover:bg-white/20 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white print:hidden" type="button"><i data-lucide="copy" class="size-4 shrink-0" aria-hidden="true"></i><span id="copy-link-label" aria-live="polite">${escapeHtml(cv.ui.copyLinkButton)}</span></button>
        </div>
        <details id="share-qr" class="mt-3 w-fit print:hidden">
          <summary class="inline-flex min-h-11 cursor-pointer list-none items-center gap-2 rounded-full border border-white/50 bg-white/10 px-4 py-2 font-semibold text-white transition-colors hover:bg-white/20 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"><i data-lucide="qr-code" class="size-4 shrink-0" aria-hidden="true"></i><span data-qr-label>${escapeHtml(cv.ui.qrCodeOpen)}</span></summary>
          <div class="qr-panel mt-3 flex w-fit max-w-full flex-col items-center gap-2 rounded-2xl border p-3 shadow-lg">
            <div id="qr-code" class="qr-square"><span id="qr-message" class="qr-message">${escapeHtml(cv.ui.qrCodeLoading)}</span></div>
            <p class="qr-description">${escapeHtml(cv.ui.qrCodeDescription)}</p>
            <span id="qr-status" class="sr-only" role="status" aria-live="polite"></span>
          </div>
        </details>
      </div>
    </section>

    <section id="profil" class="scroll-mt-36 py-14 sm:py-16" aria-labelledby="profil-heading">
      ${sectionHeading('profil', cv.ui.profileHeading)}
      <p class="max-w-4xl text-lg leading-8 text-slate-700" data-reveal-item>${escapeHtml(cv.profile)}</p>
      <ul class="mt-6 flex flex-wrap gap-2" aria-label="${escapeHtml(cv.ui.profileHeading)}">
        ${cv.qualities.map((quality) => `<li class="rounded-full border border-accent/30 bg-accent/5 px-4 py-2 text-sm font-medium text-accent" data-reveal-item>${escapeHtml(quality)}</li>`).join('')}
      </ul>
    </section>

    <section id="experiences" class="scroll-mt-36 border-t border-slate-200 py-14 sm:py-16" aria-labelledby="experiences-heading">
      ${sectionHeading('experiences', cv.ui.experienceHeading)}
      <div class="grid gap-4 md:grid-cols-2">${experienceCards}</div>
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
      <ul class="max-w-2xl rounded-2xl border border-slate-200 bg-white px-5 shadow-sm sm:px-7">${languageCards}</ul>
    </section>

    <section id="projets" class="scroll-mt-36 border-t border-slate-200 py-14 sm:py-16" aria-labelledby="projets-heading">
      ${sectionHeading('projets', cv.ui.projectsHeading)}
      <div class="grid gap-4 sm:grid-cols-2">${projectCards}</div>
    </section>

    <section id="contact" class="scroll-mt-36 border-t border-slate-200 py-14 sm:py-16" aria-labelledby="contact-heading">
      ${sectionHeading('contact', cv.ui.contactHeading)}
      <div class="rounded-2xl bg-slate-100 p-6 sm:p-8">
        <p class="text-lg font-medium text-slate-900">${escapeHtml(cv.ui.contactMessage)}</p>
        ${contactLinks
          ? `<div class="mt-5 flex flex-wrap gap-3">${contactLinks}</div>`
          : `<p class="mt-3 leading-7 text-slate-700">${escapeHtml(cv.ui.contactUnavailable)}</p>`}
      </div>
    </section>
  </main>

  <footer class="border-t border-slate-200 bg-white px-4 py-6 text-center text-sm text-slate-600">
    <p>${escapeHtml(cv.identity.name)} · ${escapeHtml(cv.ui.footer)} · <a class="font-medium text-accent underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent" href="./mentions-legales.html">${escapeHtml(cv.ui.legalLink)}</a></p>
  </footer>
  <div id="action-status" class="pointer-events-none fixed bottom-4 left-4 right-4 z-[70] mx-auto hidden w-fit max-w-lg rounded-xl bg-slate-900 px-4 py-3 text-center text-sm font-medium text-white shadow-lg print:hidden" role="status" aria-live="polite"></div>
`

createIcons({ icons: lucideIcons })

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
  const actionText = currentTheme === 'dark' ? cv.ui.switchToLight : cv.ui.switchToDark
  const visibleText = currentTheme === 'dark' ? cv.ui.themeLightLabel : cv.ui.themeDarkLabel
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

document.querySelector('#theme-toggle').addEventListener('click', () => {
  setTheme(currentTheme === 'dark' ? 'light' : 'dark', true)
})

systemTheme.addEventListener('change', (event) => {
  if (!hasSavedTheme) setTheme(event.matches ? 'dark' : 'light')
})

if (themeStorageIssue) showActionFeedback(cv.ui.themeSaveError)

document.querySelector('#print-cv').addEventListener('click', () => window.print())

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
  const moduleCount = qr.getModuleCount()
  const quietZone = 4
  const dimension = moduleCount + quietZone * 2
  const svg = document.createElementNS(namespace, 'svg')
  svg.setAttribute('class', 'qr-svg')
  svg.setAttribute('viewBox', `0 0 ${dimension} ${dimension}`)
  svg.setAttribute('role', 'img')
  svg.setAttribute('aria-label', cv.ui.qrCodeDescription)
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
  qrLabel.textContent = qrDisclosure.open ? cv.ui.qrCodeClose : cv.ui.qrCodeOpen
  if (!qrDisclosure.open) return

  try {
    const url = getShareUrl()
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

      document.querySelectorAll('#profil, #experiences, #formation, #projets').forEach((section) => {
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
