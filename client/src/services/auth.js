const getToken = () => {
  return localStorage.getItem("accessToken");
};

const getUser = () => {
  const user = localStorage.getItem("user");

  if (!user) {
    return null;
  }

  try {
    return JSON.parse(user);
  } catch {
    return null;
  }
};

const isLoggedIn = () => {
  return !!getToken();
};

const logout = () => {
  localStorage.removeItem("accessToken");
  localStorage.removeItem("user");
};

export {
  getToken,
  getUser,
  isLoggedIn,
  logout,
};