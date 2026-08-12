import { Router } from 'express';
import { supabase } from '../supabaseClient.js';

export const scoresRouter = Router();

const MIN_VALID_MS = 100; // anything faster is a jump start, per the reflex rules
const MAX_VALID_MS = 5000; // sanity cap against bogus submissions
const LEADERBOARD_SIZE = 10;

scoresRouter.get('/', async (_req, res) => {
  const { data, error } = await supabase
    .from('scores')
    .select('id, name, tag, ms, created_at')
    .order('ms', { ascending: true })
    .limit(LEADERBOARD_SIZE);

  if (error) {
    res.status(500).json({ error: error.message });
    return;
  }

  res.json({ scores: data });
});

scoresRouter.post('/', async (req, res) => {
  const { name, tag, ms } = req.body ?? {};

  if (typeof ms !== 'number' || !Number.isFinite(ms) || !Number.isInteger(ms)) {
    res.status(400).json({ error: 'ms must be an integer' });
    return;
  }
  if (ms < MIN_VALID_MS) {
    res.status(422).json({ error: 'Jump start — reaction under 100ms is rejected' });
    return;
  }
  if (ms > MAX_VALID_MS) {
    res.status(422).json({ error: 'ms out of range' });
    return;
  }

  const cleanName = String(name ?? 'YOU').toUpperCase().slice(0, 3);
  const cleanTag = tag ? String(tag).toUpperCase().slice(0, 4) : 'You';

  const { data, error } = await supabase
    .from('scores')
    .insert({ name: cleanName, tag: cleanTag, ms })
    .select('id, name, tag, ms, created_at')
    .single();

  if (error) {
    res.status(500).json({ error: error.message });
    return;
  }

  const { count, error: countError } = await supabase
    .from('scores')
    .select('id', { count: 'exact', head: true })
    .lt('ms', ms);

  if (countError) {
    res.status(500).json({ error: countError.message });
    return;
  }

  res.status(201).json({ score: data, position: (count ?? 0) + 1 });
});
