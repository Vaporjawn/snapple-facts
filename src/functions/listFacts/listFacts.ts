import { SnappleFact } from '../../interfaces/snappleFact';

/**
 * Lists the text of every SnappleFact.
 *
 * @param snappleFacts - The SnappleFacts to list.
 * @returns The fact text of each SnappleFact, in order.
 */
const ListFacts = (snappleFacts: readonly SnappleFact[]): string[] => {
  return snappleFacts.map(fact => fact.fact);
};

export default ListFacts;
