import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { useTheme } from '@/contexts/ThemeContext';
import { Palette, Check } from 'lucide-react';

const themes = [
  {
    id: 'tech-minimalist' as const,
    name: 'Tech Minimalist',
    description: 'Clean dark theme with cyan accents',
    preview: 'bg-gray-950 border-cyan-500'
  },
  {
    id: 'developer-dark' as const,
    name: 'Developer Dark',
    description: 'Deep dark with purple highlights',
    preview: 'bg-slate-950 border-purple-500'
  },
  {
    id: 'professional-light' as const,
    name: 'Professional Light',
    description: 'Bright and clean professional theme',
    preview: 'bg-white border-blue-500'
  },
  {
    id: 'code-studio' as const,
    name: 'Code Studio',
    description: 'Terminal-inspired developer theme',
    preview: 'bg-black border-green-400'
  }
];

export const ThemeSelector = () => {
  const { theme, setTheme } = useTheme();

  return (
    <Card className="p-6 border-border/50 bg-card">
      <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
        <Palette className="w-5 h-5 text-primary" />
        Theme Selection
      </h3>

      <div className="grid gap-4 md:grid-cols-2">
        {themes.map((themeOption) => (
          <div
            key={themeOption.id}
            className={`p-4 rounded-lg border-2 transition-all cursor-pointer ${
              theme === themeOption.id
                ? 'border-primary bg-primary/5'
                : 'border-border hover:border-primary/50'
            }`}
            onClick={() => setTheme(themeOption.id)}
          >
            <div className="flex items-start justify-between mb-3">
              <div>
                <h4 className="font-semibold">{themeOption.name}</h4>
                <p className="text-sm text-muted-foreground">
                  {themeOption.description}
                </p>
              </div>
              {theme === themeOption.id && (
                <Check className="w-5 h-5 text-primary" />
              )}
            </div>
            <div className={`h-12 rounded border-2 ${themeOption.preview}`} />
          </div>
        ))}
      </div>
    </Card>
  );
};
