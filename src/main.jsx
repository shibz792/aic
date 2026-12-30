import React, { Fragment, useEffect, useRef, useState } from 'react'
import { createRoot } from 'react-dom/client'
import emailjs from '@emailjs/browser'
import {
  Filter as LucideFilter,
  Clapperboard as LucideClapperboard,
  Globe as LucideGlobe,
  UserPlus as LucideUserPlus,
  MessagesSquare as LucideMessages,
  Database as LucideDatabase,
  LineChart as LucideLineChart,
  Search as LucideSearch,
  BadgeCheck as LucideBadgeCheck,
  Network as LucideNetwork,
  ShieldCheck as LucideShieldCheck,
  Target as LucideTarget,
  Workflow as LucideWorkflow,
  ArrowUpRight as LucideArrowUpRight,
  Lock as LucideLock,
  Users as LucideUsers,
  FileCheck as LucideFileCheck,
  Check as LucideCheck,
  X as LucideX,
  Quote as LucideQuote,
  Phone as LucidePhone,
  MapPin as LucideMapPin,
} from 'lucide-react'
import './styles.css'
import './vip.css'

const EMAILJS_SERVICE_ID = 'service_qfxq99o'
const EMAILJS_TEMPLATE_ID = 'template_8liysfa'
const EMAILJS_PUBLIC_KEY = 'QF-nja7VZqVffH9T-'
emailjs.init({ publicKey: EMAILJS_PUBLIC_KEY })
const groupLine = 'A Knights Move Consulting Group Company'
const assetPath = (path) => `${import.meta.env.BASE_URL}${path}`
const slugify = (text) => text.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')
const logoSrc = assetPath('aicatlyst-logo-true.webp')
const esaveaiLogoSrc = assetPath('esaveai-logo.webp')
const aircallLogoSrc = assetPath('aircall-logo.svg')
const arrivoLogoSrc = assetPath('arrivo-logo.svg')
const raechalaiLogoSrc = assetPath('raechalai-logo.webp')
const veeamLogoSrc = assetPath('veeam-logo.svg')
const markSrc = assetPath('aicatlyst-mark.png')
const heroImageSrc = assetPath('hero-image.webp')
const contactImageSrc = assetPath('contact-image.webp')
const strategyImageSrc = assetPath('strategy-image.webp')

const routes = [
  ['Home', 'home'],
  ['Strategy', 'strategy'],
  ['Solutions', 'solutions'],
  ['Contact', 'contact'],
]

const meta = {
  home: {
    pageTitle: 'AI Catlyst | AI Strategy & Automation for New Zealand Businesses',
    metaDescription: 'Auckland-based AI consultancy helping New Zealand and Australian businesses grow, cut costs and deploy practical AI systems with measurable ROI.',
    eyebrow: 'A Knights Move Consulting Group Company',
    title: 'Crisis-Proof Strategy. Exceptional Delivery. ',
    accent: 'Exponential Bottom-Line Growth.',
    text: 'We focus entirely on the foundational health of your business first. By anchoring our solutions in immediate growth, structural efficiencies, and rapid ROI, we ensure next-gen AI implementation remains accessible and highly affordable for businesses of any size. When market crisis hits, our systems protect your capital.',
    cta: 'Talk to Our Experts',
  },
  strategy: {
    pageTitle: 'AI Strategy, Roadmaps & Governance in New Zealand | AI Catlyst',
    metaDescription: 'Get a clear, fundable AI roadmap for your New Zealand business. Operational audits, AI governance and deployment plans from an Auckland team.',
    eyebrow: 'Your Business Growth with AI',
    title: 'Crisis-Proof, Future-Proof Application of AI for ',
    accent: 'Optimal Results.',
    text: 'We analyse your business layout first, deploying AI to accelerate growth and manufacture rapid efficiencies.',
    cta: 'View solutions',
  },
  solutions: {
    pageTitle: 'AI Solutions for NZ Businesses: Aircall, Veeam & More | AI Catlyst',
    metaDescription: '13 ready-to-deploy AI systems for sales, marketing, operations and finance, including Aircall, Veeam and esave.ai, for New Zealand businesses.',
    eyebrow: 'Immediate Growth & Efficiencies',
    title: '',
    accent: 'Ready to Deploy Solutions',
    text: 'Strategy handles the complex architecture; our ready-to-run solutions deliver immediate, practical outcomes.',
    cta: 'Explore solutions',
  },
  contact: {
    pageTitle: 'Contact AI Catlyst | AI Consultants in Takapuna, Auckland',
    metaDescription: 'Talk to AI Catlyst, an AI strategy and automation team in Takapuna, Auckland. Call 09 875 7733 or send a message about your business.',
    eyebrow: 'Contact Our Experts',
    title: '',
    accent: 'Take Action Today',
    text: 'Speak with our experts and find out how we can simplify your operations, reduce pressure, and support smarter growth.',
    cta: 'Talk to Our Experts',
  },
  // Linked from the footer only, not the primary nav — standard placement
  // for a legal page. Unlike the VIP routes below, this is a real public
  // page: indexed, and included in sitemap.xml.
  privacy: {
    pageTitle: 'Privacy Policy | AI Catlyst, Auckland, New Zealand',
    metaDescription: 'How AI Catlyst in Auckland, New Zealand collects, uses and protects personal information under the Privacy Act 2020, including analytics and forms.',
    robots: 'index, follow',
  },
  // Standalone event landing page — reachable only via direct link, not part
  // of site navigation and not linked from any other page (see App(), where
  // this route skips the shared Header/Footer/InquiryModal entirely) and
  // deliberately left out of sitemap.xml. noindex below keeps it out of
  // search results too, matching the invite-only nature of the event.
  'vip-evening': {
    pageTitle: 'The Modern RevOps & Voice Intelligence VIP Evening | Aircall × AI Catlyst',
    metaDescription: 'A private, invitation-only Auckland evening with Aircall and AI Catlyst: live AI voice agents and call intelligence, for founders, CEOs, and sales and service leaders. Thursday 15 October, The Fox, Auckland CBD.',
    robots: 'noindex, follow',
  },
  // RSVP confirmation page. Its path must match the Zoho form's configured
  // post-submit redirect (https://www.aicatlyst.com/vip-evening/thank-you).
  // Standalone, unlisted, noindex — see App() and VipThankYouPage.
  'vip-evening/thank-you': {
    pageTitle: "You're on the list | The Modern RevOps & Voice Intelligence VIP Evening",
    metaDescription: 'Your RSVP for the Modern RevOps & Voice Intelligence VIP Evening has been received.',
    robots: 'noindex',
  },
}

const triad = [
  ['01', 'The Foundation: Business Leaders', "Multi-industry veterans who natively navigate market volatility, complex corporate cash flows, and tight operational cost structures. We don't guess your business, we leverage your internal experts and apply rigorous financial discipline to build affordable roadmaps that scale businesses of any size."],
  ['02', 'The Delivery: Solution Transformers', 'Master enterprise architects who map processes, eliminate operational friction, and guarantee completely seamless, non-disruptive integration workflows into your current software infrastructure.'],
  ['03', 'The Catalyst: Next-Gen Technologists', 'Engineers focused purely on the pragmatic monetisation of cutting-edge tech. We design autonomous digital tools, structured LLMs, and intelligent AI data systems built for rapid bottom-line results.'],
]

const advisory = [
  ['Business Assessment & AI Roadmap Architecture', 'We begin by deeply auditing your operations to locate immediate opportunities for growth and cost reduction. From there, our architects build a highly effective, capital-efficient deployment roadmap utilising cutting-edge technology and tailored AI systems designed to deliver bottom-line value as quickly as possible.', 'End-to-End Operational Friction Report, Actionable AI Deployment Matrix, and Accelerated ROI Roadmap.'],
  ['Workflow & Operational Audits', 'We map your manual resource drags and hidden cost leakages first. Our Solution Transformers then connect your legacy databases with automated AI capabilities, designing the secure AI layer around legacy systems without interrupting your daily operations.', 'Target Operating Model Design, Automated Workflow Schematics, and System Integration Protocols.'],
  ['Corporate AI Governance & Risk Frameworks', 'Ethical execution protects your downside during rapid scaling. We design robust corporate AI policies, data compliance guardrails, and risk mitigation frameworks tailored to your regulatory landscape. We ensure your proprietary enterprise data remains completely secure and fully compliant with emerging industry standards.', 'Custom Corporate AI Blueprint, Data Privacy & Security Guardrails, and Executive Compliance Sign-off.'],
]

const solutions = [
  ['RaechalAI', 'RaechalAI', 'AI-Powered SEO & AI Search Visibility Automation', 'Turns weeks of SEO guesswork into an afternoon of approved fixes. The platform audits your site for technical and content gaps, drafts optimised copy and schema, and publishes straight to WordPress, Shopify, or Webflow once you sign off. It also tracks whether ChatGPT, Gemini, Perplexity, and Claude are citing your brand, closing the gap between traditional search rankings and visibility in AI answers without hiring a dedicated SEO team.', 'growth', raechalaiLogoSrc],
  ['AIC Sales Grow', 'Sales Grow', 'Automated Sales Tracking & Lead Management', "Stops your sales team from wasting hours on manual CRM data entry. By securely connecting to your team's day-to-day communication stack, the system automatically reads incoming inquiries, creates customer profiles, scores lead interest, and instantly drafts tailored replies. It cuts down expensive software clutter and accelerates your pipeline without expanding headcount.", 'growth'],
  ['AIC Media Grow', 'Media Grow', 'Instant Marketing & Ad Creation', 'Replaces slow, high-cost marketing studio production with rapid, high-margin software processing power. Simply input a link to a high-performing industry benchmark, and the system forensically analyzes why it works, writing fresh scripts, generating realistic voiceovers, assembling video variations, and dropping production-ready drafts straight into your campaign ad manager instantly.', 'growth'],
  ['AIC Web Moderniser', 'Web Moderniser', 'Next-Gen B2B Website Redesign & Optimisation', 'Transforms your slow corporate website into a premium, high-converting digital storefront built for the Australian and New Zealand market. Engineered to strip out clunky legacy code, implement lightning-fast layouts, and map smart customer journeys that turn casual clicks into immediate, qualified business leads without relying on ongoing developer fees.', 'growth'],
  ['AIC Qual Leads', 'Qual Leads', 'Automated High-Conversion Lead Generation', 'Delivers ready-to-buy prospects straight to your pipeline without the stress of cold-calling. Once you input your exact target profile and highly convertible audience parameters, the system automatically crawls public records, open networks, and business indices to filter out noise, providing fully verified, highly qualified sales leads built to convert immediately.', 'growth'],
  ['AIC Lead Magnet LinkedIn', 'Lead Magnet LinkedIn', 'LinkedIn Outreach & Social Selling Automation', 'Builds a high-volume LinkedIn prospecting engine for B2B teams. The system organises audience targeting, AI-personalised outreach, campaign sequencing, reply management, performance analytics, A/B testing, and CRM handoff so your pipeline grows without manual profile-by-profile chasing.', 'growth'],
  ['Aircall', 'Aircall', 'AI-Powered Business Phone & Call Handling', 'Replaces a fragmented phone stack with one modern communication system built for revenue and support teams. AI voice agents provide 24/7 coverage for routine and after-hours calls, real-time coaching and live transcription support agents mid-conversation, and every interaction syncs automatically back into your CRM. With 250+ native integrations, it keeps sales, support, and operations aligned without adding headcount.', 'efficiency', aircallLogoSrc],
  ['Veeam', 'Veeam', 'Data Resilience, Backup & Ransomware Recovery', 'Protects every workload your business runs, across cloud, virtual, physical, and SaaS, from one platform. Immutable backups keep a clean copy out of reach of ransomware, recovery is fast and verified, and built-in data security shows what sensitive data you hold and who can reach it. Trusted by 80% of the Fortune 500 and a 10-time Leader in the Gartner Magic Quadrant for data protection, it keeps your business audit-ready and AI-ready with no lock-in.', 'efficiency', veeamLogoSrc],
  ['esave.ai', 'esave.ai', 'AI-Powered Energy Cost & Emissions Reduction', 'Cuts wasted energy spend without new hardware or workflow disruption. The platform continuously analyzes building and facility usage patterns, automatically deploys efficiency improvements, and delivers 15-30% average savings backed by a guaranteed ROI. It tracks carbon emissions in real time and generates automated ESG compliance reporting, turning sustainability targets into measurable bottom-line results.', 'efficiency', esaveaiLogoSrc],
  ['Arrivo', 'Arrivo', 'AI-Powered Visitor Check-In & Workforce Rostering', 'Replaces a manual front desk and paper sign-in sheets with one synced platform across kiosk, admin portal, and mobile app. Visitors check in via iPad or QR code in seconds, while managers get drag-and-drop rostering, one-tap leave approvals, and instant evacuation lists pulled from live attendance data. A built-in AI assistant answers day-to-day workplace questions in plain language, so front-of-house runs itself across single sites or multi-location teams.', 'efficiency', arrivoLogoSrc],
  ['AIC Comms Grow', 'Comms Grow', 'Searchable Corporate Memory & Task Tracker', 'Prevents crucial details and client decisions from vanishing the second a meeting ends. The system securely logs internal and external discussions to build a private, fully searchable memory engine for your managers. It automatically extracts project commitments, sets interactive tracking tasks, and ensures client handover data is never lost when staff members leave.', 'efficiency'],
  ['AIC Fin Master', 'Fin Master', 'Continuous Live Expense Auditing & Cash Flow Forecaster', 'Acts as a continuous Digital CFO to eliminate operational blindspots. The system scans bank accounts and financial entries every 6 hours to catch administrative overcharges or fraud immediately, alerts the team via Slack in plain English, runs advanced cash flow projections, and drafts professional, investor-ready updates in seconds.', 'efficiency'],
  ['AIC Data Access', 'Data Access', 'Real-Time Enterprise Answers & Search Hub', "Safely links your company's records, operational archives, and historical documentation into one clear interface. Allows leadership and staff to instantly search corporate information and pull up accurate, decision-ready answers in seconds, completely removing operational friction and saving hours of administrative searching.", 'efficiency'],
]

