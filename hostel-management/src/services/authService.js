import api from "./api";

export const authService = {
  login: async (email, password, role = "student") => {
    return api.post("/api/auth/login", {
      email,
      password,
      role,
    });
  },

  register: async (name, email, password, role = "student") => {
    return api.post("/api/auth/register", {
      name,
      email,
      password,
      role,
    });
  },

  logout: () => {
    localStorage.removeItem("hostel_user");
  },
  
  getStudentProfile: async () => {
    return api.get("/api/student/profile");
  },
};
