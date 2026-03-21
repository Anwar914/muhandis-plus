/** @type {import('next').NextConfig} */
const nextConfig = {
  i18n: {
    locales: ['ar', 'de', 'en'],
    defaultLocale: 'ar',
    localeDetection: false,
  },
  images: {
    domains: ['your-video-cdn.com'],
  },
}

module.exports = nextConfig
