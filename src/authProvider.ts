export const authProvider = {
  login: async ({ username, password }: { username: string; password: string }) => {
    const response = await fetch("http://localhost:3000/api/auth/login", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        email: username,
        password,
      }),
    });

    const data = await response.json();

    if (!response.ok) {
      return Promise.reject(data.error || "Login failed");
    }

    localStorage.setItem("token", data.token);

    return;
  },

  logout: async () => {
    localStorage.removeItem("token");
    return;
  },

  checkAuth: async () => {
    return localStorage.getItem("token")
      ? Promise.resolve()
      : Promise.reject();
  },

  checkError: async (error: any) => {
    if (error?.status === 401 || error?.status === 403) {
      localStorage.removeItem("token");
      return Promise.reject();
    }
    return Promise.resolve();
  },

  getPermissions: async () => {
    return [];
  },
};