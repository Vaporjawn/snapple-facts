import GetFactByNumber from './functions/getFactByNumber/getFactByNumber';
import GetFacts from './functions/getFacts/getFacts';
import ListFacts from './functions/listFacts/listFacts';
import RandomFact from './functions/randomFact/randomFact';
import RandomFacts from './functions/randomFacts/randomFacts';
import SearchFacts from './functions/searchFacts/searchFacts';
import { SnappleFact } from './interfaces/snappleFact';
import snappleFacts from './snappleFacts';

/**
 * Represents a collection of Snapple facts.
 */
class SnappleFacts {
  /**
   * An array of Snapple facts.
   * @type {SnappleFact[]}
   */
  private snappleFacts: readonly SnappleFact[];

  /**
   * Creates a new instance of the class.
   */
  constructor() {
    this.snappleFacts = snappleFacts;
  }

  /**
   * Retrieves a copy of the array of Snapple facts. The facts themselves are frozen.
   *
   * @returns {SnappleFact[]} A new array of Snapple facts.
   */
  public getFacts(): SnappleFact[] {
    return GetFacts(this.snappleFacts);
  }

  /**
   * Retrieves a list of Snapple facts.
   *
   * @returns An array of strings representing the Snapple facts.
   */
  public listFacts(): string[] {
    return ListFacts(this.snappleFacts);
  }

  /**
   * Retrieves a SnappleFact by its number.
   * @param number - The number of the SnappleFact to retrieve (a positive integer).
   * @returns The SnappleFact object if a fact has that number, otherwise undefined.
   * @throws {Error} 'Invalid number' when `number` is not a positive integer.
   */
  public getFactByNumber(number: number): SnappleFact | undefined {
    return GetFactByNumber({ snappleFacts: this.snappleFacts, number });
  }

  /**
   * Retrieves a random SnappleFact from the collection of Snapple facts.
   * @returns {SnappleFact} A random SnappleFact.
   */
  public randomFact(): SnappleFact {
    return RandomFact(this.snappleFacts);
  }

  /**
   * Retrieves several distinct random SnappleFacts.
   * @param count - How many facts to pick (a positive integer, at most the number of facts).
   * @returns {SnappleFact[]} `count` different SnappleFacts in random order.
   */
  public randomFacts(count: number): SnappleFact[] {
    return RandomFacts({ snappleFacts: this.snappleFacts, count });
  }

  /**
   * Searches the facts by text (case-insensitive substring) or exact fact number,
   * matching the website's search.
   * @param query - The text or number to look for. An empty query returns every fact.
   * @param options - Optional `limit` on the number of results.
   * @returns {SnappleFact[]} Matching facts in number order.
   */
  public searchFacts(query: string, options?: { limit?: number }): SnappleFact[] {
    return SearchFacts({ snappleFacts: this.snappleFacts, query, limit: options?.limit });
  }
}

// Export the class as default
export default SnappleFacts;

// Also export an instance for convenience
export const snappleFactsInstance = new SnappleFacts();

// Export individual functions for convenience
export const getFacts = () => snappleFactsInstance.getFacts();
export const listFacts = () => snappleFactsInstance.listFacts();
export const getFactByNumber = (number: number) => snappleFactsInstance.getFactByNumber(number);
export const randomFact = () => snappleFactsInstance.randomFact();
export const randomFacts = (count: number) => snappleFactsInstance.randomFacts(count);
export const searchFacts = (query: string, options?: { limit?: number }) =>
  snappleFactsInstance.searchFacts(query, options);

// Export types
export { SnappleFact } from './interfaces/snappleFact';
