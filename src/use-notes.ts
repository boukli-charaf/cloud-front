import { useQuery } from "@tanstack/react-query";

export const useGetNotes = () => {
   const token = localStorage.getItem("token");
  return useQuery({
    queryKey: ["notes"],
    queryFn: async () => {
      const response = await fetch("http://", {
        method: "GET",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
          
        },
      });
      if (!response.ok) {
        throw new Error("Network response was not ok");
      }
      return response.json();
    },
  });
};
