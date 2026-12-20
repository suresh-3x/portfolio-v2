import { Moon, Sun } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';

// One button: shows the theme you would switch to.
export default function ThemeSwitch() {
  const { theme, setTheme } = useTheme();
  const next = theme === 'dark' ? 'light' : 'dark';
  const Icon = next === 'light' ? Sun : Moon;
  return (
    <button
      type="button"
      className="icon-btn theme-toggle"
      onClick={() => setTheme(next)}
      aria-label={`Switch to ${next} theme`}
      title={`Switch to ${next} theme`}
    >
      <Icon size={16} aria-hidden="true" />
    </button>
  );
}
