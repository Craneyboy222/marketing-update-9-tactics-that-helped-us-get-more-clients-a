import { createStore } from 'redux';

const initialState = { categories: [] };

const categoryReducer = (state = initialState, action) => {
  switch (action.type) {
    case 'ADD_CATEGORY':
      return { ...state, categories: [...state.categories, action.payload] };
    default:
      return state;
  }
};

export const categoryStore = createStore(categoryReducer);