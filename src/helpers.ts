export function normalizeImageUrl(image: string): string {
	return image.startsWith('data:') ? image : `data:image/jpeg;base64,${image}`;
}

export interface ParsedResponse {
	description: string;
	altText: string;
	tags: string[];
	focusKeyword: string;
	fileName: string;
	title: string;
}

export function parseAiResponse(text: string): ParsedResponse {
	const match = (pattern: RegExp) => text.match(pattern)?.[1]?.trim() || '';

	const description = match(/DESCRIPTION:\s*(.+?)(?=ALT:|TAGS:|KEYWORD:|FILENAME:|TITLE:|$)/s);
	const altText = match(/ALT:\s*(.+?)(?=TAGS:|KEYWORD:|FILENAME:|TITLE:|$)/s);
	const tagsRaw = match(/TAGS:\s*(.+?)(?=KEYWORD:|FILENAME:|TITLE:|$)/s);
	const focusKeyword = match(/KEYWORD:\s*(.+?)(?=FILENAME:|TITLE:|$)/s);
	const fileName = match(/FILENAME:\s*(.+?)(?=TITLE:|$)/s);
	const title = match(/TITLE:\s*(.+?)$/s);

	return {
		description: description || text,
		altText: altText || text.substring(0, 125),
		tags: tagsRaw ? tagsRaw.split(',').map((t) => t.trim()).filter(Boolean) : [],
		focusKeyword,
		fileName: fileName ? `${fileName}.jpg` : '',
		title,
	};
}

export function buildSchema(parsed: ParsedResponse): object {
	return {
		'@context': 'https://schema.org',
		'@type': 'ImageObject',
		name: parsed.title,
		description: parsed.description,
		keywords: parsed.tags.join(', '),
	};
}
