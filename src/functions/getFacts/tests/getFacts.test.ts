import GetFacts from '../getFacts';

const snappleFacts = [
  { number: 1, fact: 'fact 1' },
  { number: 2, fact: 'fact 2' },
];

describe('GetFacts', () => {
  it('should return every fact in order', () => {
    expect(GetFacts(snappleFacts)).toEqual(snappleFacts);
  });

  it('should return a copy, so changing it does not change the source', () => {
    const facts = GetFacts(snappleFacts);
    facts.push({ number: 3, fact: 'fact 3' });
    expect(snappleFacts).toHaveLength(2);
    expect(GetFacts(snappleFacts)).toHaveLength(2);
  });
});
