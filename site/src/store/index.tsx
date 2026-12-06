/**
 * The site's Redux store: the requests slice and the signed-in (demo) user.
 *
 * @module store
 * @example
 * ```tsx
 * <Provider store={SiteStore}><App /></Provider>;
 * ```
 */
import { configureStore, combineReducers } from "@reduxjs/toolkit";
import { requestReducer } from "@requests/index";
import type { RequestsStoreState } from "@requests/index";
import { UserReducer } from "@state/User";
import type { UserStoreState } from "@state/User";

type SiteState = {
  requestsStore: RequestsStoreState;
  UserStore: UserStoreState;
};

const SiteStore = configureStore({
  reducer: combineReducers({ requestsStore: requestReducer, UserStore: UserReducer }),
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: {
        ignoredActionPaths: ["payload.details.callback", "payload.request"],
        ignoredPaths: ["requestsStore.activeRequests"],
      },
    }),
});

export { SiteStore };
export type { SiteState };
