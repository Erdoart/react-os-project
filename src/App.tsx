import { PowerButton } from "@components/PowerButton/PowerButton";

import { useAuthContext } from "@context/AuthContext/AuthContext";

import { Login } from "@pages/Login/Login";
import { MainScreen } from "@pages/MainScreen/MainScreen";
import { useThemeContext } from "@context/ThemeContext/ThemeContext";
function App() {
  const { isAuthenticated } = useAuthContext();

  const { isDark } = useThemeContext();

  return (
    <div
      className={`w-full flex h-screen ${
        isDark
          ? "bg-slate-900 text-white"
          : "bg-gradient-to-b from-primary to-secondary"
      }`}
    >
      {!isAuthenticated ? <Login /> : <MainScreen />}

      <PowerButton />
    </div>
  );
}

export default App;
