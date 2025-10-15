import { useMutation } from "@tanstack/react-query";
type LoginCredentials = {
  email: string;
  password: string;
};
export const useLogin = () => {
  return useMutation({
    mutationFn: async ({ email, password }: LoginCredentials) => {
      const response = await fetch("http://93.127.203.66:8085/auth/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ email, password }),
      });
      if (!response.ok) {
        throw new Error("Network response was not ok");
      }
      return response.json();
    },
  });
};
export const useRegister = () => {
  return useMutation({
    mutationFn: async ({ email, password }: LoginCredentials) => {
      const response = await fetch("http://93.127.203.66:8085/auth/register", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ email, password }),
      });
      if (!response.ok) {
        throw new Error("Network response was not ok");
      }
      const data = await response.json();
      return data;
    },
  });
};
