/**
 * Static thread shown when giscus is not configured yet (no repo/category IDs).
 * Purely for previewing layout and theming. Delete once real comments are live.
 */
export interface DemoComment {
	author: string
	avatar: string
	date: string
	body: string
	reactions?: Record<string, number>
	replies?: DemoComment[]
}

export const DEMO_COMMENTS: DemoComment[] = [
	{
		author: 'octocat',
		avatar: 'https://avatars.githubusercontent.com/u/583231?v=4',
		date: '2026-12-05',
		body: 'The mermaid diagrams switching palette with the theme toggle is a nice touch. Does it re-render or just swap CSS?',
		reactions: { '👍': 4, '🎉': 1 },
		replies: [
			{
				author: 'dottharun',
				avatar: 'https://github.com/dottharun.png?size=80',
				date: '2026-12-05',
				body: 'Re-renders. Mermaid bakes colors into the SVG, so a MutationObserver on <code>data-theme</code> calls <code>mermaid.render</code> again.',
			},
		],
	},
	{
		author: 'hubot',
		avatar: 'https://avatars.githubusercontent.com/u/480938?v=4',
		date: '2026-12-06',
		body: 'Small nit: the wide table scrolls on mobile but there is no visual hint. Maybe a fade on the right edge?',
		reactions: { '👀': 2 },
	},
]
