import { ROLE_PROMPT, USER_PROMPT } from './prompt';
import { parseAiResponse, buildSchema, ParsedResponse } from './helpers';

const MODEL = '@cf/meta/llama-3.2-11b-vision-instruct';

export interface AnalysisResult extends ParsedResponse {
	schema: object;
	model: string;
	timestamp: string;
}

export async function analyzeImage(ai: Ai, imageDataUrl: string): Promise<AnalysisResult> {
	const response = await ai.run(MODEL, {
		messages: [
			{ role: 'system', content: ROLE_PROMPT },
			{
				role: 'user',
				content: [
					{ type: 'image_url', image_url: { url: imageDataUrl } },
					{ type: 'text', text: USER_PROMPT },
				],
			},
		],
	});

	const parsed = parseAiResponse(response.response || '');

	return {
		...parsed,
		schema: buildSchema(parsed),
		model: MODEL,
		timestamp: new Date().toISOString(),
	};
}
