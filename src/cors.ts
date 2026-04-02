export const corsHeaders = {
	'Access-Control-Allow-Origin': '*',
	'Access-Control-Allow-Methods': 'POST, OPTIONS',
	'Access-Control-Allow-Headers': 'Content-Type',
} as const;

export function handlePreflight(): Response {
	return new Response(null, { headers: corsHeaders });
}
