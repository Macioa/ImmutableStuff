/**
 * Redux slice for the signed-in user: the user data and the auth token, with their selectors.
 *
 * @module state/User
 * @example
 * ```ts
 * import { UserReducer, selectUserdata } from "@state/User";
 * const user = selectUserdata(store.getState());
 * ```
 */
import { createSlice } from "@reduxjs/toolkit";
import type { PayloadAction } from "@reduxjs/toolkit";

// ** IMMUTABLE Account TYPEDEF a7c32642-db39-4182-b0b6-fbbe96ce9785 **
type Account = {
  id: string | null;
  name: string | null;
  parent_account_id: string | null;
  owner_id: string | null;
  master_account: Account | null;
  parent_accounts: Account[] | null;
  access_tags: Record<string, any>[] | null;
  inserted_at: string | null;
  updated_at: string | null;
};
// ** IMMUTABLE Account TYPEDEF a7c32642-db39-4182-b0b6-fbbe96ce9785 **

// ** IMMUTABLE User TYPEDEF 75232642-db39-4182-b0b6-fbbe96ce9785 **
type User = {
  id: string | null;
  email: string | null;
  confirmed_at: string | null;
  access_tags: Record<string, any>[] | null;
  accounts: Account[] | null;
  inserted_at: string | null;
  updated_at: string | null;
};
// ** IMMUTABLE User TYPEDEF 75232642-db39-4182-b0b6-fbbe96ce9785 **

// ** IMMUTABLE User APPSTATE 5f91e83a-2224-4eef-a1f2-cdc4f5863fba **
interface UserStoreState {
  userdata: User | null;
  token: string | null;
}
// ** IMMUTABLE User APPSTATE 5f91e83a-2224-4eef-a1f2-cdc4f5863fba **

// ** IMMUTABLE User INITIAL_APPSTATE e3c55e4a-8283-4d3a-a29e-8510132f832a **
const initialUserStoreStateState: UserStoreState = { userdata: null, token: null };
// ** IMMUTABLE User INITIAL_APPSTATE e3c55e4a-8283-4d3a-a29e-8510132f832a **

const userSlice = createSlice({
  name: "User",
  initialState: initialUserStoreStateState,
  reducers: {
    // ** IMMUTABLE User REDUCER f65d0bf8-fd5f-434c-bbeb-0d897d641d45 **
    setUserdata(state: UserStoreState, action: PayloadAction<User>) {
      state.userdata = action.payload;
    },
    // ** IMMUTABLE User REDUCER f65d0bf8-fd5f-434c-bbeb-0d897d641d45 **
    // ** IMMUTABLE User REDUCER 3aa3731c-649f-46e1-b028-e56a96715e27 **
    setToken(state: UserStoreState, action: PayloadAction<string>) {
      state.token = action.payload;
    },
    // ** IMMUTABLE User REDUCER 3aa3731c-649f-46e1-b028-e56a96715e27 **
  },
});
const UserReducer = userSlice.reducer;

// ** IMMUTABLE User SELECTOR 1311feef-8b6f-4a8d-87e7-3090e82916da **
const selectUserdata = (state: GenericAppState) => state.UserStore.userdata;
// ** IMMUTABLE User SELECTOR 1311feef-8b6f-4a8d-87e7-3090e82916da **

// ** IMMUTABLE User SELECTOR 5e973f17-d954-47aa-8eb3-3f93a82b557b **
const selectToken = (state: GenericAppState) => state.UserStore.token;
// ** IMMUTABLE User SELECTOR 5e973f17-d954-47aa-8eb3-3f93a82b557b **

// ** IMMUTABLE User GENERIC_APPSTATE 6a5d9da8-b06b-4d18-8da6-d2e26d40887c **
interface GenericAppState {
  UserStore: UserStoreState;
  [key: string]: any;
}
// ** IMMUTABLE User GENERIC_APPSTATE 6a5d9da8-b06b-4d18-8da6-d2e26d40887c **

const { setUserdata, setToken } = userSlice.actions;
export { setUserdata, setToken };
export type { User, Account, UserStoreState, GenericAppState };
export { initialUserStoreStateState, UserReducer, selectUserdata, selectToken };
export default userSlice;
