import { SnappleFact } from '../../interfaces/snappleFact';

/**
 * Freezes the array and every fact in it, so shared data cannot be changed by
 * a consumer of the package.
 *
 * @param snappleFacts - The SnappleFacts to freeze.
 * @returns The same array, now deeply frozen.
 */
const FreezeFacts = (snappleFacts: SnappleFact[]): readonly SnappleFact[] => {
  snappleFacts.forEach(fact => Object.freeze(fact));
  return Object.freeze(snappleFacts);
};

export default FreezeFacts;
