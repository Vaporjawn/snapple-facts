import { SnappleFact } from '../../interfaces/snappleFact';

/**
 * Looks up a SnappleFact by its number.
 *
 * Fact numbers are identifiers, not array positions: they have gaps and run
 * higher than the number of facts, so the lookup matches on `number`.
 *
 * @param args - The facts to search and the fact number to find.
 * @returns The matching SnappleFact, or undefined when no fact has that number.
 * @throws {Error} 'Invalid number' when `number` is not a positive integer.
 */
const GetFactByNumber = (args: { snappleFacts: readonly SnappleFact[]; number: number }): SnappleFact | undefined => {
  const { snappleFacts, number } = args;
  if (!Number.isInteger(number) || number < 1) throw new Error('Invalid number');
  return snappleFacts.find(fact => fact.number === number);
};

export default GetFactByNumber;
