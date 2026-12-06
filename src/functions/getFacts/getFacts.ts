import { SnappleFact } from '../../interfaces/snappleFact';

/**
 * Returns a copy of the given SnappleFacts, so callers can sort or modify the
 * returned array without changing the shared data.
 *
 * @param snappleFacts - The SnappleFacts to copy.
 * @returns A new array holding the same (frozen) SnappleFact objects.
 */
const GetFacts = (snappleFacts: readonly SnappleFact[]): SnappleFact[] => {
  return [...snappleFacts];
};

export default GetFacts;