const solutionIcons = {
  'AIC Sales Grow': 'pipeline',
  'AIC Media Grow': 'media',
  'AIC Web Moderniser': 'web',
  'AIC Qual Leads': 'lead',
  'AIC Lead Magnet LinkedIn': 'linkedin',
  'AIC Comms Grow': 'memory',
  'AIC Fin Master': 'finance',
  'AIC Data Access': 'data',
}

const journey = [
  ['Audit', 'Locate growth opportunities, cash leakage, manual drag, and duplicated software spend.'],
  ['Architect', 'Build the AI operating layer around your current business knowledge, data, and teams.'],
  ['Deploy', 'Launch focused systems with integration support, governance, and measurable ROI signals.'],
  ['Compound', 'Turn every workflow improvement into reusable intelligence across sales, finance, operations, and leadership.'],
]

function splitLead(text) {
  const idx = text.indexOf('. ')
  if (idx === -1) return [text, '']
  return [text.slice(0, idx + 1), text.slice(idx + 2)]
}

function splitList(text) {
  return text.replace(/\.$/, '').split(/,\s*(?:and\s+)?/).map((item) => item.trim()).filter(Boolean)
}

function getRoute() {
  const slug = window.location.pathname.replace(/^\/+|\/+$/g, '') || 'home'
  if (slug === 'platform') return 'strategy'
  // /vip-invitation is an alias for the same event page as /vip-evening —
  // both URLs render identical content (see prerender.mjs, which also
  // prerenders /vip-invitation to its own static file), with /vip-evening
  // as the canonical URL for SEO purposes.
  if (slug === 'vip-invitation') return 'vip-evening'
  return meta[slug] ? slug : 'home'
}

function routeHref(slug) {
  // Routes are prerendered to real static directories (dist/strategy/index.html,
  // etc.) — link with the trailing slash so Apache serves them directly instead
  // of issuing a 301 redirect to add it.
  return slug === 'home' ? '/' : `/${slug}/`
}

function useInView({ threshold = 0.2, rootMargin = '0px 0px -8% 0px' } = {}) {
  const ref = useRef(null)
  const [inView, setInView] = useState(false)
  useEffect(() => {
    const el = ref.current
    if (!el) return undefined
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setInView(true)
        observer.disconnect()
      }
    }, { threshold, rootMargin })
    observer.observe(el)
    return () => observer.disconnect()
  }, [threshold, rootMargin])
  return [ref, inView]
}

const prefersReducedMotion = () => typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches

// Scroll-driven motion for the whole page, set up once per route:
// - [data-reveal] elements fade/rise in as they enter the viewport
// - .statement gets --p (0 to 1) so its words light up in reading order
// - .journey-steps gets a --progress value (0 to 1) for its fill line
// - .hero gets --hero-shift for a gentle parallax on its image
function usePageMotion(route) {
  useEffect(() => {
    const root = document.documentElement
    const reduced = prefersReducedMotion()
    const targets = Array.from(document.querySelectorAll('[data-reveal]'))

    let observer
    if (reduced || !('IntersectionObserver' in window)) {
      targets.forEach((el) => el.classList.add('is-in'))
    } else {
      root.classList.add('motion-ready')
      observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-in')
            observer.unobserve(entry.target)
          }
        })
      }, { threshold: 0.12, rootMargin: '0px 0px -6% 0px' })
      targets.forEach((el) => observer.observe(el))
    }

    if (reduced) return () => observer?.disconnect()

    let frame = 0
    const update = () => {
      frame = 0
      const vh = window.innerHeight
      const hero = document.querySelector('.hero')
      if (hero) hero.style.setProperty('--hero-shift', `${Math.min(window.scrollY, vh) * 0.08}px`)

      const statement = document.querySelector('.statement')
      if (statement) {
        const rect = statement.getBoundingClientRect()
        const progress = Math.min(1, Math.max(0, (vh * 0.82 - rect.top) / (rect.height + vh * 0.3)))
        statement.style.setProperty('--p', progress.toFixed(3))
      }

      const steps = document.querySelector('.journey-steps')
      if (steps) {
        const rect = steps.getBoundingClientRect()
        const progress = Math.min(1, Math.max(0, (vh * 0.85 - rect.top) / (rect.height + vh * 0.35)))
        steps.style.setProperty('--progress', progress.toFixed(3))
        steps.querySelectorAll('li').forEach((li, index, list) => {
          li.classList.toggle('is-active', progress >= (index + 0.35) / list.length)
        })
      }

    }
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update)
    }
    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      observer?.disconnect()
      cancelAnimationFrame(frame)
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
    }
  }, [route])
}

