import { STORAGE_KEYS, USER_ROLES } from '../constants/auth';

// Authentication utility functions
export const getStoredUser = () => {
  const name = localStorage.getItem(STORAGE_KEYS.LOGGED_IN_USER);
  const role = localStorage.getItem(STORAGE_KEYS.USER_ROLE);
  const email = localStorage.getItem(STORAGE_KEYS.USER_EMAIL);
  
  return { name, role, email };
};

export const isAuthenticated = () => {
  const { name, role, email } = getStoredUser();
  return !!(name && role && email);
};

export const isAdmin = () => {
  const { role } = getStoredUser();
  return role === USER_ROLES.ADMIN;
};

export const isUser = () => {
  const { role } = getStoredUser();
  return role === USER_ROLES.USER;
};

export const clearAuth = () => {
  localStorage.removeItem(STORAGE_KEYS.LOGGED_IN_USER);
  localStorage.removeItem(STORAGE_KEYS.USER_ROLE);
  localStorage.removeItem(STORAGE_KEYS.USER_EMAIL);
};

export const setAuth = (userData) => {
  localStorage.setItem(STORAGE_KEYS.LOGGED_IN_USER, userData.name);
  localStorage.setItem(STORAGE_KEYS.USER_ROLE, userData.role);
  localStorage.setItem(STORAGE_KEYS.USER_EMAIL, userData.email);
};
