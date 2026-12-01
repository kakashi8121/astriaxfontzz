/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: 'class',
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}"
  ],
  theme: {
    extend: {
      colors: {
        background: 'var(--bg-color, #090a0f)',
        panel: 'var(--panel-bg, rgba(13, 16, 26, 0.75))',
        'panel-border': 'var(--panel-border, rgba(255, 255, 255, 0.08))',
        accent: {
          cyan: '#00f2fe',
          purple: '#9d4edd',
          pink: '#f72585',
          amber: '#ffaa00',
          emerald: '#10b981',
          blue: '#3a86ff'
        }
      },
      backdropBlur: {
        xs: '2px',
        glass: '16px',
        heavy: '24px'
      },
      boxShadow: {
        'glass': '0 8px 32px 0 rgba(0, 0, 0, 0.37)',
        'neon-cyan': '0 0 15px rgba(0, 242, 254, 0.35)',
        'neon-purple': '0 0 15px rgba(157, 78, 221, 0.35)',
        'neon-pink': '0 0 15px rgba(247, 37, 133, 0.35)',
        'glow': '0 0 25px rgba(0, 242, 254, 0.2)'
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
        mono: ['JetBrains Mono', 'Fira Code', 'monospace']
      }
    }
  },
  plugins: []
};
