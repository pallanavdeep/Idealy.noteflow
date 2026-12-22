import React from 'react';
import { Sun, Moon, Check, Palette, PanelLeft, Maximize2, Type } from 'lucide-react';
import { AccentPreset, WorkspacePreferences } from '../types/thinkspace';
import { FONT_PRESETS } from '../data/fontPresets';

interface SettingsViewProps {
  preferences: WorkspacePreferences;
  onUpdatePreferences: (patch: Partial<WorkspacePreferences>) => void;
  sidebarCollapsed: boolean;
  onToggleSidebarCollapse: () => void;
}

const ACCENTS: { id: AccentPreset; label: string; swatch: string }[] = [
  { id: 'pink', label: 'Pink', swatch: '#db2777' },
  { id: 'rose', label: 'Rose', swatch: '#e11d48' },
  { id: 'indigo', label: 'Indigo', swatch: '#5046e5' },
  { id: 'violet', label: 'Violet', swatch: '#7c3aed' },
  { id: 'cobalt', label: 'Cobalt', swatch: '#2563eb' },
  { id: 'emerald', label: 'Emerald', swatch: '#059669' },
];

export const SettingsView: React.FC<SettingsViewProps> = ({
  preferences,
  onUpdatePreferences,
  sidebarCollapsed,
  onToggleSidebarCollapse,
}) => {
  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-8 py-7 space-y-6">
      <div>
        <h1 className="font-display text-2xl font-semibold text-zinc-900 dark:text-zinc-50">
          Workspace Preferences
        </h1>
        <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-0.5">
          Customize appearance, accent color, sidebar visibility, and editor measure
        </p>
      </div>

      {/* Theme Mode */}
      <section className="bg-white dark:bg-[#0E1A33] border border-slate-200/85 dark:border-[#1A2B4F] rounded-2xl p-6 space-y-4">
        <div>
          <h2 className="font-display font-semibold text-sm text-zinc-900 dark:text-zinc-100">
            Appearance Mode
          </h2>
          <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-0.5">
            Switch between soft daylight surfaces and low-glare studio dark mode
          </p>
        </div>

        <div className="grid grid-cols-2 gap-3">
          <button
            onClick={() => onUpdatePreferences({ theme: 'light' })}
            className={`p-4 rounded-xl border text-left flex items-center justify-between transition-colors ${
              preferences.theme === 'light'
                ? 'border-[var(--accent)] bg-[var(--accent-soft)]'
                : 'border-slate-200 dark:border-[#1E3158] hover:border-slate-300 dark:hover:border-[#2C457A]'
            }`}
          >
            <div className="flex items-center gap-2.5">
              <Sun className="w-4 h-4 text-amber-500" />
              <div>
                <p className="text-sm font-medium text-[#0F1B3D] dark:text-slate-100">Light Mode</p>
                <p className="text-xs text-slate-500">Crisp daylight canvas</p>
              </div>
            </div>
            {preferences.theme === 'light' && <Check className="w-4 h-4 text-[var(--accent)]" />}
          </button>

          <button
            onClick={() => onUpdatePreferences({ theme: 'dark' })}
            className={`p-4 rounded-xl border text-left flex items-center justify-between transition-colors ${
              preferences.theme === 'dark'
                ? 'border-[var(--accent)] bg-[var(--accent-soft)]'
                : 'border-slate-200 dark:border-[#1E3158] hover:border-slate-300 dark:hover:border-[#2C457A]'
            }`}
          >
            <div className="flex items-center gap-2.5">
              <Moon className="w-4 h-4 text-pink-400" />
              <div>
                <p className="text-sm font-medium text-zinc-900 dark:text-zinc-100">Dark Mode</p>
                <p className="text-xs text-zinc-500">Midnight navy studio</p>
              </div>
            </div>
            {preferences.theme === 'dark' && <Check className="w-4 h-4 text-[var(--accent)]" />}
          </button>
        </div>
      </section>

      {/* Accent Color */}
      <section className="bg-white dark:bg-[#0E1A33] border border-slate-200/85 dark:border-[#1A2B4F] rounded-2xl p-6 space-y-4">
        <div className="flex items-center gap-2">
          <Palette className="w-4 h-4 text-zinc-400" />
          <div>
            <h2 className="font-display font-semibold text-sm text-zinc-900 dark:text-zinc-100">
              Accent Color
            </h2>
            <p className="text-xs text-zinc-500 dark:text-zinc-400">
              Applies across primary actions, active states, and highlights
            </p>
          </div>
        </div>

        <div className="flex flex-wrap gap-2.5">
          {ACCENTS.map((item) => {
            const active = preferences.accent === item.id;
            return (
              <button
                key={item.id}
                onClick={() => onUpdatePreferences({ accent: item.id })}
                className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-xl border text-xs font-medium transition-colors ${
                  active
                    ? 'border-[var(--accent)] bg-[var(--accent-soft)] text-[#0F1B3D] dark:text-slate-50'
                    : 'border-slate-200 dark:border-[#1E3158] text-slate-600 dark:text-slate-300 hover:border-slate-300 dark:hover:border-[#2C457A]'
                }`}
              >
                <span className="w-3.5 h-3.5 rounded-full" style={{ backgroundColor: item.swatch }} />
                {item.label}
              </button>
            );
          })}
        </div>
      </section>

      {/* Typography & Font Pairing */}
      <section className="bg-white dark:bg-[#0E1A33] border border-slate-200/85 dark:border-[#1A2B4F] rounded-2xl p-6 space-y-4">
        <div className="flex items-center gap-2">
          <Type className="w-4 h-4 text-slate-400" />
          <div>
            <h2 className="font-display font-semibold text-sm text-[#0F1B3D] dark:text-slate-100">
              Typography &amp; Font Pairing
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Test different heading and body font combinations across your workspace
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {FONT_PRESETS.map((preset) => {
            const active = preferences.font === preset.id;
            return (
              <button
                key={preset.id}
                onClick={() => onUpdatePreferences({ font: preset.id })}
                className={`p-4 rounded-xl border text-left transition-colors flex items-start justify-between gap-3 ${
                  active
                    ? 'border-[var(--accent)] bg-[var(--accent-soft)]'
                    : 'border-slate-200 dark:border-[#1E3158] hover:border-slate-300 dark:hover:border-[#2C457A]'
                }`}
              >
                <div className="min-w-0 space-y-1">
                  <div className="flex items-baseline gap-2.5">
                    <span
                      className="text-xl font-semibold text-zinc-900 dark:text-zinc-50"
                      style={{ fontFamily: preset.displayFont }}
                    >
                      Aa
                    </span>
                    <span
                      className="text-sm font-semibold text-zinc-900 dark:text-zinc-100 truncate"
                      style={{ fontFamily: preset.displayFont }}
                    >
                      {preset.name}
                    </span>
                  </div>
                  <p
                    className="text-xs text-zinc-600 dark:text-zinc-300"
                    style={{ fontFamily: preset.bodyFont }}
                  >
                    {preset.tagline}
                  </p>
                  <p className="text-[11px] text-zinc-400 dark:text-zinc-500 font-mono truncate">
                    {preset.pairing}
                  </p>
                </div>
                {active && <Check className="w-4 h-4 shrink-0 mt-0.5" style={{ color: 'var(--accent)' }} />}
              </button>
            );
          })}
        </div>
      </section>

      {/* Sidebar & Editor Layout */}
      <section className="bg-white dark:bg-[#0E1A33] border border-slate-200/85 dark:border-[#1A2B4F] rounded-2xl p-6 space-y-5">
        <div className="flex items-center gap-2">
          <PanelLeft className="w-4 h-4 text-zinc-400" />
          <h2 className="font-display font-semibold text-sm text-zinc-900 dark:text-zinc-100">
            Sidebar & Layout Preferences
          </h2>
        </div>

        <div className="divide-y divide-zinc-100 dark:divide-zinc-800/80">
          <label className="py-3 flex items-center justify-between gap-4 cursor-pointer">
            <div>
              <p className="text-sm font-medium text-zinc-900 dark:text-zinc-100">Show Favorites in Sidebar</p>
              <p className="text-xs text-zinc-500">Pin starred notes near the top of navigation</p>
            </div>
            <input
              type="checkbox"
              checked={preferences.showFavoritesInSidebar}
              onChange={(e) => onUpdatePreferences({ showFavoritesInSidebar: e.target.checked })}
              className="w-4 h-4 accent-[var(--accent)]"
            />
          </label>

          <label className="py-3 flex items-center justify-between gap-4 cursor-pointer">
            <div>
              <p className="text-sm font-medium text-zinc-900 dark:text-zinc-100">Show Recent Notes in Sidebar</p>
              <p className="text-xs text-zinc-500">Quick-jump list of your 4 latest edited documents</p>
            </div>
            <input
              type="checkbox"
              checked={preferences.showRecentInSidebar}
              onChange={(e) => onUpdatePreferences({ showRecentInSidebar: e.target.checked })}
              className="w-4 h-4 accent-[var(--accent)]"
            />
          </label>

          <label className="py-3 flex items-center justify-between gap-4 cursor-pointer">
            <div>
              <p className="text-sm font-medium text-zinc-900 dark:text-zinc-100">Collapse Left Sidebar</p>
              <p className="text-xs text-zinc-500">Icon-only rail to maximize center canvas space</p>
            </div>
            <input
              type="checkbox"
              checked={sidebarCollapsed}
              onChange={onToggleSidebarCollapse}
              className="w-4 h-4 accent-[var(--accent)]"
            />
          </label>
        </div>

        <div className="pt-3 border-t border-slate-100 dark:border-[#1A2B4F] flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <Maximize2 className="w-4 h-4 text-slate-400" />
            <div>
              <p className="text-sm font-medium text-[#0F1B3D] dark:text-slate-100">Note Editor Width</p>
              <p className="text-xs text-slate-500">Reading line length in the block editor</p>
            </div>
          </div>

          <div className="flex items-center gap-1 p-1 rounded-xl bg-slate-100 dark:bg-[#091124] border border-slate-200/80 dark:border-[#1A2B4F]">
            <button
              onClick={() => onUpdatePreferences({ editorWidth: 'comfortable' })}
              className={`px-3 py-1 rounded-lg text-xs font-medium transition-colors ${
                preferences.editorWidth === 'comfortable'
                  ? 'bg-white dark:bg-[#132242] text-[#0F1B3D] dark:text-slate-100 shadow-2xs'
                  : 'text-slate-500'
              }`}
            >
              Comfortable
            </button>
            <button
              onClick={() => onUpdatePreferences({ editorWidth: 'wide' })}
              className={`px-3 py-1 rounded-lg text-xs font-medium transition-colors ${
                preferences.editorWidth === 'wide'
                  ? 'bg-white dark:bg-[#132242] text-[#0F1B3D] dark:text-slate-100 shadow-2xs'
                  : 'text-slate-500'
              }`}
            >
              Wide
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};
