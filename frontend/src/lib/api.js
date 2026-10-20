import { useAuth0 } from "@auth0/auth0-react";
import { axiosInstance } from "../lib/axios";



// 🔑 helper to get config with Authorization header
const getAuthConfig = async () => {
  const { getAccessTokenSilently } = useAuth0();
  const token = await getAccessTokenSilently({
    authorizationParams: {
      audience: import.meta.env.VITE_AUTH0_AUDIENCE,
    },
  });
  return {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  };
};

export const signUp = async (signupData) => {
  const config = await getAuthConfig();
  const response = await axiosInstance.post("/auth/signup", signupData, config);
  return response.data;
};

export const login = async (loginData) => {
  const config = await getAuthConfig();
  const response = await axiosInstance.post("/auth/login", loginData, config);
  return response.data;
};

export const logout = async () => {
  const config = await getAuthConfig();
  const response = await axiosInstance.post("/auth/logout", {}, config);
  return response.data;
};

export const getAuthUser = async () => {
  try {
    const config = await getAuthConfig();
    const res = await axiosInstance.get("/auth/me", config);
    return res.data;
  } catch (error) {
    return null;
  }
};

export const completeOnboarding = async (userData) => {
  const config = await getAuthConfig();
  const response = await axiosInstance.post("/auth/onboarding", userData, config);
  return response.data;
};

export const getFriends = async () => {
  const config = await getAuthConfig();
  const response = await axiosInstance.get("/users/friends", config);
  return response.data;
};

export const getRecommendedUsers = async () => {
  const config = await getAuthConfig();
  const response = await axiosInstance.get("/users", config);
  return response.data;
};

export const getOutgoingRequests = async () => {
  const config = await getAuthConfig();
  const response = await axiosInstance.get("/users/outgoing-requests", config);
  return response.data;
};

export const sendFriendRequest = async (userId) => {
  console.log(userId);
  const config = await getAuthConfig();
  const response = await axiosInstance.post(`/users/friend-request/${userId}`, {}, config);
  return response.data;
};

export const getFriendRequests = async () => {
  const config = await getAuthConfig();
  const response = await axiosInstance.get("/users/friend-requests", config);
  return response.data;
};

export const acceptFriendRequests = async (requestId) => {
  const config = await getAuthConfig();
  const response = await axiosInstance.put(`/users/friend-request/${requestId}`, {}, config);
  return response.data;
};

export const getStreamToken = async () => {
  const config = await getAuthConfig();
  const response = await axiosInstance.get("/chats/token", config);
  return response.data;
};
