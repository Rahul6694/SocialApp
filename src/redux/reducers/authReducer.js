import { AUTH_CONSTANTS } from "../constants/authConstants";

const initialState = {
  isAuthenticated: false,
};

const authReducer = (state = initialState, action) => {
  switch (action.type) {
    case AUTH_CONSTANTS.LOGIN:
      return {
        ...state,
        isAuthenticated: true,
      };
    case AUTH_CONSTANTS.LOGOUT:
      return {
        ...state,
        isAuthenticated: false,
      };
    default:
      return state;
  }
};

export default authReducer;

