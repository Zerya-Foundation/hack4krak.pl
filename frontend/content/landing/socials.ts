import { CONTACT_MAIL } from '../organization'

export const DISCORD_URL = 'https://discord.gg/ASPqckzEd8'

export interface Social {
  label: string
  icon: string
  // Pixel art version of the icon, for places drawn in the pixel style like the footer
  pixelIcon: string
  to: string
  target: string
}

export const DISCORD: Social = {
  label: 'Discord',
  icon: 'ic:baseline-discord',
  pixelIcon: 'pixelarticons:discord',
  to: DISCORD_URL,
  target: '_blank',
}

export const INSTAGRAM: Social = {
  label: 'Instagram',
  icon: 'mdi:instagram',
  pixelIcon: 'pixelarticons:instagram',
  to: 'https://www.instagram.com/zerya.foundation/',
  target: '_blank',
}

export const TIKTOK: Social = {
  label: 'TikTok',
  icon: 'ic:baseline-tiktok',
  pixelIcon: 'pixelarticons:tiktok',
  to: 'https://www.tiktok.com/@zerya.foundation',
  target: '_blank',
}

export const FACEBOOK: Social = {
  label: 'Facebook',
  icon: 'mdi:facebook',
  pixelIcon: 'pixelarticons:facebook',
  to: 'https://www.facebook.com/people/Fundacja-Zerya/61573226541589/',
  target: '_blank',
}

export const LINKEDIN: Social = {
  label: 'LinkedIn',
  icon: 'mdi:linkedin',
  pixelIcon: 'pixelarticons:linkedin',
  to: 'https://www.linkedin.com/company/zeryafoundation',
  target: '_blank',
}

export const EMAIL: Social = {
  label: 'Email',
  icon: 'mdi:envelope',
  pixelIcon: 'pixelarticons:mail',
  to: `mailto:${CONTACT_MAIL}`,
  target: '_blank',
}

export const LANDING_SOCIALS: Social[] = [DISCORD, INSTAGRAM, TIKTOK, FACEBOOK, LINKEDIN, EMAIL]
