import { Helmet } from 'react-helmet-async'

interface SeoProps {
  title?: string
  description?: string
  type?: string
  image?: string
  url?: string
  siteName?: string
  noindex?: boolean
}

const DEFAULT_DESCRIPTION =
  'Miss Viora — premium clothing and wardrobe essentials for modern living. Discover timeless silhouettes and polished pieces designed for effortless confidence.'
const DEFAULT_IMAGE = '/og-image.svg'
const DEFAULT_SITE_NAME = 'Miss Viora'

export function Seo({
  title,
  description = DEFAULT_DESCRIPTION,
  type = 'website',
  image = DEFAULT_IMAGE,
  url,
  siteName = DEFAULT_SITE_NAME,
  noindex = false,
}: SeoProps) {
  const pageTitle = title ? `${title} | ${siteName}` : siteName
  const pageUrl = url ?? (typeof window !== 'undefined' ? window.location.href : undefined)

  return (
    <Helmet>
      <title>{pageTitle}</title>
      <meta name="description" content={description} />
      <meta name="robots" content={noindex ? 'noindex, nofollow' : 'index, follow'} />

      <meta property="og:title" content={pageTitle} />
      <meta property="og:description" content={description} />
      <meta property="og:type" content={type} />
      <meta property="og:image" content={image} />
      {pageUrl ? <meta property="og:url" content={pageUrl} /> : null}
      <meta property="og:site_name" content={siteName} />

      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={pageTitle} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={image} />

      {pageUrl ? <link rel="canonical" href={pageUrl} /> : null}
    </Helmet>
  )
}
