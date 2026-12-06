import SearchFacts from '../searchFacts';

const snappleFacts = [
  { number: 1, fact: 'A goldfish has a short attention span.' },
  { number: 2, fact: 'Slugs have four noses.' },
  { number: 30, fact: 'Goldfish can see in the dark.' },
];

describe('SearchFacts', () => {
  it('should match text case-insensitively, in number order', () => {
    expect(SearchFacts({ snappleFacts, query: 'GOLDFISH' }).map(f => f.number)).toEqual([1, 30]);
  });

  it('should trim the query', () => {
    expect(SearchFacts({ snappleFacts, query: '  slugs ' })).toHaveLength(1);
  });

  it('should match an exact fact number', () => {
    expect(SearchFacts({ snappleFacts, query: '30' }).map(f => f.number)).toEqual([30]);
  });

  it('should return every fact for an empty query', () => {
    expect(SearchFacts({ snappleFacts, query: '   ' })).toEqual(snappleFacts);
  });

  it('should return an empty array when nothing matches', () => {
    expect(SearchFacts({ snappleFacts, query: 'zzz' })).toEqual([]);
  });

  it('should respect the limit', () => {
    expect(SearchFacts({ snappleFacts, query: 'goldfish', limit: 1 }).map(f => f.number)).toEqual([1]);
  });

  it.each([0, -2, 1.5, NaN])('should throw Invalid limit for %p', limit => {
    expect(() => SearchFacts({ snappleFacts, query: 'a', limit })).toThrow('Invalid limit');
  });

  it('should not treat regex characters in the query specially', () => {
    expect(SearchFacts({ snappleFacts, query: '.*' })).toEqual([]);
  });
});
