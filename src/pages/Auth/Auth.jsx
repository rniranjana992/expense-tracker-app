export const getUsers = () => JSON.parse(localStorage.getItem("users")) || [];

export const saveUsers = (users) =>
  localStorage.setItem("users", JSON.stringify(users));

export const loginUser = (email) =>
  localStorage.setItem("loggedInUser", email);

export const getLoggedInUser = () =>
  localStorage.getItem("loggedInUser");

export const logoutUser = () =>
  localStorage.removeItem("loggedInUser");
