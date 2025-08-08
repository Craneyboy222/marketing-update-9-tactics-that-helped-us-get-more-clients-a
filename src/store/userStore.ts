import { createStore } from 'redux';

const initialState = { users: [] };

const userReducer = (state = initialState, action) => {
  switch (action.type) {
    case 'ADD_USER':
      return { ...state, users: [...state.users, action.payload] };
    default:
      return state;
  }
};

export const userStore = createStore(userReducer);