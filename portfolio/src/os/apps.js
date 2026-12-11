// The apps on the home menu. Each lives in its own module under ./apps/ and
// exports a mount({ top, bottom, ui, os, system, app }) that fills the two
// native-pixel screens (see kit.js for the contract). This file is only the
// registry: what the home menu shows for each app and which mount runs it.
import { projects, learning, certifications, contact, profile } from '../content.js';
import { ICONS, esc } from './ui.js';
import { mount as mountAbout } from './apps/about.js';
import { mount as mountResume } from './apps/resume.js';
import { mount as mountWork } from './apps/work.js';
import { mountProject } from './apps/project.js';
import { mount as mountContact } from './apps/contact.js';
import { mount as mountSettings } from './apps/settings.js';

export function buildApps() {
  return [
    { id: 'about', title: 'About Me', short: 'About', subtitle: 'Who I am and what I care about', color: '#f25f4c', icon: profile.photo ? `<img src="${esc(profile.photo)}" alt="" />` : ICONS.user, mount: mountAbout },
    { id: 'resume', title: 'Résumé', subtitle: 'Coming soon', color: '#3b82f6', icon: ICONS.file, mount: mountResume },
    { id: 'work', title: 'Work History', short: 'Work', subtitle: 'Internships and what I am looking for', color: '#8b5cf6', icon: ICONS.briefcase, mount: mountWork },
    ...projects.map((p) => ({
      id: p.id,
      title: p.name,
      short: p.short || p.name,
      subtitle: p.tagline,
      color: p.color,
      icon: ICONS[p.icon] || ICONS.code,
      // a project with a live URL runs on the console; the rest are write-ups
      mount: mountProject(p),
    })),
    // tapping these opens GitHub straight away (see launch() in os.js)
    ...learning.map((l) => ({ id: l.id, title: l.name, short: l.short, subtitle: l.tagline, color: l.color, icon: ICONS[l.icon] || ICONS.code, href: l.url })),
    ...certifications.map((c) => ({ id: c.id, title: c.name, short: c.short, subtitle: c.tagline, color: c.color, icon: ICONS[c.icon] || ICONS.code, href: c.url })),
    { id: 'contact', title: 'Contact & Socials', short: 'Contact', subtitle: ['Email', ...contact.links.map((l) => l.label)].join(' · '), color: '#14b8a6', icon: ICONS.mail, mount: mountContact },
    { id: 'settings', title: 'Settings', subtitle: 'Shell colour, screen and power', color: '#64748b', icon: ICONS.gear, mount: mountSettings },
  ];
}

// Folders on the home menu, as on the handheld. Each takes the place of its
// first app; the rest of the home menu keeps its order.
export const FOLDERS = [
  { id: 'projects', title: 'Projects', blurb: 'Things I have built', noun: 'projects', apps: projects.map((p) => p.id) },
  { id: 'learning', title: 'Learnings', blurb: 'SQL and Python practice', noun: 'repos', apps: learning.map((l) => l.id) },
  { id: 'certifications', title: 'Certifications', short: 'Certs', blurb: 'Courses and certificates', noun: 'certificates', apps: certifications.map((c) => c.id) },
];
