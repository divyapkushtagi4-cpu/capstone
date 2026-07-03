import { createContext, useContext, useMemo, useState } from "react";

const AuthContext = createContext(null);

const demoUsers = {
  rider: { id: "demo-rider", name: "Nova Rider", role: "rider" },
  driver: { id: "demo-driver", name: "Nova Driver", role: "driver" },
  admin: { id: "demo-admin", name: "Nova Admin", role: "admin" }
};

export function AuthProvider({ children }) {
  const [user, setUser] = useState(demoUsers.rider);

  const value = useMemo(
    () => ({
      user,
      loginAs: (role) => setUser(demoUsers[role]),
      logout: () => setUser(null)
    }),
    [user]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export const useAuth = () => useContext(AuthContext);
