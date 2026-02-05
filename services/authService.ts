import { STORAGE_KEY_AUTH } from "../constants";
import { User } from "../types";

export const authService = {
  login: (email: string, password: string): Promise<User> => {
    return new Promise((resolve, reject) => {
      // Simulated secure check
      setTimeout(() => {
        if (email === 'admin@freshasadaisy.com' && password === 'password123') {
          const user: User = { id: 'admin-1', email, name: 'Admin User' };
          localStorage.setItem(STORAGE_KEY_AUTH, JSON.stringify(user));
          resolve(user);
        } else {
          reject(new Error("Invalid credentials"));
        }
      }, 800);
    });
  },

  logout: () => {
    localStorage.removeItem(STORAGE_KEY_AUTH);
    // Redirect is handled by the component using useNavigate
  },

  getUser: (): User | null => {
    const stored = localStorage.getItem(STORAGE_KEY_AUTH);
    return stored ? JSON.parse(stored) : null;
  },

  isAuthenticated: (): boolean => {
    return !!localStorage.getItem(STORAGE_KEY_AUTH);
  }
};