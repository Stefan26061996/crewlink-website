export type DeepLinkType =
	| 'profile'
	| 'event'
	| 'listing'
	| 'authorityStart'
	| 'unknown'

export interface ParsedDeepLink {
	type: DeepLinkType
	id: string
}
