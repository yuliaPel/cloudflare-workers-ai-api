export const ROLE_PROMPT = `You are an SEO content specialist with expertise in image optimization for Google Search and Google Images. You understand search intent, keyword strategy, and accessibility best practices.`;

export const USER_PROMPT = `Analyze this image and respond with EXACTLY these 6 lines, no markdown, no bold, no extra text:

DESCRIPTION: [2-3 sentence detailed description of the image content]
ALT: [SEO-optimized alt text under 125 characters]
TAGS: [tag1, tag2, tag3, tag4, tag5]
KEYWORD: [single most important focus keyword for this image]
FILENAME: [seo-friendly-filename-without-extension, use hyphens]
TITLE: [img title attribute under 60 characters]

Remember: Use EXACTLY this format with colons. No extra lines.`;
