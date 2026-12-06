import FreezeFacts from '../freezeFacts';

describe('FreezeFacts', () => {
  it('should freeze the array and every fact', () => {
    const frozen = FreezeFacts([{ number: 1, fact: 'a' }]);
    expect(Object.isFrozen(frozen)).toBe(true);
    expect(Object.isFrozen(frozen[0])).toBe(true);
  });

  it('should make changes throw in strict mode', () => {
    const frozen = FreezeFacts([{ number: 1, fact: 'a' }]) as unknown as { number: number; fact: string }[];
    expect(() => frozen.push({ number: 2, fact: 'b' })).toThrow(TypeError);
    expect(() => {
      (frozen[0] as { fact: string }).fact = 'changed';
    }).toThrow(TypeError);
  });
});
