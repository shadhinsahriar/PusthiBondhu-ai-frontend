tailwind.config = {
  darkMode: 'none',
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        display: ['Plus Jakarta Sans', 'Inter', 'system-ui', 'sans-serif'],
      },
      colors: {
        navy: { 950: '#070B14', 900: '#0B1220', 800: '#0F172A', 700: '#1E293B', 600: '#334155' },
        emerald: { 50: '#ECFDF5', 100: '#D1FAE5', 500: '#10B981', 600: '#059669', 700: '#047857' },
        ai: { 50: '#F5F3FF', 100: '#EDE9FE', 500: '#8B5CF6', 600: '#7C3AED', 700: '#6D28D9' }
      },
      boxShadow: {
        glass: '0 8px 32px rgba(11, 18, 32, 0.06), 0 1px 2px rgba(11, 18, 32, 0.04)',
        float: '0 14px 44px rgba(11, 18, 32, 0.11), 0 2px 6px rgba(11, 18, 32, 0.05)',
        soft: '0 2px 16px rgba(11, 18, 32, 0.045), 0 0 0 1px rgba(11, 18, 32, 0.04)',
      }
    }
  }
}
