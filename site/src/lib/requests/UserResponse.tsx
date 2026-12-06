/**
 * Types for the auth app's user responses.
 *
 * @module requests/UserResponse
 * @example
 * ```ts
 * import type { UserResponse } from "@requests/UserResponse";
 * const user: UserResponse = await res.json();
 * ```
 */
// ** IMMUTABLE User API_RESPONSE cd4e6565-45ea-4e2b-b332-81a692d67add **
import type { User } from "../state/User";

type BaseQuery = { query?: Record<string, any> };

type UserResponse = BaseQuery & { data: User | User[]; count?: number };

type CountUserResponse = { success_count: number; fail_count: number };

type PartialUserResponse = BaseQuery & {
  success_count: number;
  fail_count: number;
  data: User[];
  failed: any[];
};

type AllUserResponse = UserResponse | CountUserResponse | PartialUserResponse;

export type { UserResponse, CountUserResponse, PartialUserResponse, AllUserResponse };
// ** IMMUTABLE User API_RESPONSE cd4e6565-45ea-4e2b-b332-81a692d67add **
