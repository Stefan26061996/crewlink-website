import type { ParsedDeepLink } from '../types/deepLink'

export function parseDeepLinkPath(pathname: string): ParsedDeepLink {
	const profile = pathname.match(/^\/@([^/]+)$/)
	if (profile) return { type: 'profile', id: profile[1] }

	const event = pathname.match(/^\/events\/([^/]+)$/)
	if (event) return { type: 'event', id: event[1] }

	const listing = pathname.match(/^\/listings\/([^/]+)$/)
	if (listing) return { type: 'listing', id: listing[1] }

	if (pathname === '/behoerden/start') {
		return { type: 'authorityStart', id: '' }
	}
	const authorityStart = pathname.match(/^\/behoerden\/start\/([^/]+)$/)
	if (authorityStart) {
		return { type: 'authorityStart', id: authorityStart[1] }
	}

	return { type: 'unknown', id: '' }
}

export function isAndroidUserAgent(ua: string): boolean {
	return /android/i.test(ua)
}

export function buildAndroidIntentUrl(params: {
	path: string
	host: string
	httpsUrl: string
	package: string
}): string {
	const hostPath = `${params.host}${params.path}`
	const fallback = encodeURIComponent(params.httpsUrl)
	return `intent://${hostPath}#Intent;scheme=https;package=${params.package};S.browser_fallback_url=${fallback};end`
}