function CountUp({ value, duration = 1400 }) {
  const [ref, inView] = useInView({ threshold: 0.4 })
  const [shown, setShown] = useState(value)
  useEffect(() => {
    if (!inView || prefersReducedMotion()) return undefined
    let raf
    let start
    const tick = (now) => {
      if (start === undefined) start = now
      const t = Math.min(1, (now - start) / duration)
      setShown(Math.round(value * (1 - Math.pow(1 - t, 3))))
      if (t < 1) raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [inView, value, duration])
  return <span ref={ref}>{shown}</span>
}

const SITE = 'https://aicatlyst.com'
const ORG_ID = `${SITE}/#organization`

function breadcrumb(items) {
  return {
    '@type': 'BreadcrumbList',
    itemListElement: items.map(([name, url], index) => ({ '@type': 'ListItem', position: index + 1, name, item: `${SITE}${url}` })),
  }
}

function faqSchema(items) {
  return {
    '@type': 'FAQPage',
    mainEntity: items.map(([question, answer]) => ({
      '@type': 'Question',
      name: question,
      acceptedAnswer: { '@type': 'Answer', text: answer },
    })),
  }
}

function structuredDataFor(route) {
  const provider = { '@id': ORG_ID }
  const nz = { '@type': 'Country', name: 'New Zealand' }
  const au = { '@type': 'Country', name: 'Australia' }
  if (route === 'home') {
    return [
      { '@type': 'WebSite', '@id': `${SITE}/#website`, url: `${SITE}/`, name: 'AI Catlyst', inLanguage: 'en-NZ', publisher: provider },
      faqSchema(homeFaqs),
    ]
  }
  if (route === 'strategy') {
    return [
      breadcrumb([['Home', '/'], ['Strategy', '/strategy/']]),
      ...advisory.map(([name, description, deliverable]) => ({
        '@type': 'Service',
        name,
        serviceType: 'AI consulting',
        description,
        provider,
        areaServed: [nz, au],
        offers: { '@type': 'Offer', description: `Deliverables: ${deliverable}` },
      })),
    ]
  }
  if (route === 'solutions') {
    return [
      breadcrumb([['Home', '/'], ['Solutions', '/solutions/']]),
      {
        '@type': 'ItemList',
        name: 'Ready-to-deploy AI systems',
        numberOfItems: solutions.length,
        itemListElement: solutions.map(([name, , purpose, description, category], index) => ({
          '@type': 'ListItem',
          position: index + 1,
          url: `${SITE}/solutions/#${slugify(name)}`,
          item: {
            '@type': 'Service',
            name,
            serviceType: purpose,
            description,
            category: category === 'growth' ? 'Growth' : 'Efficiency',
            provider,
            areaServed: [nz, au],
          },
        })),
      },
    ]
  }
  if (route === 'contact') {
    return [
      breadcrumb([['Home', '/'], ['Contact', '/contact/']]),
      { '@type': 'ContactPage', url: `${SITE}/contact/`, name: 'Contact AI Catlyst', about: provider },
      faqSchema(contactFaqs),
    ]
  }
  if (route === 'privacy') return [breadcrumb([['Home', '/'], ['Privacy Policy', '/privacy/']])]
  return []
}

function useStructuredData(route) {
  useEffect(() => {
    const graph = structuredDataFor(route)
    let tag = document.getElementById('page-structured-data')
    if (!graph.length) {
      tag?.remove()
      return
    }
    if (!tag) {
      tag = document.createElement('script')
      tag.type = 'application/ld+json'
      tag.id = 'page-structured-data'
      document.head.appendChild(tag)
    }
    tag.textContent = JSON.stringify({ '@context': 'https://schema.org', '@graph': graph })
  }, [route])
}

function App() {
  const [route, setRoute] = useState(getRoute)
  const [menuOpen, setMenuOpen] = useState(false)
  const [inquiryOpen, setInquiryOpen] = useState(false)
  const [initialInquirySolution, setInitialInquirySolution] = useState('')
  const [inquiryVersion, setInquiryVersion] = useState(0)
  const activeMeta = meta[route]

  useEffect(() => {
    const onPop = () => {
      setRoute(getRoute())
      setMenuOpen(false)
      window.scrollTo({ top: 0, behavior: 'instant' })
    }
    window.addEventListener('popstate', onPop)

    const onClick = (event) => {
      if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return
      const link = event.target.closest('a')
      if (!link || link.target === '_blank' || link.hasAttribute('download') || link.hasAttribute('data-external')) return
      const url = new URL(link.href, window.location.href)
      if (url.origin !== window.location.origin || url.pathname === window.location.pathname) return
      event.preventDefault()
      window.history.pushState({}, '', url.pathname + url.hash)
      setRoute(getRoute())
      setMenuOpen(false)
      window.scrollTo({ top: 0, behavior: 'instant' })
      if (url.hash) {
        // Let the new route render, then bring the linked card into view.
        setTimeout(() => document.querySelector(url.hash)?.scrollIntoView({ behavior: 'smooth', block: 'start' }), 80)
      }
    }
    document.addEventListener('click', onClick)

    return () => {
      window.removeEventListener('popstate', onPop)
      document.removeEventListener('click', onClick)
    }
  }, [])

  useEffect(() => {
    const description = activeMeta.metaDescription || activeMeta.text
    document.title = activeMeta.pageTitle
    document.querySelector('meta[name="description"]')?.setAttribute('content', description)
    document.querySelector('meta[name="robots"]')?.setAttribute('content', activeMeta.robots || 'index, follow')

    const canonicalUrl = `https://aicatlyst.com${routeHref(route)}`
    let canonical = document.querySelector('link[rel="canonical"]')
    if (!canonical) {
      canonical = document.createElement('link')
      canonical.setAttribute('rel', 'canonical')
      document.head.appendChild(canonical)
    }
    canonical.setAttribute('href', canonicalUrl)
    document.querySelectorAll('link[rel="alternate"][hreflang]').forEach((link) => link.setAttribute('href', canonicalUrl))

    document.querySelector('meta[property="og:title"]')?.setAttribute('content', activeMeta.pageTitle)
    document.querySelector('meta[property="og:description"]')?.setAttribute('content', description)
    document.querySelector('meta[property="og:url"]')?.setAttribute('content', canonicalUrl)
    document.querySelector('meta[name="twitter:title"]')?.setAttribute('content', activeMeta.pageTitle)
    document.querySelector('meta[name="twitter:description"]')?.setAttribute('content', description)
  }, [route, activeMeta])

  // The base Meta Pixel script (index.html head) already fires the first
  // PageView on initial page load. This only re-fires it on subsequent
  // client-side route changes, so it isn't double-counted on mount.
  usePageMotion(route)
  useStructuredData(route)

  const pixelMounted = useRef(false)
  useEffect(() => {
    if (!pixelMounted.current) {
      pixelMounted.current = true
      return
    }
    window.fbq?.('track', 'PageView')
  }, [route])

  const openInquiry = (solution = '') => {
    setInitialInquirySolution(solution)
    setInquiryVersion((version) => version + 1)
    setInquiryOpen(true)
  }

  if (route === 'vip-evening') {
    // Standalone event page: no site header/nav, no footer, no inquiry
    // modal — a single-purpose page with its own minimal chrome, reachable
    // only by direct link.
    return (
      <div className="site-shell vip-shell">
        <VipEveningPage />
      </div>
    )
  }

  if (route === 'vip-evening/thank-you') {
    return (
      <div className="site-shell vip-shell">
        <VipThankYouPage />
      </div>
    )
  }

  return (
    <div className="site-shell">
      <Header active={route} menuOpen={menuOpen} setMenuOpen={setMenuOpen} openInquiry={openInquiry} />
      <main>
        {route === 'home' && <HomePage openInquiry={openInquiry} />}
        {route === 'strategy' && <StrategyPage openInquiry={openInquiry} />}
        {route === 'solutions' && <SolutionsPage openInquiry={openInquiry} />}
        {route === 'contact' && <ContactPage openInquiry={openInquiry} />}
        {route === 'privacy' && <PrivacyPage />}
      </main>
      <Footer openInquiry={openInquiry} />
      <InquiryModal key={inquiryVersion} open={inquiryOpen} initialSolution={initialInquirySolution} onClose={() => setInquiryOpen(false)} />
    </div>
  )
}

function Header({ active, menuOpen, setMenuOpen, openInquiry }) {
  const [scrolled, setScrolled] = useState(false)
  const [tucked, setTucked] = useState(false)

  useEffect(() => {
    let lastY = window.scrollY
    const onScroll = () => {
      const y = window.scrollY
      setScrolled(y > 12)
      if (Math.abs(y - lastY) > 6) {
        setTucked(y > lastY && y > 480)
        lastY = y
      }
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const openMobileInquiry = () => {
    setMenuOpen(false)
    openInquiry()
  }

  return (
    <>
      <header className={`site-header ${scrolled ? 'scrolled' : ''} ${tucked && !menuOpen ? 'tucked' : ''}`}>
        <div className="header-inner">
          <a className="brand" href="/" aria-label="AI Catlyst home">
            <img src={logoSrc} alt="AI Catlyst" className="brand-mark" width="220" height="61" loading="eager" decoding="async" />
          </a>
          <nav className="desktop-nav" aria-label="Primary navigation">
            {routes.map(([label, slug]) => <a key={slug} className={active === slug ? 'active' : ''} aria-current={active === slug ? 'page' : undefined} href={routeHref(slug)}>{label}</a>)}
          </nav>
          <div className="header-action">
            <a className="header-phone" href="tel:+6498757733">09 875 7733</a>
            <button type="button" className="button primary compact" onClick={() => openInquiry()}>Talk to an expert</button>
          </div>
          <button className="menu-button" type="button" aria-label="Open menu" onClick={() => setMenuOpen(true)}>
            <span />
            <span />
          </button>
        </div>
      </header>
      {menuOpen && (
        <div className="mobile-menu" role="dialog" aria-modal="true" aria-label="Navigation">
          <div className="mobile-menu-top">
            <img src={logoSrc} alt="AI Catlyst" width="160" height="44" loading="lazy" decoding="async" />
            <button className="menu-close" type="button" aria-label="Close menu" onClick={() => setMenuOpen(false)}>×</button>
          </div>
          <nav aria-label="Mobile navigation">
            {routes.map(([label, slug]) => <a key={slug} className={active === slug ? 'active' : ''} href={routeHref(slug)}>{label}</a>)}
          </nav>
          <div className="mobile-menu-foot">
            <button type="button" className="button primary" onClick={openMobileInquiry}>Talk to an expert</button>
            <a href="tel:+6498757733">09 875 7733</a>
          </div>
        </div>
      )}
    </>
  )
}

function HomePage({ openInquiry }) {
  return (
    <>
      <Hero route="home" visual={<HomeVisual />} openInquiry={openInquiry} />
      <SystemsMarquee />
      <Statement
        label="Our approach"
        text="We focus on the foundational health of your business first. Growth, structural efficiency, and rapid return come before technology, so AI stays affordable for businesses of any size and protects your capital when markets turn."
      />
      <StackPanels label="What we do" title="One partner, from first audit to systems that run themselves." panels={homePanels} />
      <Triad />
      <OperatingJourney />
      <SolutionsBento openInquiry={openInquiry} />
      <Testimonial />
      <ExpertPartnership />
      <FaqSection
        items={homeFaqs}
        className="home-faq-section"
        label="FAQ"
        title="Questions New Zealand businesses ask us about AI."
        text="Straight answers about cost, tools, data security, and getting started."
      />
      <ClosingCta
        openInquiry={openInquiry}
        title="Ready to put AI to work in your business?"
        text="No complexity, no confusion. Just direct growth and real cost savings, delivered by seasoned specialists."
      />
    </>
  )
}

function StrategyPage({ openInquiry }) {
  const panels = advisory.map(([title, text, deliverable], index) => ({
    label: ['Assess', 'Map', 'Protect'][index],
    title,
    text,
    points: splitList(deliverable),
    tone: ['sky', 'lavender', 'mist'][index],
    visual: <AdvisoryVisual index={index} />,
  }))
  return (
    <>
      <Hero route="strategy" visual={<StrategyVisual />} openInquiry={openInquiry} />
      <Statement
        label="Strategy before software"
        text="We analyse how your business actually runs before recommending a single tool. Every engagement is outcome-led, built around bottom-line results, fast deployment, and risk you can see and control."
      />
      <StackPanels label="Advisory" title="Three engagements. Each one ends in something you can act on." panels={panels} />
      <StrategySequencer />
      <GovernanceLab />
      <ClosingCta
        openInquiry={openInquiry}
        title="Start with a clear, fundable AI roadmap."
        text={meta.strategy.text}
      />
    </>
  )
}

function SolutionsPage({ openInquiry }) {
  return (
    <>
      <Hero route="solutions" visual={<PartnerStrip />} openInquiry={openInquiry} />
      <SystemsMarquee />
      <section className="section solutions-section" id="solutions-groups">
        <div className="wrapper">
          <SectionHeader label="The library" title="Plug-and-play business tools, built to drive growth immediately." text="Fast-acting operational tools that remove manual work and deliver monthly savings." />
          <SolutionsGroups />
          <div className="bespoke-note" data-reveal>
            <div>
              <h3>Need something bespoke?</h3>
              <p>We also design customised solutions for business problems our existing systems don&rsquo;t cover, and we keep adding to the library.</p>
            </div>
            <button className="button primary" type="button" onClick={() => openInquiry()}>Discuss a custom build</button>
          </div>
        </div>
      </section>
      <PressureExplorer />
      <ImplementationSprint />
      <ClosingCta
        openInquiry={openInquiry}
        title="Tell us where the pressure is. We'll match the system."
        text={meta.solutions.text}
      />
    </>
  )
}

function ContactPage({ openInquiry }) {
  return (
    <>
      <Hero route="contact" visual={<ContactVisual />} openInquiry={openInquiry} />
      <ContactForm />
      <FaqSection items={contactFaqs} label="FAQ" title="Common questions." />
    </>
  )
}

function ContactForm() {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [note, setNote] = useState('')
  const [status, setStatus] = useState('idle')

  const submit = (event) => {
    event.preventDefault()
    setStatus('sending')
    emailjs.send(EMAILJS_SERVICE_ID, EMAILJS_TEMPLATE_ID, {
      from_name: name,
      from_email: email,
      solutions: 'Not specified (general enquiry)',
      notes: note.trim() || 'No additional notes added.',
    }).then(() => {
      setStatus('sent')
    }).catch(() => {
      setStatus('error')
    })
  }

  return (
    <section className="section contact-form-section">
      <div className="wrapper contact-form-grid">
        {status === 'sent' ? (
          <div className="contact-form-panel contact-form-success">
            <h2>Message sent.</h2>
            <p>Thanks, {name || 'there'} — we&rsquo;ve received your enquiry and will be in touch shortly.</p>
          </div>
        ) : (
          <form className="contact-form-panel" id="contact-form" data-reveal onSubmit={submit}>
            <h2>Send us a message</h2>
            <p>Tell us where the pressure sits in your business, and we&rsquo;ll get back to you directly.</p>
            <div className="inquiry-fields">
              <label className="note-field">
                <span>Your name</span>
                <input type="text" value={name} onChange={(event) => setName(event.target.value)} required placeholder="Jane Smith" />
              </label>
              <label className="note-field">
                <span>Your email</span>
                <input type="email" value={email} onChange={(event) => setEmail(event.target.value)} required placeholder="jane@company.com" />
              </label>
            </div>
            <label className="note-field">
              <span>Message</span>
              <textarea value={note} onChange={(event) => setNote(event.target.value)} rows="5" required placeholder="Tell us what you want to improve, automate, or understand first." />
            </label>
            {status === 'error' && <p className="inquiry-error">Something went wrong sending your message. Please try again, or email us directly.</p>}
            <button className="button primary" type="submit" disabled={status === 'sending'}>
              {status === 'sending' ? 'Sending…' : 'Send message'}
            </button>
          </form>
        )}
        <aside className="contact-details-panel" data-reveal>
          <h3>Reach us directly</h3>
          <a className="contact-detail-row" href="tel:+6498757733">
            <Icon name="phone" /> 09 875 7733
          </a>
          <a
            className="contact-detail-row"
            href="https://www.google.com/maps/search/?api=1&query=Takapuna,+Auckland"
            target="_blank"
            rel="noreferrer"
            data-external
          >
            <Icon name="pin" /> Takapuna, Auckland
          </a>
          <a
            className="contact-detail-row"
            href="https://www.linkedin.com/company/ai-catlyst/"
            target="_blank"
            rel="noreferrer"
            data-external
          >
            <Icon name="linkedin" /> LinkedIn
          </a>
        </aside>
      </div>
    </section>
  )
}

const homeFaqs = [
  ['What does AI Catlyst do?', 'AI Catlyst is an AI strategy and automation consultancy based in Takapuna, Auckland, and part of Knights Move Consulting Group. We audit how a business runs, build a practical AI roadmap, and deploy ready-to-run systems for sales, marketing, operations, and finance for businesses across New Zealand and Australia.'],
  ['Is AI affordable for small and medium businesses in New Zealand?', 'Yes. We start with the foundational health of your business and scope every engagement around outcomes, not lock-in. Our systems scale from small teams to larger operations, so you only pay for what you actually need.'],
  ['Which AI tools and platforms do you deploy?', 'We deploy 13 ready-to-run systems, including partner platforms Aircall, Veeam, esave.ai, Arrivo, and RaechalAI, alongside our own AIC systems for sales tracking, lead generation, marketing, corporate memory, data access, and finance.'],
  ['How do you keep our data secure and compliant?', 'Every deployment includes governance: human approval on outcomes, role-based access to data, and logged decisions for audit. We design AI policies and data guardrails around your regulatory landscape, including the New Zealand Privacy Act 2020.'],
  ['Do you work with businesses outside Auckland?', 'Yes. Our team is based in Takapuna, Auckland, and we work with businesses throughout New Zealand and Australia.'],
  ['How quickly can we get started?', 'We start with a short conversation to understand where the pressure sits in your business, then move at whatever pace makes sense for you. Call 09 875 7733 or send us a message to begin.'],
]

const contactFaqs = [
  ['How quickly can we get started?', "We start with a short conversation to understand where the pressure sits in your business, then move at whatever pace makes sense for you."],
  ['Do I need to know exactly what I want first?', "No. Most people start with a general sense of the problem, pipeline, cost, or workflow, and we help narrow it down together."],
  ['What size businesses do you work with?', 'Our systems are built to scale from small teams to larger operations, so you only pay for what you actually need.'],
  ['Is this a long contract?', "We scope every engagement around outcomes, not lock-in. You'll always know what you're committing to before you start."],
]

function FaqSection({ items, label, title, text, className = '' }) {
  const [open, setOpen] = useState(0)
  return (
    <section className={`section contact-faq-section ${className}`}>
      <div className="wrapper">
        <SectionHeader label={label} title={title} text={text} />
        <div className="faq-list" data-reveal>
          {items.map(([question, answer], index) => {
            const isOpen = open === index
            return (
              <div className={`faq-row ${isOpen ? 'open' : ''}`} key={question}>
                <button type="button" className="faq-question" onClick={() => setOpen(isOpen ? -1 : index)} aria-expanded={isOpen}>
                  <span>{question}</span>
                  <b aria-hidden="true">{isOpen ? '−' : '+'}</b>
                </button>
                <p className="faq-answer" hidden={!isOpen}>{answer}</p>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}

// Privacy policy content reflects what this site actually does — the
// specific third-party tools wired up elsewhere in this file (EmailJS for
// the contact/inquiry forms, Zoho for VIP event RSVPs, GA4 and the Meta
// Pixel for analytics/advertising) — rather than generic boilerplate.
function PrivacyPage() {
  return (
    <section className="section legal-page">
      <div className="wrapper legal-wrapper">
        <p className="legal-kicker">Legal</p>
        <h1 className="legal-h1">Privacy Policy</h1>
        <p className="legal-updated">Last updated 6 October 2026</p>

        <div className="legal-body">
          <p>
            AI Catlyst Ltd (&ldquo;AI Catlyst&rdquo;, &ldquo;we&rdquo;, &ldquo;us&rdquo;, &ldquo;our&rdquo;) respects your privacy.
            This policy explains what personal information we collect through this website, how we use it, and the choices
            available to you, in line with the New Zealand Privacy Act 2020 and, for the Australian businesses we serve, the
            Australian Privacy Principles.
          </p>

          <h2>1. Information we collect</h2>
          <ul>
            <li>
              <strong>Contact and enquiry forms.</strong> When you use our contact form or the &ldquo;Talk to Our Experts&rdquo;
              form, we collect your name, email address, the solutions you&rsquo;re interested in, and any message you send us.
            </li>
            <li>
              <strong>Event RSVPs.</strong> If you register for an AI Catlyst event, your RSVP is submitted through a form
              hosted by Zoho, a third-party form provider, which collects your name, email, company, and phone number on our
              behalf. That submission is also governed by Zoho&rsquo;s own privacy practices.
            </li>
            <li>
              <strong>Automatically collected information.</strong> When you visit our site, Google Analytics and the Meta
              Pixel automatically collect technical information such as your general, IP-derived location, browser and
              device type, pages viewed, and referring website, to help us understand site usage and measure the
              effectiveness of our advertising.
            </li>
          </ul>

          <h2>2. How we use your information</h2>
          <ul>
            <li>To respond to enquiries and provide the information, strategy sessions, or solutions you request.</li>
            <li>To coordinate your attendance at events you register for.</li>
            <li>To measure and improve the performance of our advertising, including on Meta and Google.</li>
            <li>To understand how visitors use our site so we can improve it.</li>
            <li>To communicate with you about AI Catlyst where you&rsquo;ve asked us to, or where we have a legitimate interest in doing so.</li>
          </ul>

          <h2>3. Cookies and tracking technologies</h2>
          <p>Our site uses the following tracking technologies, which load automatically when you visit:</p>
          <ul>
            <li><strong>Google Analytics:</strong> standard web analytics, measuring site traffic and usage patterns.</li>
            <li><strong>Meta Pixel:</strong> measures the performance of our advertising and helps us show relevant ads to people who have visited our site.</li>
          </ul>
          <p>
            You can limit this tracking through your browser&rsquo;s cookie settings, Google&rsquo;s{' '}
            <a href="https://adssettings.google.com" target="_blank" rel="noreferrer" data-external>Ads Settings</a>, Meta&rsquo;s{' '}
            <a href="https://www.facebook.com/adpreferences" target="_blank" rel="noreferrer" data-external>ad preferences</a>,
            or a browser extension that blocks trackers.
          </p>

          <h2>4. Third parties we share information with</h2>
          <p>
            We don&rsquo;t sell your personal information. We share it only with the service providers who help us run our
            business, and only to the extent needed for them to provide their service:
          </p>
          <ul>
            <li>Google (Analytics)</li>
            <li>Meta (advertising measurement)</li>
            <li>EmailJS (delivers messages submitted through our contact and enquiry forms)</li>
            <li>Zoho (hosts the RSVP forms for our events)</li>
            <li>Vercel and Namecheap (our website hosting providers)</li>
          </ul>
          <p>We may also disclose information where required by law, to protect our rights, or in connection with a business transaction such as a merger or sale.</p>

          <h2>5. Data retention</h2>
          <p>We keep personal information only as long as reasonably necessary for the purposes described in this policy, or as required by law, after which we delete or anonymise it.</p>

          <h2>6. Data security</h2>
          <p>We take reasonable technical and organisational steps to protect the personal information we hold, but no method of transmission or storage is completely secure, and we can&rsquo;t guarantee absolute security.</p>

          <h2>7. International transfers</h2>
          <p>Some of the service providers listed above, including Google and Meta, store and process information on servers located outside New Zealand and Australia, including in the United States. By using our site, you consent to this transfer.</p>

          <h2>8. Your rights</h2>
          <p>
            Under the New Zealand Privacy Act 2020, and the Australian Privacy Principles where applicable, you have the
            right to ask us what personal information we hold about you, to request a correction, and to ask us to delete
            it. To exercise any of these rights, contact us at{' '}
            <a href="mailto:aicsupport1@aicatlyst.com">aicsupport1@aicatlyst.com</a>.
          </p>

          <h2>9. Children&rsquo;s privacy</h2>
          <p>Our site is intended for business audiences and isn&rsquo;t directed at children. We don&rsquo;t knowingly collect personal information from children.</p>

          <h2>10. Changes to this policy</h2>
          <p>We may update this policy from time to time. The &ldquo;last updated&rdquo; date at the top of this page reflects the most recent changes.</p>

          <h2>11. Contact us</h2>
          <p>
            If you have questions about this policy or how we handle your personal information, email us at{' '}
            <a href="mailto:aicsupport1@aicatlyst.com">aicsupport1@aicatlyst.com</a> or write to us in
            Takapuna, Auckland, New Zealand.
          </p>
        </div>
      </div>
    </section>
  )
}

function Testimonial() {
  return (
    <section className="section testimonial-section">
      <div className="wrapper">
        <figure className="testimonial" data-reveal>
          <blockquote>
            &ldquo;The AI Catlyst team made our entire website transformation effortless. The turnaround speed and attention to detail exceeded all my expectations. They truly understand what a modern finance business needs to stand out.&rdquo;
          </blockquote>
          <figcaption>
            <span className="testimonial-avatar" aria-hidden="true">MS</span>
            <span>
              <strong>Malini Sivananthan</strong>
              <span>Founder, Home Loan Advocate</span>
            </span>
          </figcaption>
        </figure>
      </div>
    </section>
  )
}

function Hero({ route, visual, openInquiry }) {
  const page = meta[route]
  return (
    <section className={`hero hero-${route}`}>
      <div className="hero-backdrop" aria-hidden="true">
        <span className="hero-glow hero-glow-a" />
        <span className="hero-glow hero-glow-b" />
        <span className="hero-grid" />
      </div>
      <div className="wrapper hero-inner">
        <div className="hero-copy">
          {route !== 'home' && <p className="hero-eyebrow">{page.eyebrow}</p>}
          <h1>
            {page.title && <span className="title-lead"><span>{page.title.trim()}</span></span>}
            {page.accent && <span className="title-accent"><span>{page.accent}</span></span>}
          </h1>
          <p className="hero-text">{page.text}</p>
          <div className="actions">
            {route === 'strategy' ? (
              <>
                <button className="button primary" type="button" onClick={() => openInquiry()}>Book a strategy call</button>
                <a className="button secondary" href="/solutions/">View solutions</a>
              </>
            ) : route === 'solutions' ? (
              <>
                <button className="button primary" type="button" onClick={() => openInquiry()}>Talk to an expert</button>
                <a className="button secondary" href="#solutions-groups" data-external>Browse the library</a>
              </>
            ) : route === 'contact' ? (
              <>
                <a className="button primary" href="tel:+6498757733">Call 09 875 7733</a>
                <a className="button secondary" href="#contact-form" data-external>Send a message</a>
              </>
            ) : (
              <>
                <button className="button primary" type="button" onClick={() => openInquiry()}>{page.cta}</button>
                <a className="button secondary" href="/solutions/">View solutions</a>
              </>
            )}
          </div>
          {route === 'home' && (
            <div className="hero-endorse">
              <a href="https://knightsmoveconsulting.com/" target="_blank" rel="noreferrer" data-external>
                <span>Part of</span>
                <strong>Knights Move Consulting Group</strong>
              </a>
              <span className="hero-endorse-base">Takapuna, Auckland<br />Serving New Zealand &amp; Australia</span>
            </div>
          )}
        </div>
        <div className="hero-visual">{visual}</div>
      </div>
    </section>
  )
}

function Statement({ label, text }) {
  const words = text.split(' ')
  return (
    <section className="section statement-section">
      <div className="wrapper">
        <p className="label">{label}</p>
        <p className="statement" style={{ '--n': words.length }}>
          {words.map((word, index) => (
            <span key={`${word}-${index}`} style={{ '--i': index }}>{word} </span>
          ))}
        </p>
      </div>
    </section>
  )
}

const homePanels = [
  {
    label: 'Strategy',
    title: 'An AI roadmap your leadership can fund with confidence.',
    text: 'We audit your operations to find where growth and savings are hiding, then build a capital-efficient plan that sequences every investment by return and risk.',
    points: ['Operational friction report', 'Ranked deployment matrix', 'ROI roadmap'],
    href: '/strategy/',
    cta: 'Explore strategy',
    tone: 'sky',
    image: 'strategy',
  },
  {
    label: 'Solutions',
    title: 'Ready-to-run systems that pay back in weeks.',
    text: 'Thirteen proven systems across sales, marketing, operations, and finance, including partner platforms like Aircall and Veeam, deployed into the tools your team already uses.',
    points: ['Sales and lead generation', 'Calls, comms, and data access', 'Finance and energy savings'],
    href: '/solutions/',
    cta: 'Browse solutions',
    tone: 'lavender',
    image: 'contact',
  },
  {
    label: 'Governance',
    title: 'AI that stays secure, compliant, and accountable.',
    text: 'Corporate AI policies, data guardrails, and risk frameworks tailored to your regulatory landscape, so scaling never exposes your downside.',
    points: ['Human approval on every outcome', 'Role-based data access', 'Audit-ready decision logs'],
    href: '/strategy/',
    cta: 'How we govern',
    tone: 'mist',
    image: 'governance',
  },
]

function SystemsGridVisual() {
  return (
    <div className="systems-grid-visual" aria-hidden="true">
      {solutions.map((item, i) => (
        <span className="systems-tile" key={item[0]} style={{ '--i': i }}>
          <SolutionMark item={item} />
          <b>{item[1]}</b>
        </span>
      ))}
      <span className="systems-tile systems-tile-total">
        <strong><CountUp value={solutions.length} /></strong>
        <b>ready to deploy</b>
      </span>
    </div>
  )
}

function PanelVisual({ kind }) {
  if (kind === 'strategy') return <img src={strategyImageSrc} alt="AI Catlyst strategists reviewing a roadmap with a client team" width="1424" height="819" loading="lazy" decoding="async" />
  if (kind === 'contact') return <SystemsGridVisual />
  return (
    <ul className="panel-checklist is-animated" aria-hidden="true">
      {governancePillars.map(([title, text, icon], i) => (
        <li key={title} style={{ '--i': i }}>
          <Icon name={icon} />
          <div>
            <strong>{title}</strong>
            <span>{text}</span>
          </div>
          <em className="checklist-state"><LucideCheck strokeWidth={3} /></em>
        </li>
      ))}
    </ul>
  )
}

function AdvisoryVisual({ index }) {
  const kinds = ['strategy', 'roadmap', 'governance']
  if (kinds[index] === 'strategy') return <RoadmapVisual compact />
  if (kinds[index] === 'governance') return <PanelVisual kind="governance" />
  return (
    <ol className="panel-flow" aria-hidden="true">
      {['Map current workflow', 'Find cost leakage', 'Design the AI layer', 'Integrate without downtime'].map((step, i) => (
        <li key={step} style={{ '--d': `${i * 90}ms` }}><span>{String(i + 1).padStart(2, '0')}</span>{step}</li>
      ))}
    </ol>
  )
}

function StackPanels({ label, title, panels }) {
  return (
    <section className="section stack-section">
      <div className="wrapper">
        <SectionHeader label={label} title={title} />
        <div className="stack">
          {panels.map((panel, index) => {
            const [lead, rest] = splitLead(panel.text)
            return (
              <article className={`stack-panel tone-${panel.tone} ${index % 2 ? 'is-flipped' : ''}`} key={panel.title} data-reveal>
                <div className="stack-copy">
                  <p className="stack-label"><b>{String(index + 1).padStart(2, '0')}</b><span>{panel.label}</span></p>
                  <h3>{panel.title}</h3>
                  <p><strong>{lead}</strong>{rest ? ` ${rest}` : ''}</p>
                  <ul className="stack-points">
                    {panel.points.map((point) => <li key={point}><Icon name="tick" />{point}</li>)}
                  </ul>
                  {panel.href && <a className="text-link" href={panel.href}>{panel.cta} <span aria-hidden="true">&rarr;</span></a>}
                </div>
                <div className={`stack-visual ${panel.image ? `is-${panel.image}` : ''}`}>
                  {panel.visual || <PanelVisual kind={panel.image} />}
                </div>
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}

function SectionHeader({ label, title, text }) {
  return (
    <div className="section-header" data-reveal>
      {label && <p className="label">{label}</p>}
      <h2>{title}</h2>
      {text && <p>{text}</p>}
    </div>
  )
}

const triadSkills = [
  ['Cash flow', 'Cost structure', 'Financial discipline'],
  ['Process mapping', 'Integration', 'Zero disruption'],
  ['AI data systems', 'Automation', 'Structured LLMs'],
]

function Triad() {
  return (
    <section className="section triad-section">
      <div className="wrapper">
        <SectionHeader label="How we're built" title="The core triad." text="Business transformation needs commercial discipline, enterprise architecture, and modern technology working as one delivery team." />
        <div className="triad-cards">
          {triad.map(([, title, text], index) => {
            const [kicker, role] = title.split(/:\s+/)
            const [lead, rest] = splitLead(text)
            return (
              <article className="triad-card" key={title} data-reveal style={{ '--d': `${index * 110}ms` }}>
                <span className="triad-tag">{kicker.replace(/^The\s+/, '')}</span>
                <h3>{role}</h3>
                <p><strong>{lead}</strong> {rest}</p>
                <ul className="triad-skills">
                  {triadSkills[index].map((skill) => <li key={skill}>{skill}</li>)}
                </ul>
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}

function OperatingJourney() {
  return (
    <section className="section journey-section">
      <div className="wrapper">
        <SectionHeader label="Operating journey" title="Four stages, from first audit to compounding returns." />
        <ol className="journey-steps" data-reveal>
          {journey.map(([title, text], index) => (
            <li key={title}>
              <span className="journey-index">{String(index + 1).padStart(2, '0')}</span>
              <h3>{title}</h3>
              <p>{text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}

function ExpertPartnership() {
  return (
    <section className="section validation-section">
      <div className="wrapper validation-panel">
        <div className="validation-copy" data-reveal>
          <p className="label">Partnership</p>
          <h2>Sector-agnostic by design. Expert-driven by partnership.</h2>
          <p>We don&rsquo;t claim to understand your market better than you do. We build around the people who already know it, then add what they don&rsquo;t have time to build themselves.</p>
        </div>
        <div className="handshake" data-reveal style={{ '--d': '120ms' }}>
          <div className="handshake-col">
            <span>Your experts bring</span>
            <ul>
              <li>Customer knowledge</li>
              <li>Market mechanics</li>
              <li>Operational bottlenecks</li>
            </ul>
          </div>
          <div className="handshake-plus" aria-hidden="true">+</div>
          <div className="handshake-col is-ours">
            <span>AI Catlyst brings</span>
            <ul>
              <li>Commercial strategy</li>
              <li>Solutions architecture</li>
              <li>Proven AI systems</li>
            </ul>
          </div>
          <p className="handshake-result">Measurable efficiencies and a return you can see quickly.</p>
        </div>
      </div>
    </section>
  )
}

function StrategySequencer() {
  return (
    <section className="section strategy-lane-section">
      <div className="wrapper strategy-lane">
        <SectionHeader label="Prioritisation" title="Every recommendation moves through a clear decision lane." text="An AI roadmap should be easy for leadership to understand, fund, and sequence." />
        <StrategyDecisionMatrix />
      </div>
    </section>
  )
}

const governancePillars = [
  ['Human approval', 'Nothing ships without a person signing off on the outcome.', 'check'],
  ['Data privacy', 'Encrypted access paths keep sensitive records visible only to the people who need them.', 'lock'],
  ['Access roles', 'Team-level visibility means each person sees only what their role requires.', 'users'],
  ['Compliance evidence', 'Every decision is logged, so audits and executive sign-off are straightforward.', 'file'],
]

function GovernanceLab() {
  return (
    <section className="section governance-section">
      <div className="wrapper">
        <div className="governance-intro" data-reveal>
          <div>
            <p className="label">Governance</p>
            <h2>Governance that keeps AI useful, secure, and commercially accountable.</h2>
          </div>
          <p>{advisory[2][1]}</p>
        </div>
        <div className="governance-pillars">
          {governancePillars.map(([title, text, icon]) => (
            <article key={title} className="governance-pillar" data-reveal>
              <i className="pillar-icon"><Icon name={icon} /></i>
              <h3>{title}</h3>
              <p>{text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

function SolutionMark({ item }) {
  const [name, , , , , logo] = item
  if (logo) return <span className="solution-mark is-logo"><img src={logo} alt={`${name} logo`} loading="lazy" decoding="async" /></span>
  return <span className="solution-mark"><Icon name={solutionIcons[name] || 'node'} /></span>
}

const featuredSystems = ['Aircall', 'Veeam', 'esave.ai', 'Arrivo', 'RaechalAI', 'AIC Sales Grow', 'AIC Fin Master', 'AIC Comms Grow']

function SolutionsBento({ openInquiry }) {
  const [active, setActive] = useState(null)
  const items = featuredSystems.map((name) => solutions.find((item) => item[0] === name)).filter(Boolean)
  const counts = ['growth', 'efficiency'].map((key) => solutions.filter((item) => item[4] === key).length)
  return (
    <section className="section bento-section">
      <div className="wrapper">
        <div className="section-split">
          <SectionHeader label="Ready to deploy" title="Systems that start paying back in weeks, not years." text="Strategy handles the architecture. These ready-to-run systems deliver the practical outcomes. Select one to see what it does." />
        </div>
        <div className="bento">
          <a className="bento-feature" href="/solutions/" data-reveal>
            <span className="bento-feature-label">The library</span>
            <strong className="bento-count"><CountUp value={solutions.length} /></strong>
            <span className="bento-feature-title">ready-to-deploy systems</span>
            <span className="bento-split">
              <span><b><CountUp value={counts[0]} /></b> growth</span>
              <span><b><CountUp value={counts[1]} /></b> efficiency</span>
            </span>
            <span className="bento-feature-logos" aria-hidden="true">
              {solutions.filter((item) => item[5]).map((item) => <img key={item[0]} src={item[5]} alt="" loading="lazy" decoding="async" />)}
            </span>
            <span className="bento-feature-cta">Explore all systems <span aria-hidden="true">&rarr;</span></span>
          </a>
          {items.map((item, index) => (
            <button type="button" className="bento-tile" key={item[0]} data-reveal style={{ '--d': `${(index % 4) * 70}ms` }} onClick={() => setActive(item)}>
              <SolutionMark item={item} />
              <strong>{item[0]}</strong>
              <em>{item[2]}</em>
              <LucideArrowUpRight className="bento-arrow" strokeWidth={1.75} aria-hidden="true" />
            </button>
          ))}
        </div>
      </div>
      <SolutionInfoModal item={active} onClose={() => setActive(null)} openInquiry={openInquiry} />
    </section>
  )
}

function AdvisoryCard({ title, text, deliverable }) {
  const [lead, rest] = splitLead(text)
  return (
    <article className="advisory-card" data-reveal>
      <h3>{title}</h3>
      <p><strong>{lead}</strong> {rest}</p>
      <div className="advisory-deliverable">
        <span>Deliverables</span>
        <ul>
          {splitList(deliverable).map((item) => <li key={item}>{item}</li>)}
        </ul>
      </div>
    </article>
  )
}

function SolutionCard({ item }) {
  const [name, , purpose, text] = item
  const [lead, rest] = splitLead(text)

  return (
    <article className="solution-card" id={slugify(name)} data-reveal>
      <SolutionMark item={item} />
      <h3>{name}</h3>
      <p className="solution-purpose-line">{purpose}</p>
      <p className="solution-benefit-line">{lead}</p>
      {rest && <p className="solution-detail-line">{rest}</p>}
    </article>
  )
}

function SolutionsGroups() {
  const groups = [
    { key: 'growth', title: 'Growth', text: 'Systems that help you bring in more business.' },
    { key: 'efficiency', title: 'Efficiency', text: 'Systems that save time and reduce cost.' },
  ]
  return (
    <div className="solutions-groups">
      {groups.map((group) => {
        const items = solutions.filter((item) => item[4] === group.key)
        return (
          <div className="solutions-group" key={group.key}>
            <div className="category-head" data-reveal>
              <h3>{group.title}</h3>
              <p>{group.text}</p>
              <span>{items.length} systems</span>
            </div>
            <div className="solution-grid">
              {items.map((item) => <SolutionCard item={item} key={item[0]} />)}
            </div>
          </div>
        )
      })}
    </div>
  )
}

const pressureMap = [
  ['Revenue', 'Leads go cold, follow-up is slow, and the pipeline depends on manual effort.', ['AIC Sales Grow', 'AIC Qual Leads', 'AIC Lead Magnet LinkedIn'], 'Pipeline speed'],
  ['Marketing', 'Content and ads take too long to produce, and the website under-performs.', ['AIC Media Grow', 'AIC Web Moderniser', 'RaechalAI'], 'Campaign output'],
  ['Operations', 'Knowledge lives in people\'s heads, calls get missed, and data is exposed.', ['AIC Comms Grow', 'AIC Data Access', 'Aircall', 'Arrivo', 'Veeam'], 'Workflow memory'],
  ['Finance', 'Costs creep up unnoticed and cash flow is hard to see ahead.', ['AIC Fin Master', 'esave.ai'], 'Expense control'],
]

function PressureExplorer() {
  const [active, setActive] = useState(0)
  const [auto, setAuto] = useState(true)
  const [ref, inView] = useInView({ threshold: 0.3 })

  useEffect(() => {
    if (!auto || !inView || prefersReducedMotion()) return undefined
    const timer = setInterval(() => setActive((current) => (current + 1) % pressureMap.length), 4200)
    return () => clearInterval(timer)
  }, [auto, inView])

  const choose = (index) => {
    setAuto(false)
    setActive(index)
  }

  const [title, problem, systems, outcome] = pressureMap[active]
  const matched = systems.map((name) => solutions.find((item) => item[0] === name)).filter(Boolean)

  return (
    <section className="section selector-section">
      <div className="wrapper" ref={ref}>
        <SectionHeader label="Find your fit" title="Pick the business pressure. The right system becomes obvious." />
        <div className="explorer" data-reveal>
          <div className="explorer-tabs" role="tablist" aria-label="Business pressure">
            {pressureMap.map(([name], index) => (
              <button
                key={name}
                type="button"
                role="tab"
                aria-selected={index === active}
                className={`explorer-tab ${index === active ? 'is-active' : ''} ${index === active && auto && inView ? 'is-timed' : ''}`}
                onClick={() => choose(index)}
              >
                <span>{name}</span>
                <i aria-hidden="true" />
              </button>
            ))}
          </div>
          <div className="explorer-panel" role="tabpanel" key={title}>
            <div className="explorer-summary">
              <p className="label">{title}</p>
              <h3>{problem}</h3>
              <p className="explorer-outcome">Outcome: <strong>{outcome}</strong></p>
            </div>
            <ul className="explorer-systems">
              {matched.map((item, index) => (
                <li key={item[0]} style={{ '--d': `${index * 70}ms` }}>
                  <SolutionMark item={item} />
                  <div>
                    <strong>{item[0]}</strong>
                    <span>{item[2]}</span>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}

function ImplementationSprint() {
  const steps = [
    ['Scope', 'Agree integration boundaries and what success looks like.'],
    ['Secure', 'Check every data pipeline before anything connects.'],
    ['Govern', 'Set approval controls and who can see what.'],
    ['Launch', 'Go live with zero downtime on your existing systems.'],
  ]
  return (
    <section className="section rollout-section">
      <div className="wrapper rollout-panel">
        <div className="rollout-copy" data-reveal>
          <p className="label">Rollout</p>
          <h2>How we roll it out.</h2>
          <p>Every new system launches with a careful, hands-on rollout. Our Solution Transformers manage every integration point directly, so your existing systems stay up and your data stays secure.</p>
        </div>
        <ol className="rollout-steps" data-reveal>
          {steps.map(([title, text], index) => (
            <li key={title}>
              <span>{String(index + 1).padStart(2, '0')}</span>
              <div>
                <strong>{title}</strong>
                <p>{text}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}

function ClosingCta({ openInquiry, title, text }) {
  return (
    <section className="section cta-section">
      <div className="wrapper cta-panel" data-reveal>
        <div className="cta-copy">
          <h2>{title}</h2>
          <p>{text}</p>
        </div>
        <div className="cta-actions">
          <button className="button light" type="button" onClick={() => openInquiry()}>Talk to an expert</button>
          <a className="cta-phone" href="tel:+6498757733">or call 09 875 7733</a>
        </div>
      </div>
    </section>
  )
}

const iconMap = {
  pipeline: LucideFilter,
  media: LucideClapperboard,
  web: LucideGlobe,
  lead: LucideUserPlus,
  memory: LucideMessages,
  data: LucideDatabase,
  finance: LucideLineChart,
  search: LucideSearch,
  check: LucideBadgeCheck,
  node: LucideNetwork,
  shield: LucideShieldCheck,
  target: LucideTarget,
  workflow: LucideWorkflow,
  quote: LucideQuote,
  phone: LucidePhone,
  pin: LucideMapPin,
  lock: LucideLock,
  users: LucideUsers,
  file: LucideFileCheck,
  tick: LucideCheck,
}

// LinkedIn is a trademarked brand mark, not a generic UI glyph, so it's kept
// as a hand-drawn "in" badge rather than pulled from the icon library.
function LinkedinMark(props) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" {...props}>
      <path d="M5 9v10" />
      <path d="M5 5v.01" />
      <path d="M10 19v-7c0-2 1.2-3 3-3s3 1.2 3 3v7" />
      <path d="M10 9v10" />
    </svg>
  )
}

function Icon({ name }) {
  if (name === 'linkedin') return <LinkedinMark className="icon" aria-hidden="true" />
  const IconComponent = iconMap[name] || LucideNetwork
  return <IconComponent className="icon" strokeWidth={1.5} aria-hidden="true" />
}

const activityFeed = [
  ['Aircall', 'After-hours call answered, summarised and logged to the CRM'],
  ['AIC Sales Grow', 'New enquiry scored and a tailored reply drafted'],
  ['AIC Fin Master', 'Duplicate supplier charge flagged for review'],
  ['Veeam', 'Backup verified and a clean recovery point locked'],
  ['esave.ai', 'Building energy schedule optimised overnight'],
  ['AIC Comms Grow', 'Meeting decisions turned into tracked tasks'],
]

function useCycle(length, interval = 2800) {
  const [index, setIndex] = useState(0)
  useEffect(() => {
    if (prefersReducedMotion()) return undefined
    const timer = setInterval(() => setIndex((current) => (current + 1) % length), interval)
    return () => clearInterval(timer)
  }, [length, interval])
  return index
}

function PartnerStrip() {
  const partners = solutions.filter((item) => item[5])
  const counts = ['growth', 'efficiency'].map((key) => solutions.filter((item) => item[4] === key).length)
  return (
    <div className="partner-panel">
      <dl className="partner-stats">
        <div><dt>Systems</dt><dd><CountUp value={solutions.length} /></dd></div>
        <div><dt>Growth</dt><dd><CountUp value={counts[0]} /></dd></div>
        <div><dt>Efficiency</dt><dd><CountUp value={counts[1]} /></dd></div>
      </dl>
      <div className="partner-logos-wrap">
        <p className="partner-caption">Includes partner platforms</p>
        <ul className="partner-logos">
          {partners.map(([name, , , , , logo]) => (
            <li key={name}><img src={logo} alt={name} loading="eager" decoding="async" /></li>
          ))}
        </ul>
      </div>
    </div>
  )
}

function ActivityCard({ className = '' }) {
  const index = useCycle(activityFeed.length)
  const [system, event] = activityFeed[index]
  const item = solutions.find((entry) => entry[0] === system)
  return (
    <div className={`orbit-feed ${className}`} key={system} aria-hidden="true">
      {item && <SolutionMark item={item} />}
      <div>
        <strong>{system}</strong>
        <span>{event}</span>
      </div>
    </div>
  )
}

function HomeVisual() {
  return (
    <div className="photo-visual photo-home">
      <span className="photo-glow" aria-hidden="true" />
      <div className="hero-image-drift">
        <img src={heroImageSrc} alt="Business owners and founders AI Catlyst works with" width="1258" height="959" loading="eager" decoding="async" fetchPriority="high" />
      </div>
      <ActivityCard className="photo-feed" />
      <div className="orbit-badge photo-badge" aria-hidden="true">
        <b><CountUp value={solutions.length} /></b>
        <span>systems connected</span>
      </div>
    </div>
  )
}

function SystemsMarquee() {
  const row = (hidden) => (
    <ul className="marquee-row" aria-hidden={hidden || undefined}>
      {solutions.map((item) => (
        <li key={item[0]}>
          <SolutionMark item={item} />
          <span>{item[0]}</span>
        </li>
      ))}
    </ul>
  )
  return (
    <section className="marquee-section" aria-label="Systems we deploy">
      <div className="wrapper marquee-head">
        <p>Systems we deploy and support</p>
        <a href="/solutions/">View all {solutions.length} &rarr;</a>
      </div>
      <div className="marquee">
        <div className="marquee-track">
          {row(false)}
          {row(true)}
        </div>
      </div>
    </section>
  )
}

function RoadmapVisual({ compact = false }) {
  const stages = ['Audit', 'Architect', 'Deploy', 'Compound']
  return (
    <div className={`roadmap-visual ${compact ? 'is-compact' : ''}`} aria-hidden="true">
      <div className="roadmap-head">
        <span className="roadmap-dot" />
        <strong>AI roadmap</strong>
        <em>Return over time</em>
      </div>
      <div className="roadmap-chart">
        <svg viewBox="0 0 400 200" preserveAspectRatio="none">
          <defs>
            <linearGradient id="roadmap-line" x1="0" x2="1" y1="0" y2="0">
              <stop offset="0%" stopColor="#0078c8" />
              <stop offset="55%" stopColor="#1c1c8e" />
              <stop offset="100%" stopColor="#833ac6" />
            </linearGradient>
            <linearGradient id="roadmap-fill" x1="0" x2="0" y1="0" y2="1">
              <stop offset="0%" stopColor="#0047a0" stopOpacity="0.22" />
              <stop offset="100%" stopColor="#0047a0" stopOpacity="0" />
            </linearGradient>
          </defs>
          {[40, 80, 120, 160].map((y) => <line key={y} className="roadmap-grid" x1="0" x2="400" y1={y} y2={y} />)}
          <path className="roadmap-area" d="M0,178 C60,176 90,170 130,150 C180,124 210,128 250,96 C300,58 340,44 400,18 L400,200 L0,200 Z" fill="url(#roadmap-fill)" />
          <path className="roadmap-line" d="M0,178 C60,176 90,170 130,150 C180,124 210,128 250,96 C300,58 340,44 400,18" stroke="url(#roadmap-line)" pathLength="1" />
        </svg>
        {stages.map((stage, i) => (
          <span className="roadmap-stage" key={stage} style={{ '--x': `${12 + i * 25}%`, '--y': `${[86, 70, 46, 20][i]}%`, '--d': `${0.6 + i * 0.55}s` }}>
            <i />
            <b>{stage}</b>
          </span>
        ))}
      </div>
      <div className="roadmap-bars">
        {[['Growth value', 86], ['Cost removal', 72], ['Risk exposure', 38]].map(([label, value], i) => (
          <div key={label} style={{ '--v': `${value}%`, '--d': `${1.2 + i * 0.25}s` }}>
            <span>{label}</span>
            <i><b /></i>
          </div>
        ))}
      </div>
      {!compact && <div className="roadmap-chip"><Icon name="tick" /> Investment sequence ranked</div>}
    </div>
  )
}

function StrategyVisual() {
  return (
    <div className="photo-visual photo-strategy">
      <span className="photo-glow" aria-hidden="true" />
      <img src={strategyImageSrc} alt="AI Catlyst strategists reviewing a roadmap with a client team" width="1424" height="819" loading="eager" decoding="async" fetchPriority="high" />
      <div className="photo-roadmap"><RoadmapVisual compact /></div>
    </div>
  )
}

function StrategyDecisionMatrix() {
  const inputs = [
    ['Pressure', 'Where the business is losing time, money, or customers.'],
    ['ROI score', 'Expected return against the cost to build and run.'],
    ['Risk gate', 'Data, compliance, and operational exposure.'],
    ['Launch order', 'What ships first so early wins fund the rest.'],
  ]
  const outputs = [['Growth value', 86], ['Cost removal', 72], ['Risk exposure', 38]]
  return (
    <div className="decision-board" data-reveal>
      <ol className="decision-inputs">
        {inputs.map(([title, text], index) => (
          <li key={title}>
            <span>{String(index + 1).padStart(2, '0')}</span>
            <div>
              <strong>{title}</strong>
              <p>{text}</p>
            </div>
          </li>
        ))}
      </ol>
      <div className="decision-output">
        <p className="label">Example output</p>
        <h3>A ranked investment sequence</h3>
        <p>Each initiative is scored the same way, so leadership can compare options side by side.</p>
        <div className="decision-bars">
          {outputs.map(([label, score]) => (
            <div key={label}>
              <span><small>{label}</small><b><CountUp value={score} /></b></span>
              <i><b style={{ '--score': `${score}%` }} /></i>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

const chatScript = [
  ['them', 'Our team loses hours every week on manual follow-up.'],
  ['us', 'That sounds like a pipeline problem. AIC Sales Grow and AIC Qual Leads are a strong fit.'],
  ['them', 'Can we start small and see results first?'],
  ['us', 'Yes. We scope every engagement around outcomes, not lock-in.'],
]

function ChatVisual({ compact = false }) {
  const [step, setStep] = useState(prefersReducedMotion() ? chatScript.length : 0)
  useEffect(() => {
    if (prefersReducedMotion()) return undefined
    const timer = setInterval(() => setStep((current) => (current >= chatScript.length + 2 ? 0 : current + 1)), 1700)
    return () => clearInterval(timer)
  }, [])
  const shown = chatScript.slice(0, Math.min(step, chatScript.length))
  const typing = step < chatScript.length
  return (
    <div className={`chat-visual ${compact ? 'is-compact' : ''}`} aria-hidden="true">
      <div className="chat-window">
        <div className="chat-head">
          <span className="chat-avatar"><img src={markSrc} alt="" width="40" height="40" /></span>
          <div>
            <strong>AI Catlyst team</strong>
            <span><i /> Usually replies the same day</span>
          </div>
        </div>
        <div className="chat-body">
          {shown.map(([who, text], i) => (
            <p className={`chat-bubble is-${who}`} key={`${i}-${text}`}>{text}</p>
          ))}
          {typing && (
            <p className={`chat-bubble is-${chatScript[step]?.[0] || 'us'} is-typing`}><i /><i /><i /></p>
          )}
        </div>
      </div>
      {!compact && <div className="chat-call">
        <span className="chat-call-icon"><Icon name="phone" /></span>
        <div>
          <span>Or call us</span>
          <strong>09 875 7733</strong>
        </div>
      </div>}
    </div>
  )
}

function ContactVisual() {
  return (
    <div className="photo-visual photo-contact">
      <span className="photo-glow" aria-hidden="true" />
      <img src={contactImageSrc} alt="The AI Catlyst team, ready to help with your business" width="1187" height="719" loading="eager" decoding="async" fetchPriority="high" />
      <div className="photo-chat"><ChatVisual compact /></div>
      <div className="chat-call photo-call" aria-hidden="true">
        <span className="chat-call-icon"><Icon name="phone" /></span>
        <div>
          <span>Call us</span>
          <strong>09 875 7733</strong>
        </div>
      </div>
    </div>
  )
}

function useModalBehaviour(open, onClose) {
  useEffect(() => {
    if (!open) return undefined
    document.body.classList.add('modal-open')
    const onKey = (event) => {
      if (event.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.classList.remove('modal-open')
      window.removeEventListener('keydown', onKey)
    }
  }, [open, onClose])
}

function SolutionInfoModal({ item, onClose, openInquiry }) {
  useModalBehaviour(Boolean(item), onClose)
  if (!item) return null
  const [name, , purpose, text, category] = item
  const [lead, rest] = splitLead(text)
  const pressure = pressureMap.find(([, , systems]) => systems.includes(name))

  return (
    <div className="modal" role="dialog" aria-modal="true" aria-labelledby="solution-info-title">
      <button className="modal-backdrop" type="button" aria-label="Close" onClick={onClose} />
      <div className="modal-panel solution-info-panel">
        <button className="modal-close" type="button" aria-label="Close" onClick={onClose}><LucideX strokeWidth={1.75} /></button>
        <div className="solution-info-head">
          <SolutionMark item={item} />
          <div>
            <span className="solution-info-tag">{category === 'growth' ? 'Growth system' : 'Efficiency system'}</span>
            <h2 id="solution-info-title">{name}</h2>
          </div>
        </div>
        <p className="solution-info-purpose">{purpose}</p>
        <p className="solution-info-lead">{lead}</p>
        {rest && <p className="solution-info-rest">{rest}</p>}
        {pressure && (
          <div className="solution-info-fit">
            <span>Best for</span>
            <strong>{pressure[0]} pressure</strong>
            <em>{pressure[3]}</em>
          </div>
        )}
        <div className="modal-actions solution-info-actions">
          <button className="button primary" type="button" onClick={() => { onClose(); openInquiry(name) }}>Discuss {name}</button>
          <a className="button secondary" href="/solutions/" onClick={onClose}>See all solutions</a>
        </div>
      </div>
    </div>
  )
}

function InquiryModal({ open, initialSolution, onClose }) {
  const [selected, setSelected] = useState(() => initialSolution ? [initialSolution] : [])
  const [note, setNote] = useState('')
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [status, setStatus] = useState('idle')
  useModalBehaviour(open, onClose)

  const toggle = (solutionName) => {
    setSelected((current) => current.includes(solutionName) ? current.filter((item) => item !== solutionName) : [...current, solutionName])
  }

  const submit = (event) => {
    event.preventDefault()
    setStatus('sending')
    emailjs.send(EMAILJS_SERVICE_ID, EMAILJS_TEMPLATE_ID, {
      from_name: name,
      from_email: email,
      solutions: selected.length ? selected.join(', ') : 'Not specified',
      notes: note.trim() || 'No additional notes added.',
    }).then(() => {
      setStatus('sent')
    }).catch(() => {
      setStatus('error')
    })
  }

  if (!open) return null

  const aside = (
    <aside className="inquiry-aside">
      <img src={logoSrc} alt="AI Catlyst" className="inquiry-logo" width="150" height="41" />
      <h3>Talk to an expert</h3>
      <p>Tell us where the pressure sits. A specialist will come back to you directly.</p>
      <ol className="inquiry-steps">
        <li><b>1</b><span>Share what you want to improve</span></li>
        <li><b>2</b><span>We match the right systems</span></li>
        <li><b>3</b><span>You decide what happens next</span></li>
      </ol>
      <div className="inquiry-contact">
        <span>Prefer to talk now?</span>
        <a href="tel:+6498757733">09 875 7733</a>
      </div>
    </aside>
  )

  if (status === 'sent') {
    return (
      <div className="modal" role="dialog" aria-modal="true" aria-labelledby="inquiry-title">
        <button className="modal-backdrop" type="button" aria-label="Close inquiry" onClick={onClose} />
        <div className="modal-panel inquiry-panel inquiry-success">
          <button className="modal-close" type="button" aria-label="Close inquiry" onClick={onClose}><LucideX strokeWidth={1.75} /></button>
          <span className="success-mark"><LucideCheck strokeWidth={2.25} /></span>
          <h2 id="inquiry-title">Message sent.</h2>
          <p>Thanks, {name || 'there'}. We&rsquo;ve received your inquiry and a specialist will be in touch shortly.</p>
          <div className="modal-actions">
            <button className="button primary" type="button" onClick={onClose}>Done</button>
          </div>
        </div>
      </div>
    )
  }

  const groups = [['growth', 'Growth'], ['efficiency', 'Efficiency']]

  return (
    <div className="modal" role="dialog" aria-modal="true" aria-labelledby="inquiry-title">
      <button className="modal-backdrop" type="button" aria-label="Close inquiry" onClick={onClose} />
      <div className="modal-panel inquiry-panel">
        <button className="modal-close" type="button" aria-label="Close inquiry" onClick={onClose}><LucideX strokeWidth={1.75} /></button>
        {aside}
        <form className="inquiry-form" onSubmit={submit}>
          <h2 id="inquiry-title">What can we help with?</h2>
          <p>Pick any systems you&rsquo;re curious about, or just leave a note.</p>
          <div className="inquiry-fields">
            <label className="note-field">
              <span>Your name</span>
              <input type="text" value={name} onChange={(event) => setName(event.target.value)} required placeholder="Jane Smith" autoComplete="name" />
            </label>
            <label className="note-field">
              <span>Your email</span>
              <input type="email" value={email} onChange={(event) => setEmail(event.target.value)} required placeholder="jane@company.com" autoComplete="email" />
            </label>
          </div>
          {groups.map(([key, title]) => (
            <fieldset className="inquiry-group" key={key}>
              <legend>{title}</legend>
              <div className="inquiry-options">
                {solutions.filter((item) => item[4] === key).map((item) => {
                  const isOn = selected.includes(item[0])
                  return (
                    <label key={item[0]} className={isOn ? 'selected' : ''}>
                      <input type="checkbox" checked={isOn} onChange={() => toggle(item[0])} />
                      <span className="option-check" aria-hidden="true"><LucideCheck strokeWidth={3} /></span>
                      <span>{item[0]}</span>
                    </label>
                  )
                })}
              </div>
            </fieldset>
          ))}
          <label className="note-field">
            <span>Notes</span>
            <textarea value={note} onChange={(event) => setNote(event.target.value)} rows="4" placeholder="Tell us what you want to improve, automate, or understand first." />
          </label>
          {status === 'error' && <p className="inquiry-error">Something went wrong sending your message. Please try again, or call us on 09 875 7733.</p>}
          <div className="modal-actions">
            <span className="inquiry-count">{selected.length ? `${selected.length} selected` : 'No systems selected'}</span>
            <button className="button secondary" type="button" onClick={onClose}>Cancel</button>
            <button className="button primary" type="submit" disabled={status === 'sending'}>
              {status === 'sending' ? 'Sending…' : 'Send inquiry'}
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}

// ---------------------------------------------------------------------------
// VIP event landing page, standalone and unlisted (see meta['vip-evening'] and
// the App() route branch for how it's kept out of nav/sitemap/search).
// Branded Aircall x AI Catlyst (Aircall leads the lockup, both logos used
// as-is, no recoloring). Written and styled to read as an actual invitation:
// the event name is the centrepiece, the language is formal rather than
// marketing copy, sections alternate between a dark navy editorial mode and
// a light paper mode, and lists are hairline-divided rather than icon-badge
// grids. RSVP always opens the Zoho form in a new tab; nothing is embedded
// in-page.
// ---------------------------------------------------------------------------

const VIP_RSVP_URL = 'https://forms.zohopublic.com.au/aicsupport1aica1/form/TheModernRevOpsVoiceIntelligenceVIPEvening/formperma/xNioetQGv1R0l2-Ggc8smiQFh8tyK5th-HpfhnLnenI'

const vipAudienceTitles = ['Founders and chief executives', 'Managing directors', 'Heads of sales', 'Heads of customer service']

const vipProblems = [
  ['Missed calls, missed revenue', 'Every unanswered enquiry is a lead that quietly goes to a competitor instead.'],
  ['Follow up that arrives too late', 'By the time someone gets back to a lead, the moment of interest has already passed.'],
  ['Customer context scattered everywhere', 'Call notes, CRM records and support tickets live in different systems that never talk to each other.'],
  ['No visibility into real conversations', 'Leadership cannot see what is actually being said on sales and service calls, only what gets typed up afterwards.'],
]

const vipDemoTopics = [
  ['AI voice agents', 'Handling inbound enquiries around the clock, including after hours.'],
  ['Lead qualification', 'Automated, consistent qualification from the moment a conversation starts.'],
  ['Intelligent routing and handover', 'Calls reach the right person with full context, every time.'],
  ['Call summaries and scoring', 'AI generated summaries, scoring and follow up actions after every call.'],
  ['Zoho, HubSpot and Zendesk integrations', 'Conversations synced automatically into the systems your team already uses.'],
  ['Conversation visibility', 'Real oversight across sales and service conversations, not just what gets typed up.'],
]

function VipRsvpButton({ children, className = '' }) {
  return (
    <a className={`button primary vip-btn ${className}`} href={VIP_RSVP_URL} target="_blank" rel="noreferrer" data-external>
      {children}
    </a>
  )
}

function VipBrandLockup() {
  return (
    <div className="vip-brand-lockup">
      <img src={aircallLogoSrc} alt="Aircall" className="vip-brand-logo vip-brand-logo-aircall" width="100" height="28" loading="eager" decoding="async" />
      <span className="vip-brand-x" aria-hidden="true">×</span>
      <img src={logoSrc} alt="AI Catlyst" className="vip-brand-logo" width="116" height="32" loading="eager" decoding="async" />
    </div>
  )
}

function VipHeader() {
  return (
    <header className="vip-header">
      <div className="vip-header-inner">
        <VipBrandLockup />
        <VipRsvpButton className="vip-btn-compact vip-btn-ghost">RSVP</VipRsvpButton>
      </div>
    </header>
  )
}

function VipOrnament() {
  const bars = Array.from({ length: 9 }, (_, i) => i)
  return (
    <span className="vip-ornament" aria-hidden="true">
      {bars.map((i) => (
        <i key={i} style={{ '--i': i }} />
      ))}
    </span>
  )
}

function VipHero() {
  return (
    <section className="vip-hero">
      <div className="vip-hero-inner">
        <p className="vip-kicker">Aircall and AI Catlyst</p>
        <p className="vip-preline">You are invited to</p>
        <h1 className="vip-h1">The Modern RevOps &amp; Voice Intelligence VIP Evening</h1>
        <VipOrnament />
        <p className="vip-hero-sub">
          A private evening on how AI voice agents and connected call intelligence are changing the way sales and service teams work.
        </p>
        <div className="vip-audience">
          <span className="vip-audience-label">Who this is for</span>
          <p className="vip-audience-titles">
            {vipAudienceTitles.map((title, index) => (
              <Fragment key={title}>
                <span className="vip-audience-title">{title}</span>
                {index < vipAudienceTitles.length - 1 && <span className="vip-audience-sep"> · </span>}
              </Fragment>
            ))}
          </p>
        </div>
        <div className="vip-detail-block">
          <div className="vip-detail-row">
            <span className="vip-detail-label">Date</span>
            <span>Thursday, 15 October 2026</span>
          </div>
          <div className="vip-detail-row">
            <span className="vip-detail-label">Time</span>
            <span>6 until 8 in the evening, NZDT</span>
          </div>
          <div className="vip-detail-row">
            <span className="vip-detail-label">Venue</span>
            <span>The Churchill Room, The Fox, Auckland CBD</span>
          </div>
        </div>
        <div className="vip-hero-actions">
          <VipRsvpButton className="vip-btn-lg">Reserve Your Place</VipRsvpButton>
          <span className="vip-hero-note">By invitation only. Attendance, drinks and canapés are complimentary.</span>
        </div>
      </div>
    </section>
  )
}

function VipNetworking() {
  return (
    <section className="vip-section vip-networking">
      <div className="vip-section-inner">
        <p className="vip-eyebrow">The room</p>
        <p className="vip-statement">A small, closed gathering. Not a trade show.</p>
        <p className="vip-section-sub">
          Every guest is personally invited, so the conversation over drinks is often just as valuable as the demonstration itself.
        </p>
        <div className="vip-inline-list">
          <div>
            <h3>A curated guest list</h3>
            <p>Every attendee is a founder, executive, or sales and service leader from across Auckland.</p>
          </div>
          <div>
            <h3>Time set aside to talk</h3>
            <p>Drinks and canapés either side of the demonstration, so the conversation has room to continue.</p>
          </div>
          <div>
            <h3>Direct access</h3>
            <p>Talk with Rehan Wickremeratne and the Aircall and AI Catlyst team.</p>
          </div>
        </div>
      </div>
    </section>
  )
}

function VipProblem() {
  return (
    <section className="vip-section vip-problem">
      <div className="vip-section-inner">
        <p className="vip-eyebrow">The gap</p>
        <h2 className="vip-h2">Conversations you are already having, just not captured</h2>
        <ul className="vip-list">
          {vipProblems.map(([title, text], index) => (
            <li className="vip-list-item" key={title}>
              <span className="vip-list-index">{String(index + 1).padStart(2, '0')}</span>
              <div>
                <h3>{title}</h3>
                <p>{text}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

function VipDemo() {
  return (
    <section className="vip-section vip-demo">
      <div className="vip-section-inner">
        <p className="vip-eyebrow">The demonstration</p>
        <h2 className="vip-h2">What Rehan will show, live</h2>
        <p className="vip-section-sub">Rehan Wickremeratne, Senior Partner Account Manager at Aircall APAC, will walk through these live on the night. These are topics for demonstration, not guaranteed outcomes for every business.</p>
        <ul className="vip-list vip-list-2col">
          {vipDemoTopics.map(([title, text], index) => (
            <li className="vip-list-item" key={title}>
              <span className="vip-list-index">{String(index + 1).padStart(2, '0')}</span>
              <div>
                <h3>{title}</h3>
                <p>{text}</p>
              </div>
            </li>
          ))}
        </ul>
        <VipRsvpButton className="vip-btn-lg">Reserve Your Place</VipRsvpButton>
      </div>
    </section>
  )
}

function VipEventDetails() {
  return (
    <section className="vip-section vip-details">
      <div className="vip-section-inner">
        <div className="vip-details-card">
          <div className="vip-details-date">
            <span className="vip-details-month">Oct</span>
            <span className="vip-details-day">15</span>
            <span className="vip-details-dow">Thu</span>
          </div>
          <div className="vip-details-body">
            <h3>The Modern RevOps &amp; Voice Intelligence VIP Evening</h3>
            <ul className="vip-details-list">
              <li><span className="vip-detail-label">Date</span>Thursday, 15 October 2026</li>
              <li><span className="vip-detail-label">Time</span>6 until 8 in the evening, NZDT</li>
              <li><span className="vip-detail-label">Venue</span>The Churchill Room, The Fox, 85 to 87 Customs Street West, Auckland CBD</li>
              <li><span className="vip-detail-label">Guests</span>An intimate group of around 30</li>
              <li><span className="vip-detail-label">Includes</span>Complimentary drinks and canapés</li>
            </ul>
            <p className="vip-details-host">Hosted by AI Catlyst in partnership with Aircall</p>
            <VipRsvpButton className="vip-btn-lg">Reserve Your Place</VipRsvpButton>
          </div>
        </div>
      </div>
    </section>
  )
}

function VipClosingCta() {
  return (
    <section className="vip-section vip-closing">
      <div className="vip-section-inner vip-closing-inner">
        <p className="vip-preline">You are invited to</p>
        <h2 className="vip-h2">The Modern RevOps &amp; Voice Intelligence VIP Evening</h2>
        <VipOrnament />
        <p>Thursday, 15 October 2026. The Churchill Room, The Fox, Auckland CBD.</p>
        <VipRsvpButton className="vip-btn-lg">Reserve Your Place</VipRsvpButton>
        <span className="vip-hero-note">RSVP takes you to our secure registration form. Your place is confirmed once you submit it.</span>
      </div>
    </section>
  )
}

function VipFooter() {
  return (
    <footer className="vip-footer">
      <div className="vip-footer-inner">
        <VipBrandLockup />
        <p>Hosted by AI Catlyst in partnership with Aircall. Auckland, New Zealand.</p>
        <p className="vip-footer-contact">Questions about the evening? <a href="mailto:aicsupport1@aicatlyst.com">aicsupport1@aicatlyst.com</a></p>
      </div>
    </footer>
  )
}

function VipStickyBar() {
  const [visible, setVisible] = useState(false)
  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 640)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])
  return (
    <div className={`vip-sticky-bar ${visible ? 'is-visible' : ''}`}>
      <div className="vip-sticky-inner">
        <span className="vip-sticky-text">
          <strong>The Modern RevOps &amp; Voice Intelligence VIP Evening</strong>
          <span>Thursday, 15 October, The Fox, Auckland CBD</span>
        </span>
        <VipRsvpButton className="vip-btn-compact vip-btn-accent">Reserve Your Place</VipRsvpButton>
      </div>
    </div>
  )
}

function VipEveningPage() {
  return (
    <>
      <VipHeader />
      <main className="vip-main">
        <VipHero />
        <VipNetworking />
        <VipProblem />
        <VipDemo />
        <VipEventDetails />
        <VipClosingCta />
      </main>
      <VipFooter />
      <VipStickyBar />
    </>
  )
}

// RSVP confirmation page. Its URL (/vip-evening/thank-you) must match the
// Zoho form's own post-submit redirect, configured as
// https://www.aicatlyst.com/vip-evening/thank-you?zf=1 — this page
// doesn't control that, it just has to exist at exactly that path.
//
// The Zoho form itself is opened in a new tab rather than embedded on this
// site (see VipRsvpButton), so in practice this page is never actually
// loaded inside an iframe. The break-out below is kept anyway as a defensive
// no-op in case the form is ever embedded in future — window.self will
// simply equal window.top and nothing happens.
//
// Lead fires once per visit: only when the page is top-level, the Zoho
// redirect's zf=1 param is present (so a bare/direct visit never fires it),
// and a sessionStorage flag hasn't already been set this session. The flag
// is set immediately after firing, and zf=1 is stripped from the URL via
// history.replaceState, so neither a refresh nor a back-navigation can
// trigger a second Lead event for the same visit.
const VIP_LEAD_SESSION_FLAG = 'aic_vip_lead_fired'

function VipThankYouPage() {
  useEffect(() => {
    try {
      if (window.self !== window.top) {
        window.top.location.replace(window.location.href)
        return
      }
    } catch {
      // Cross-origin access to window.top threw, so this definitely isn't
      // an aicatlyst.com parent frame — nothing safe to do, render normally.
    }

    const params = new URLSearchParams(window.location.search)
    if (params.get('zf') !== '1') return

    let alreadyFired = false
    try {
      alreadyFired = sessionStorage.getItem(VIP_LEAD_SESSION_FLAG) === '1'
    } catch {
      alreadyFired = false
    }
    if (alreadyFired) return

    window.fbq?.('track', 'Lead',
      { content_name: 'Aircall VIP Evening 15 Oct 2026', content_category: 'event_registration' },
      { eventID: window.crypto?.randomUUID?.() || String(Date.now()) },
    )

    try {
      sessionStorage.setItem(VIP_LEAD_SESSION_FLAG, '1')
    } catch {
      // If storage is unavailable, a refresh could in theory re-fire Lead —
      // an acceptable edge case rather than something to build around.
    }

    params.delete('zf')
    const query = params.toString()
    window.history.replaceState({}, '', window.location.pathname + (query ? `?${query}` : '') + window.location.hash)
  }, [])

  return (
    <>
      <header className="vip-header">
        <div className="vip-header-inner">
          <VipBrandLockup />
        </div>
      </header>
      <main className="vip-main">
        <section className="vip-hero">
          <div className="vip-hero-inner">
            <h1 className="vip-h1">Thanks, your invitation request has been received.</h1>
            <VipOrnament />
            <p className="vip-hero-sub">
              We will confirm your place by email. Thursday 15 October 2026, 6 until 8 PM, The Churchill Room, The Fox, Auckland CBD.
            </p>
            <div className="vip-hero-actions">
              <a className="button vip-btn vip-btn-lg" href="/">Back to home</a>
            </div>
          </div>
        </section>
      </main>
      <VipFooter />
    </>
  )
}

function Footer({ openInquiry }) {
  return (
    <footer className="site-footer">
      <div className="wrapper footer-grid">
        <div>
          <div className="footer-logo-row">
            <img src={logoSrc} alt="AI Catlyst" width="170" height="47" loading="lazy" decoding="async" />
          </div>
          <p>{groupLine}</p>
          <p>Auckland-based AI strategy and automation for businesses across New Zealand and Australia that need practical strategy, rapid deployment, and measurable bottom-line outcomes.</p>
        </div>
        <nav aria-label="Footer navigation">
          <span>Explore</span>
          {routes.map(([label, slug]) => <a key={slug} href={routeHref(slug)}>{label}</a>)}
        </nav>
        <nav aria-label="Footer solutions">
          <span>Solutions</span>
          {['Aircall', 'Veeam', 'esave.ai', 'Arrivo', 'RaechalAI'].map((name) => <a key={name} href={`/solutions/#${slugify(name)}`}>{name}</a>)}
          <a className="footer-all-link" href="/solutions/">All {solutions.length} solutions &rarr;</a>
        </nav>
        <div className="footer-contact">
          <span>Get in touch</span>
          <button type="button" onClick={() => openInquiry()}>Talk to Our Experts</button>
          <a className="footer-social-link" href="tel:+6498757733">
            <Icon name="phone" /> 09 875 7733
          </a>
          <a
            className="footer-social-link"
            href="https://www.google.com/maps/search/?api=1&query=Takapuna,+Auckland"
            target="_blank"
            rel="noreferrer"
            data-external
          >
            <Icon name="pin" /> Takapuna, Auckland
          </a>
          <a
            className="footer-social-link"
            href="https://www.linkedin.com/company/ai-catlyst/"
            target="_blank"
            rel="noreferrer"
            aria-label="AI Catlyst on LinkedIn"
            data-external
          >
            <Icon name="linkedin" /> LinkedIn
          </a>
        </div>
      </div>
      <div className="wrapper footer-legal">
        <small className="footer-legal-left">© 2026 AI Catlyst Ltd. All Rights Reserved. &middot; <a className="footer-legal-plain-link" href="/privacy/">Privacy Policy</a></small>
        <small className="footer-legal-center"><a className="footer-legal-brand-link" href="https://knightsmoveconsulting.com/" target="_blank" rel="noreferrer">A Knights Move Consulting Group Company</a></small>
        <small className="footer-legal-right">Powered by <a className="footer-legal-plain-link" href="https://levatahq.com" target="_blank" rel="noreferrer">Levata</a></small>
      </div>
    </footer>
  )
}

// Pages ship with prerendered markup baked in at build time (see
// scripts/prerender.mjs) so crawlers and first paint see real content
// instead of a blank shell. It's a browser-rendered snapshot rather than
// true server-rendered markup, so it doesn't carry React's hydration
// markers — we mount fresh on top of it (an imperceptible swap) rather
// than hydrateRoot, which would misread the snapshot as a mismatch.
createRoot(document.getElementById('root')).render(<App />)
