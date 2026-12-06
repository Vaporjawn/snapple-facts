import GetFactByNumber from '../getFactByNumber';

const snappleFacts = [
  { number: 1, fact: 'fact 1' },
  { number: 2, fact: 'fact 2' },
  { number: 50, fact: 'fact 50' },
];

describe('getFactByNumber', () => {
  it('should return a fact for a valid number', () => {
    expect(GetFactByNumber({ snappleFacts, number: 1 })).toEqual({ number: 1, fact: 'fact 1' });
  });

  it('should find a fact whose number is larger than the list length', () => {
    expect(GetFactByNumber({ snappleFacts, number: 50 })).toEqual({ number: 50, fact: 'fact 50' });
  });

  it('should return undefined for a number that no fact has', () => {
    expect(GetFactByNumber({ snappleFacts, number: 3 })).toBeUndefined();
    expect(GetFactByNumber({ snappleFacts, number: 9999 })).toBeUndefined();
  });

  it.each([0, -1, 1.5, NaN, Infinity])('should throw Invalid number for %p', number => {
    expect(() => GetFactByNumber({ snappleFacts, number })).toThrow('Invalid number');
  });
});
