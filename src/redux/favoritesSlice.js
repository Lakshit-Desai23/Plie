import { createSlice } from '@reduxjs/toolkit';

const favoritesSlice = createSlice({
  name: 'favorites',
  initialState: [],
  reducers: {
    addFavorite: (state, action) => {
      const exists = state.find(
        item => item.event_date_id === action.payload.event_date_id
      );

      if (!exists) {
        state.push(action.payload);
      }
    },

    removeFavorite: (state, action) => {
      return state.filter(
        item => item.event_date_id !== action.payload
      );
    },
  },
});

export const { addFavorite, removeFavorite } = favoritesSlice.actions;
export default favoritesSlice.reducer;