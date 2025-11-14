import { AUTH_CONSTANTS } from "../constants/authConstants";

export const login = () => {
  return {
    type: AUTH_CONSTANTS.LOGIN,
  };
};

export const logout = () => {
  return {
    type: AUTH_CONSTANTS.LOGOUT,
  };
};

