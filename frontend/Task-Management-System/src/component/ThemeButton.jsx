import { FaMoon, FaSun } from "react-icons/fa6";
import { useTheme } from "../context/ThemeContext";

const ThemeButton = () => {
  const { theme, toggleTheme } = useTheme();
  const isDark = theme === "dark";
  return <button className="theme-toggle" type="button" onClick={toggleTheme} aria-label="Toggle colour theme">{isDark ? <FaSun /> : <FaMoon />}<span>{isDark ? "Light" : "Dark"}</span></button>;
};

export default ThemeButton;
