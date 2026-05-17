import { call, put, takeLatest } from "redux-saga/effects";
import { itemsApi } from "../../services/api";
import {
  fetchItemsRequest,
  fetchItemsSuccess,
  fetchItemsFailure,
  fetchItemDetailRequest,
  fetchItemDetailSuccess,
  fetchItemDetailFailure,
} from "../slices/itemsSlice";


function* fetchItemsWorker() {
  try {
    const response = yield call(itemsApi.getList);
    yield put(fetchItemsSuccess(response.data));
  } catch (error) {
    yield put(fetchItemsFailure(error?.response?.data?.message || error.message));
  }
}

function* fetchItemDetailWorker(action) {
  try {
    const response = yield call(itemsApi.getDetail, action.payload); // payload = id
    yield put(fetchItemDetailSuccess(response.data));
  } catch (error) {
    yield put(fetchItemDetailFailure(error?.response?.data?.message || error.message));
  }
}

// ── Watchers ─────────────────────────────────────────────────────────────────

export function* itemsSaga() {
  yield takeLatest(fetchItemsRequest.type, fetchItemsWorker);
  yield takeLatest(fetchItemDetailRequest.type, fetchItemDetailWorker);
}
