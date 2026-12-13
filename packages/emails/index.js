function clean(value, fallback = '') {
  return String(value ?? fallback).replace(/[<>]/g, '').trim();
}

export function waitlistWelcome({ name } = {}) {
  const greeting = name ? `Hi ${clean(name)},` : 'Hi,';
  return {
    subject: 'You are on the CoachOps waitlist',
    text: `${greeting}

Thanks for joining the CoachOps Automations waitlist.

CoachOps is being built for 1:1 coaches and consultants who want client onboarding, session reminders, lead nurture and testimonial requests handled with simple automations.

We will email you when the beta opens.`
  };
}

export function betaInvite({ installGuideUrl } = {}) {
  return {
    subject: 'Your CoachOps beta invite',
    text: `You are invited to test CoachOps Automations.

Start with onboarding and session reminders. Install in your own Make and Notion accounts, run the dry-run checklist, and tell us where setup gets stuck.${installGuideUrl ? `\n\nInstall guide: ${clean(installGuideUrl)}` : ''}`
  };
}

export function deliveryEmail({ accessUrl } = {}) {
  return {
    subject: 'Your CoachOps Automations access',
    text: `Thanks for your purchase.

Your installation guide, Make blueprints, Notion hub and email copy are ready. Start with the dry-run checklist before connecting real clients.${accessUrl ? `\n\nAccess: ${clean(accessUrl)}` : ''}`
  };
}
