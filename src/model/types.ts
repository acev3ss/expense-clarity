/**
 * Shared types of the data model.
 * @module
 */

/**
 * One expense. `date` is `YYYY-MM-DD`, `cents` is a positive whole number of euro
 * cents and `category` is the name of a category.
 */
export interface Expense {
  id: string;
  date: string;
  cents: number;
  category: string;
  note: string;
}

/** Everything the app stores: the expenses and the category names. */
export interface Data {
  expenses: Expense[];
  categories: string[];
}

/** Applies an update to the data and persists the result. */
export type Change = (update: (data: Data) => Data) => void;
