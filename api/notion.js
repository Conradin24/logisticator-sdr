/**
 * /api/notion.js
 * Vercel serverless function — proxies Notion API calls from the browser.
 * Adds auth header server-side so the token is never exposed in browser network tab.
 */

const NOTION_TOKEN = process.env.NOTION_TOKEN;
const NOTION_BASE = 'https://api.notion.com/v1';
const NOTION_VERSION = '2022-06-28';

export default async function handler(req, res) {
  // CORS headers
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

  if (req.method === 'OPTIONS') {
    return res.status(200).end();
  }

  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const { path, options = {} } = req.body || {};

  if (!path) {
    return res.status(400).json({ error: 'Missing path' });
  }

  const url = `${NOTION_BASE}${path}`;
  const method = options.method || 'GET';

  const fetchOptions = {
    method,
    headers: {
      'Authorization': `Bearer ${NOTION_TOKEN}`,
      'Notion-Version': NOTION_VERSION,
      'Content-Type': 'application/json',
    }
  };

  if (options.body && method !== 'GET') {
    fetchOptions.body = JSON.stringify(options.body);
  }

  try {
    const notionRes = await fetch(url, fetchOptions);
    const data = await notionRes.json();

    if (!notionRes.ok) {
      return res.status(notionRes.status).json(data);
    }

    return res.status(200).json(data);
  } catch (err) {
    return res.status(500).json({ error: err.message });
  }
}
