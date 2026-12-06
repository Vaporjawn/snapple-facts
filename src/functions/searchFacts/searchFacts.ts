import { SnappleFact } from '../../interfaces/snappleFact';

/**
 * Searches SnappleFacts the same way the website does: a trimmed,
 * case-insensitive substring match on the fact text, or an exact match on the
 * fact number.
 *
 * @param args - The facts to search, the query, and an optional result limit.
 * @returns Matching facts in their original order. An empty query matches every fact.
 * @throws {Error} 'Invalid limit' when `limit` is given and is not a positive integer.
 */
const SearchFacts = (args: {
  snappleFacts: readonly SnappleFact[];
  query: string;
  limit?: number | undefined;
}): SnappleFact[] => {
  const { snappleFacts, query, limit } = args;
  if (limit !== undefined && (!Number.isInteger(limit) || limit < 1)) throw new Error('Invalid limit');
  const needle = query.trim().toLowerCase();
  const matches = needle
    ? snappleFacts.filter(fact => fact.fact.toLowerCase().includes(needle) || String(fact.number) === needle)
    : [...snappleFacts];
  return limit === undefined ? matches : matches.slice(0, limit);
};

export default SearchFacts;
