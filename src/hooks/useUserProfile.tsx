import { useQuery } from "@tanstack/react-query";

export const useUserProfile = () => {
  const beUrl = import.meta.env.VITE_BE_URL;

  const fetchUserData = async () => {
    const token = localStorage.getItem("token");

    const response = await fetch(`${beUrl}/auth/me`, {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${token}`
      }
    });

    return await response.json();
  };

  return useQuery({
    queryKey: ['userProfile'],
    queryFn: fetchUserData,
    staleTime: Infinity
  });
}