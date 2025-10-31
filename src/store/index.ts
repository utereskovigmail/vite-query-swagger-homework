import {configureStore} from "@reduxjs/toolkit";
import {apiCategory} from "../services/apiCategory.ts";
import {apiAuth} from "../services/CreateUser.tsx";

export const store = configureStore({
   reducer: {
       [apiCategory.reducerPath]: apiCategory.reducer,
       [apiAuth.reducerPath]: apiAuth.reducer
   },
   middleware: (getDefaultMiddleware) =>
       getDefaultMiddleware().concat(apiCategory.middleware, apiAuth.middleware),
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;

