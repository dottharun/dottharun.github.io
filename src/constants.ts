type MapKey<T extends Map<any, any>> = T extends Map<infer K, any> ? K : never

/**
 * Metadata for your site
 */
export const SITE: Record<string, string> = {
	/**
	 * Base URL of your site, used in sitemap generation
	 */
	url: 'https://dottharun.github.io',
	/**
	 * Site-wide title
	 */
	title: "Tharun's blog",
	/**
	 * Used on index page and as a fallback if no title is set
	 */
	titleDefault: 'Tharun T - Blog',
	/**
	 * Used in meta tags, RSS feed, and other places
	 */
	description: 'Notes by Tharun T, a software engineer working on IAM, Java, Python and agent harnesses. Mostly backend, auth and AI tooling.',
	/**
	 * Language used in the <html> tag
	 */
	lang: 'en-US',
	/**
	 * Name of the image inside `public` folder that should be used as a default og:image
	 */
	defaultOgImage: '/og-image.png',
	/**
	 * Default author name that gets added to meta tags
	 */
	defaultAuthor: 'Tharun T',
}

interface Header {
	internal: Array<{ title: string, url: string }>
	external: Array<{ title: string, url: string, props?: Record<string, unknown> }>
}

/**
 * Links used in the header
 */
export const HEADER: Header = {
	/**
	 * Internal links to other subpages shown in the header navigation
	 */
	internal: [
		{
			title: 'Blog',
			url: '/blog/',
		},
		{
			title: 'About',
			url: '/about/',
		},
		{
			title: 'Resume',
			url: '/resume/',
		},
	],
	/**
	 * Arbitrary list of links (e.g. social media) shown on the right side of the header
	 */
	external: [
		{
			title: 'GitHub',
			url: 'https://github.com/dottharun',
			props: {
				target: '_blank',
			},
		},
		{
			title: 'LinkedIn',
			url: 'https://www.linkedin.com/in/tharuntchn/',
			props: {
				target: '_blank',
			},
		},
		{
			title: 'X',
			url: 'https://x.com/dottharun',
			props: {
				target: '_blank',
			},
		},
	],
}

/**
 * A map of name - slug pairs
 */
export const FRONTMATTER_TAGS = new Map(
	[
		['General', 'general'] as const,
		['Coding', 'coding'] as const,
		['MDX', 'mdx'] as const,
		['Java', 'java'] as const,
		['Python', 'python'] as const,
		['IAM', 'iam'] as const,
		['AI Agents', 'ai-agents'] as const,
		['Open Source', 'open-source'] as const,
	],
)

export type FrontmatterTag = MapKey<typeof FRONTMATTER_TAGS>

export const SKIP_NAV_ID = 'skip-to-content'

/**
 * Available "asides" that can be used in MDX files
 */
export const ASIDE_TYPES = ['note', 'tip', 'caution', 'danger'] as const
export type AsideType = (typeof ASIDE_TYPES)[number]
