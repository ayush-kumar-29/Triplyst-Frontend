import axios from "axios";
import REACT_APP_BACKEND_BASE_URL from "../constants.js";
import { AuthContext } from "../../context/auth/AuthContext.jsx";
import { useContext } from "react";

export const useAxios = () => {
  const { accessToken, saveAccessToken, clearAccessToken } = useContext(AuthContext);

  const client = axios.create({
    baseURL: REACT_APP_BACKEND_BASE_URL,
    withCredentials: true,
  });

  client.interceptors.request.use((config) => {
    if (accessToken) {
      config.headers.Authorization = `Bearer ${accessToken}`;
    }
    return config;
  });

  client.interceptors.response.use(
    (response) => response,
    async (error) => {
      if (error.response?.status === 401) {
        try {
          const res = await axios.post(
            `${REACT_APP_BACKEND_BASE_URL}/auth/refresh`,
            {},
            { withCredentials: true }
          );

          const newToken = res.data.accessToken;
          saveAccessToken(newToken);

          error.config.headers.Authorization = `Bearer ${newToken}`;
          return client(error.config);
        } catch (err) {
          clearAccessToken();
          return Promise.reject(err);
        }
      }
      return Promise.reject(error);
    }
  );

  return client;
};
