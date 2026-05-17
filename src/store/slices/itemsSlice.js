import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  list: [],
  detail: null,
  loading: false,
  detailLoading: false,
  error: null,
};

const itemsSlice = createSlice({
  name: "items",
  initialState,
  reducers: {
    // ── List ──────────────────────────────────────────────
    fetchItemsRequest(state) {
      state.loading = true;
      state.error = null;
    },
    fetchItemsSuccess(state, action) {
      state.loading = false;
      state.list = action.payload;
    },
    fetchItemsFailure(state, action) {
      state.loading = false;
      state.error = action.payload;
    },

    // ── Detail ────────────────────────────────────────────
    fetchItemDetailRequest(state) {
      state.detailLoading = true;
      state.error = null;
      state.detail = null;
    },
    fetchItemDetailSuccess(state, action) {
      state.detailLoading = false;
      state.detail = action.payload;
    },
    fetchItemDetailFailure(state, action) {
      state.detailLoading = false;
      state.error = action.payload;
    },
  },
});

export const {
  fetchItemsRequest,
  fetchItemsSuccess,
  fetchItemsFailure,
  fetchItemDetailRequest,
  fetchItemDetailSuccess,
  fetchItemDetailFailure,
} = itemsSlice.actions;

export default itemsSlice.reducer;
