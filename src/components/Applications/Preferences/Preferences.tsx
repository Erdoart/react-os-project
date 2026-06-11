import { useThemeContext } from "@context/ThemeContext/ThemeContext";

export const Preferences = () => {
  const { isDark, toggleTheme } = useThemeContext();

  return (
    <div className="flex flex-col flex-1 max-h-full px-6 overflow-y-auto">
      <h1 className="w-full mb-6 text-4xl font-bold text-left text-black dark:text-black">
        Preferences
      </h1>

      <button
        onClick={toggleTheme}
        className="px-4 py-2 border rounded-xl w-fit dark:bg-slate-700 dark:text-white"
      >
        {isDark ? "Light Mode" : "Dark Mode"}
      </button>
    </div>
  );
};
