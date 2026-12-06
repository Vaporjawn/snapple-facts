import RandomFacts from '../randomFacts';

const snappleFacts = Array.from({ length: 20 }, (_, i) => ({ number: i + 1, fact: `fact ${i + 1}` }));

describe('RandomFacts', () => {
  it('should return the requested number of distinct facts from the list', () => {
    for (let run = 0; run < 100; run++) {
      const facts = RandomFacts({ snappleFacts, count: 7 });
      expect(facts).toHaveLength(7);
      expect(new Set(facts.map(f => f.number)).size).toBe(7);
      facts.forEach(f => expect(snappleFacts).toContainEqual(f));
    }
  });

  it('should return every fact when count equals the list size', () => {
    const facts = RandomFacts({ snappleFacts, count: 20 });
    expect(facts.map(f => f.number).sort((a, b) => a - b)).toEqual(snappleFacts.map(f => f.number));
  });

  it('should not change the source list', () => {
    const before = snappleFacts.map(f => f.number);
    RandomFacts({ snappleFacts, count: 20 });
    expect(snappleFacts.map(f => f.number)).toEqual(before);
  });

  it('should reach every fact over many draws', () => {
    const seen = new Set<number>();
    for (let run = 0; run < 400; run++) RandomFacts({ snappleFacts, count: 1 }).forEach(f => seen.add(f.number));
    expect(seen.size).toBe(20);
  });

  it.each([0, -1, 1.5, NaN])('should throw Invalid count for %p', count => {
    expect(() => RandomFacts({ snappleFacts, count })).toThrow('Invalid count');
  });

  it('should throw Not enough facts when count is too large', () => {
    expect(() => RandomFacts({ snappleFacts, count: 21 })).toThrow('Not enough facts');
  });
});
