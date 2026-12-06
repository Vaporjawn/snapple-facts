import crypto from 'crypto';
import { SnappleFact } from '../../interfaces/snappleFact';

/**
 * Picks several distinct random SnappleFacts using a partial Fisher-Yates
 * shuffle driven by crypto.randomInt.
 *
 * @param args - The facts to choose from and how many to pick.
 * @returns `count` different SnappleFacts in random order.
 * @throws {Error} 'Invalid count' when `count` is not a positive integer.
 * @throws {Error} 'Not enough facts' when `count` is larger than the number of facts.
 */
const RandomFacts = (args: { snappleFacts: readonly SnappleFact[]; count: number }): SnappleFact[] => {
  const { snappleFacts, count } = args;
  if (!Number.isInteger(count) || count < 1) throw new Error('Invalid count');
  if (count > snappleFacts.length) throw new Error('Not enough facts');
  const pool = [...snappleFacts];
  for (let i = 0; i < count; i++) {
    const j = crypto.randomInt(i, pool.length);
    const a = pool[i] as SnappleFact;
    pool[i] = pool[j] as SnappleFact;
    pool[j] = a;
  }
  return pool.slice(0, count);
};

export default RandomFacts;
