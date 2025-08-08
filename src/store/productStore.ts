import { createStore } from 'redux';

const initialState = { products: [] };

const productReducer = (state = initialState, action) => {
  switch (action.type) {
    case 'ADD_PRODUCT':
      return { ...state, products: [...state.products, action.payload] };
    default:
      return state;
  }
};

export const productStore = createStore(productReducer);