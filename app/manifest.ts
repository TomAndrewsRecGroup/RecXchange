import { MetadataRoute } from 'next'

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: 'RecXchange - Recruiter Collaboration Platform',
    short_name: 'RecXchange',
    description: 'Marketing website for RecXchange - the recruiter collaboration platform where 15,000+ recruiters partner on placements. Platform access at app.recxchange.io',
    start_url: '/',
    display: 'standalone',
    background_color: '#fbf8f2',
    theme_color: '#0e4a4b',
    orientation: 'portrait-primary',
    scope: '/',
    categories: ['business', 'productivity', 'recruitment'],
    icons: [
      {
        src: '/brand/icon-app-192.png',
        sizes: '192x192',
        type: 'image/png',
        purpose: 'any'
      },
      {
        src: '/brand/icon-app-512.png',
        sizes: '512x512',
        type: 'image/png',
        purpose: 'any'
      }
    ],
    shortcuts: [
      {
        name: 'Login to Platform',
        short_name: 'Login',
        description: 'Access the RecXchange platform',
        url: 'https://app.recxchange.io/login',
        icons: [{ src: '/brand/icon-app-192.png', sizes: '96x96' }]
      },
      {
        name: 'Create Account',
        short_name: 'Register',
        description: 'Sign up for RecXchange',
        url: 'https://app.recxchange.io/register',
        icons: [{ src: '/brand/icon-app-192.png', sizes: '96x96' }]
      },
      {
        name: 'Pricing Plans',
        short_name: 'Pricing',
        description: 'View RecXchange pricing',
        url: '/pricing',
        icons: [{ src: '/brand/icon-app-192.png', sizes: '96x96' }]
      },
      {
        name: 'Browse Roles',
        short_name: 'Roles',
        description: 'Browse live recruitment roles',
        url: '/roles',
        icons: [{ src: '/brand/icon-app-192.png', sizes: '96x96' }]
      }
    ],
    related_applications: [
      {
        platform: 'web',
        url: 'https://app.recxchange.io',
        id: 'app.recxchange.io'
      }
    ],
    prefer_related_applications: false,
    lang: 'en-GB',
    dir: 'ltr'
  }
}
