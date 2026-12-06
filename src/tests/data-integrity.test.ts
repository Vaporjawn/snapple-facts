import { getFacts } from '../index';

const facts = getFacts();

describe('fact data integrity', () => {
  it('has at least one fact', () => {
    expect(facts.length).toBeGreaterThan(0);
  });

  it('gives every fact a unique positive integer number', () => {
    const numbers = facts.map(f => f.number);
    expect(numbers.every(n => Number.isInteger(n) && n > 0)).toBe(true);
    expect(new Set(numbers).size).toBe(numbers.length);
  });

  it('keeps the facts sorted by number', () => {
    const numbers = facts.map(f => f.number);
    expect(numbers).toEqual([...numbers].sort((a, b) => a - b));
  });

  it('has non-empty, trimmed fact text', () => {
    facts.forEach(f => {
      expect(typeof f.fact).toBe('string');
      expect(f.fact.length).toBeGreaterThan(0);
      expect(f.fact).toBe(f.fact.trim());
    });
  });

  it('has no replacement or control characters', () => {
    const bad = facts.filter(f => /[�\u0000-\u001F\u007F]/.test(f.fact)).map(f => f.number);
    expect(bad).toEqual([]);
  });

  it('has no two facts with the same text', () => {
    const seen = new Map<string, number>();
    const duplicates: [number, number][] = [];
    facts.forEach(f => {
      const key = f.fact.toLowerCase().replace(/\s+/g, ' ');
      const first = seen.get(key);
      if (first === undefined) seen.set(key, f.number);
      else duplicates.push([first, f.number]);
    });
    expect(duplicates).toEqual([]);
  });
});
