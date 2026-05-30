/**
 * /api/briefing.js
 * Vercel serverless function — fetches today's daily briefing from Supabase.
 */

import { createClient } from '@supabase/supabase-js';

const supabase = createClient(
  process.env.SUPABASE_URL || process.env.NEXT_PUBLIC_SUPABASE_URL,
  process.env.SUPABASE_SERVICE_ROLE_KEY
);

export default async function handler(req, res) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, OPTIONS');

  if (req.method === 'OPTIONS') return res.status(200).end();
  if (req.method !== 'GET') return res.status(405).json({ error: 'Method not allowed' });

  const today = new Date().toISOString().split('T')[0];

  const { data, error } = await supabase
    .from('daily_briefings')
    .select('briefing')
    .eq('date', today)
    .single();

  if (error) return res.status(500).json({ error: error.message });
  if (!data?.briefing) return res.status(404).json({ error: 'No briefing for today' });

  return res.status(200).json(data.briefing);
}
