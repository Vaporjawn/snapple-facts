import SnappleFacts, {
  getFactByNumber,
  getFacts,
  listFacts,
  randomFact,
  randomFacts,
  searchFacts,
  snappleFactsInstance,
} from '../index';

describe('public API', () => {
  const instance = new SnappleFacts();

  it('exposes the same data through the class, the instance and the named exports', () => {
    expect(getFacts()).toEqual(instance.getFacts());
    expect(snappleFactsInstance.getFacts()).toEqual(instance.getFacts());
    expect(listFacts()).toEqual(instance.listFacts());
    expect(listFacts()).toHaveLength(getFacts().length);
  });

  it('getFacts returns a copy that cannot change the shared data', () => {
    const facts = getFacts();
    const originalLength = facts.length;
    facts.push({ number: 0, fact: 'extra' });
    expect(getFacts()).toHaveLength(originalLength);
  });

  it('returned facts are frozen', () => {
    const first = getFacts()[0] as { fact: string };
    expect(() => {
      first.fact = 'changed';
    }).toThrow(TypeError);
  });

  it('getFactByNumber finds the highest-numbered fact and returns undefined for gaps', () => {
    const facts = getFacts();
    const highest = Math.max(...facts.map(f => f.number));
    expect(getFactByNumber(highest)?.number).toBe(highest);
    expect(highest).toBeGreaterThan(facts.length);
    const present = new Set(facts.map(f => f.number));
    let gap = 1;
    while (present.has(gap)) gap++;
    expect(getFactByNumber(gap)).toBeUndefined();
    expect(() => getFactByNumber(0)).toThrow('Invalid number');
  });

  it('randomFact only returns facts from the list', () => {
    const facts = getFacts();
    for (let i = 0; i < 200; i++) expect(facts).toContainEqual(randomFact());
  });

  it('randomFacts returns distinct facts', () => {
    const picked = randomFacts(10);
    expect(new Set(picked.map(f => f.number)).size).toBe(10);
    expect(instance.randomFacts(3)).toHaveLength(3);
  });

  it('searchFacts finds a known fact and matches the class method', () => {
    const results = searchFacts('goldfish');
    expect(results.length).toBeGreaterThan(0);
    expect(results.every(f => f.fact.toLowerCase().includes('goldfish'))).toBe(true);
    expect(instance.searchFacts('goldfish', { limit: 1 })).toHaveLength(1);
    expect(searchFacts('')).toHaveLength(getFacts().length);
  });
});
