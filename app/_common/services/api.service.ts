/**
 * Base API service wrapper for all fetch requests.
 */
export const apiService = {
  async fetch(url: string, options?: RequestInit) {
    try {
      const response = await fetch(url, {
        ...options,
        headers: {
          "Content-Type": "application/json",
          ...options?.headers,
        },
      });
      if (!response.ok) {
        throw new Error(`HTTP Error: ${response.status}`);
      }
      return await response.json();
    } catch (error) {
      console.error("API Error intercepted:", error);
      throw error;
    }
  },
};
