import { configureStore } from "@reduxjs/toolkit";
import createSagaMiddleware from "redux-saga";
import itemsReducer from "./slices/itemsSlice";
import { rootSaga } from "./saga/rootSaga";

const sagaMiddleware = createSagaMiddleware();

export const store = configureStore({
  reducer: {
    items: itemsReducer,
    // add more reducers here
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({ thunk: false }).concat(sagaMiddleware),
});

sagaMiddleware.run(rootSaga);
