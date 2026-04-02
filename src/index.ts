import { corsHeaders, handlePreflight } from './cors';
import { analyzeImage } from './ai';
import { normalizeImageUrl } from './helpers';

export interface Env {
	AI: Ai;
}

export default {
	async fetch(request: Request, env: Env): Promise<Response> {
		if (request.method === 'OPTIONS') {
			return handlePreflight();
		}

		if (request.method !== 'POST') {
			return new Response(
				JSON.stringify({ error: 'Method not allowed. Use POST.' }),
				{ status: 405, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
			);
		}

		try {
			const { image } = (await request.json()) as { image?: string };

			if (!image) {
				return new Response(
					JSON.stringify({ error: 'Missing required field: image (base64 data URL)' }),
					{ status: 400, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
				);
			}

			const imageDataUrl = normalizeImageUrl(image);

			const result = await analyzeImage(env.AI, imageDataUrl);

			return new Response(
				JSON.stringify({ success: true, ...result }),
				{ status: 200, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
			);
		} catch (error: any) {
			console.error('Error:', error);
			return new Response(
				JSON.stringify({ error: 'Failed to analyze image', details: error.message }),
				{ status: 500, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
			);
		}
	},
} satisfies ExportedHandler<Env>;
