import { parseAsInteger, useQueryStates } from "nuqs";

export function useRetirementState() {
  return useQueryStates({
    current_age: parseAsInteger.withDefault(0),
    retire_age: parseAsInteger.withDefault(0),
    inflation_rate: parseAsInteger.withDefault(4), // annually
    return_rate: parseAsInteger.withDefault(4), // annually
    growth_rate: parseAsInteger.withDefault(4), // annually, increment to invest
    monthly_expense: parseAsInteger.withDefault(0),
    current_balance: parseAsInteger.withDefault(1),
  });
}