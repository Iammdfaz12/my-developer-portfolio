export interface Fact {
  label: string
  value: string
}

export interface Stat {
  value: string
  label: string
}

/** Brand icon: any `si…` export from the simple-icons package, e.g. siReact. */
export interface Icon {
  title: string
  path: string
}

export type Proficiency = 'Expert' | 'Advanced' | 'Intermediate' | 'Beginner'

export interface Skill {
  name: string
  /** Leave out for a generic icon */
  icon?: Icon
  proficiency: Proficiency
  /** 0 hides the years label */
  years: number
  /** 1–10, drives the level bar */
  level: number
}

export interface SkillGroup {
  title: string
  items: Skill[]
}

export interface Experience {
  period: string
  role: string
  company: string
  summary: string
  /** Optional bullet points under the summary */
  highlights?: string[]
}

export interface ProjectLinks {
  live?: string
  repo?: string
}

/** Which wireframe sketch the project's cover shows (src/components/fx/ProjectCover.tsx) */
export type ProjectSketch = 'billing' | 'agency' | 'booking' | 'grc' | 'vendor' | 'risk'

export interface Project {
  name: string
  /** Who it was built for, shown first in the card's tag, e.g. 'Freelance', 'SecurEyes' */
  builtAt: string
  /** Short type after the built-at tag, e.g. 'SaaS', 'Web + Mobile' (shown in capitals) */
  type: string
  /** One line under the name saying what it is, e.g. 'Multi-tenant SaaS platform' */
  kind: string
  summary: string
  stack: string[]
  /** Wireframe sketch shown as the cover when there is no image */
  sketch: ProjectSketch
  /** Card image in /public, e.g. /projects/foo-cover.jpg. Grayscale, colour on hover. Takes priority over the sketch. */
  cover?: string
  links: ProjectLinks
}

export interface ProcessStep {
  name: string
  /** One line on what happens in this step */
  text: string
  /** What the client gets, shown as tags */
  gives: string[]
}

export interface ContactLink {
  label: string
  value: string
  /** Leave empty to show the value as plain text */
  href?: string
}

export interface Profile {
  name: string
  /** Logo in the header and footer: plain text, then a part shown in the accent colour */
  brand: { text: string; accent: string }
  role: string
  location: string
  /** IANA time zone for the nav clock, e.g. "Asia/Kolkata". Empty = visitor's local time. */
  timeZone: string
  status: string
  /** Square photo in /public, e.g. /avatar.jpg. Empty shows initials. */
  photo: string
  /** File in /public, e.g. /cv.pdf. Empty hides the button. */
  cvUrl: string
  facts: Fact[]
  headline: string
  bio: string[]
  /** Highlighted line under the bio */
  quote: string
  principles: string[]
  stats: Stat[]
  /** Skill cards with level bars, in groups (e.g. Frontend, Backend) */
  skills: SkillGroup[]
  /** Tag panels under the skill cards (e.g. Tools, Engineering) */
  tags: { title: string; items: string[] }[]
  experience: Experience[]
  projects: Project[]
  /** "How I work" steps, in order */
  process: ProcessStep[]
  contactHeadline: string
  /**
   * Where the contact form sends messages.
   * Empty: the form opens the visitor's email app, addressed to your Email contact link.
   * Set it to a form service URL that accepts JSON POSTs (e.g. 'https://api.web3forms.com/submit') to send from the page.
   */
  formEndpoint: string
  /** Public access key some form services need (Web3Forms), sent as `access_key`. Not a secret. Empty if unused. */
  formAccessKey: string
  /** Paragraphs beside the contact details */
  contactText: string[]
  contact: ContactLink[]
}
