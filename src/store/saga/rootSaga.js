import { all } from "redux-saga/effects";
import { itemsSaga } from "./itemsSaga";

export function* rootSaga() {
  yield all([
    itemsSaga(),
    // add more sagas here
  ]);
}
