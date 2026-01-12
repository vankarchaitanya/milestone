import { axiosClient } from "./axiosClient";

export const getUser = async (userId: string) => {
  const response = await axiosClient.get(`/users/${userId}`);
  return response.data;
};

export const createUser = async (userData: { name: string; email: string }) => {
  const response = await axiosClient.post('/users', userData);
  return response.data;
};