import api from "./api";

export const signup = async (data) => {
  const response = await api.post("/auth/signup", data);

  return response.data;
};

export const login = async (data) => {
  const response = await api.post("/auth/login", data);

  return response.data;
};

export const refreshToken = async (refreshToken) => {
  const response = await api.post("/auth/refresh-token", {
    refreshToken,
  });

  return response.data;
};

export const getAllUsers = async () => {
  const response = await api.get("/auth/users", {
  });

  return response.data;
};