/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: ["class"],
  content: [
    './pages/**/*.{js,jsx}',
    './components/**/*.{js,jsx}',
    './app/**/*.{js,jsx}',
    './src/**/*.{js,jsx}',
    './scenes/**/*.{js,jsx}',
    './three/**/*.{js,jsx}',
  ],
  prefix: "",
  theme: {
    container: {
      center: true,
      padding: { DEFAULT: '1.5rem', md: '2.5rem', lg: '4rem' },
      screens: { '2xl': '1440px' },
    },
    extend: {
      colors: {
        // ───────── LUXURY BRAND PALETTE ─────────
        espresso:   '#1A120B', // Primary  — deepest brew, near-black
        mocha:      '#3C2A21', // Secondary — rich shadow
        latte:      '#D5CEA3', // Accent   — warm cream gold
        cream:      '#FFF8EA', // Highlight — porcelain highlight
        // Tonal scales for editorial nuance
        bean: {
          50:  '#FFF8EA',
          100: '#F5EFD9',
          200: '#E8DFC2',
          300: '#D5CEA3',
          400: '#B6A878',
          500: '#8C7A52',
          600: '#5E4A33',
          700: '#3C2A21',
          800: '#27190F',
          900: '#1A120B',
          950: '#0E0905',
        },
        // shadcn semantic mappings
        border: 'hsl(var(--border))',
        input: 'hsl(var(--input))',
        ring: 'hsl(var(--ring))',
        background: 'hsl(var(--background))',
        foreground: 'hsl(var(--foreground))',
        primary:    { DEFAULT: 'hsl(var(--primary))',    foreground: 'hsl(var(--primary-foreground))' },
        secondary:  { DEFAULT: 'hsl(var(--secondary))',  foreground: 'hsl(var(--secondary-foreground))' },
        destructive:{ DEFAULT: 'hsl(var(--destructive))',foreground: 'hsl(var(--destructive-foreground))' },
        muted:      { DEFAULT: 'hsl(var(--muted))',      foreground: 'hsl(var(--muted-foreground))' },
        accent:     { DEFAULT: 'hsl(var(--accent))',     foreground: 'hsl(var(--accent-foreground))' },
        popover:    { DEFAULT: 'hsl(var(--popover))',    foreground: 'hsl(var(--popover-foreground))' },
        card:       { DEFAULT: 'hsl(var(--card))',       foreground: 'hsl(var(--card-foreground))' },
      },
      fontFamily: {
        display: ['var(--font-playfair)', 'Playfair Display', 'serif'],
        serif:   ['var(--font-playfair)', 'Playfair Display', 'serif'],
        sans:    ['var(--font-inter)', 'Inter', 'system-ui', 'sans-serif'],
        mono:    ['ui-monospace', 'SFMono-Regular', 'monospace'],
      },
      // ───────── FLUID TYPOGRAPHY SCALE ─────────
      fontSize: {
        'display-xl': ['clamp(4rem, 11vw, 12rem)',    { lineHeight: '0.92', letterSpacing: '-0.04em', fontWeight: '500' }],
        'display-lg': ['clamp(3rem, 7.5vw, 7.5rem)',  { lineHeight: '0.96', letterSpacing: '-0.035em', fontWeight: '500' }],
        'display':    ['clamp(2.25rem, 5vw, 4.5rem)', { lineHeight: '1.02', letterSpacing: '-0.03em', fontWeight: '500' }],
        'heading':    ['clamp(1.75rem, 3vw, 2.75rem)',{ lineHeight: '1.1', letterSpacing: '-0.02em', fontWeight: '500' }],
        'subheading': ['clamp(1.125rem, 1.6vw, 1.5rem)',{ lineHeight: '1.35', letterSpacing: '-0.01em' }],
        'body-lg':    ['clamp(1.0625rem, 1.15vw, 1.25rem)', { lineHeight: '1.6' }],
        'body':       ['1rem', { lineHeight: '1.65' }],
        'caption':    ['0.8125rem', { lineHeight: '1.5', letterSpacing: '0.02em' }],
        'eyebrow':    ['0.6875rem', { lineHeight: '1', letterSpacing: '0.32em', fontWeight: '500' }],
      },
      // ───────── SPACING (8pt + editorial) ─────────
      spacing: {
        '4.5': '1.125rem',
        '13':  '3.25rem',
        '15':  '3.75rem',
        '18':  '4.5rem',
        '22':  '5.5rem',
        '30':  '7.5rem',
        '34':  '8.5rem',
        '38':  '9.5rem',
        '42':  '10.5rem',
        'gutter':  '1.5rem',
        'section': 'clamp(5rem, 10vw, 10rem)',
        'editorial': 'clamp(7rem, 14vw, 14rem)',
      },
      borderRadius: {
        lg:  'var(--radius)',
        md:  'calc(var(--radius) - 2px)',
        sm:  'calc(var(--radius) - 4px)',
        xl:  'calc(var(--radius) + 4px)',
        '2xl': 'calc(var(--radius) + 12px)',
      },
      // ───────── ELEVATION ─────────
      boxShadow: {
        'soft':     '0 1px 2px rgba(26,18,11,.06), 0 4px 12px rgba(26,18,11,.04)',
        'elevated': '0 4px 12px rgba(26,18,11,.08), 0 24px 48px -12px rgba(26,18,11,.18)',
        'lifted':   '0 8px 24px rgba(26,18,11,.12), 0 32px 80px -16px rgba(26,18,11,.32)',
        'inset-edge':'inset 0 0 0 1px rgba(213,206,163,.18)',
        'glow-latte':'0 0 0 1px rgba(213,206,163,.35), 0 0 40px rgba(213,206,163,.2)',
      },
      // ───────── BACKGROUND GRADIENTS ─────────
      backgroundImage: {
        'grain': "url('data:image/svg+xml;utf8,<svg xmlns=%22http://www.w3.org/2000/svg%22 width=%22180%22 height=%22180%22><filter id=%22n%22><feTurbulence type=%22fractalNoise%22 baseFrequency=%220.9%22 numOctaves=%222%22 stitchTiles=%22stitch%22/></filter><rect width=%22100%25%22 height=%22100%25%22 filter=%22url(%23n)%22 opacity=%220.6%22/></svg>')",
        'editorial-fade': 'radial-gradient(ellipse at top, rgba(213,206,163,.10), transparent 60%)',
        'noir-veil': 'linear-gradient(180deg, rgba(26,18,11,0) 0%, rgba(26,18,11,.85) 100%)',
      },
      // ───────── ANIMATION SYSTEM ─────────
      transitionTimingFunction: {
        'luxury':    'cubic-bezier(0.65, 0.05, 0.36, 1)',
        'silk':      'cubic-bezier(0.22, 1, 0.36, 1)',
        'cinema':    'cubic-bezier(0.83, 0, 0.17, 1)',
        'porsche':   'cubic-bezier(0.6, 0.01, 0, 1)',
        'apple':     'cubic-bezier(0.16, 1, 0.3, 1)',
      },
      transitionDuration: {
        '400': '400ms',
        '600': '600ms',
        '900': '900ms',
        '1200': '1200ms',
        '1800': '1800ms',
      },
      keyframes: {
        'accordion-down': { from: { height: '0' }, to: { height: 'var(--radix-accordion-content-height)' } },
        'accordion-up':   { from: { height: 'var(--radix-accordion-content-height)' }, to: { height: '0' } },
        'shimmer':        { '0%': { backgroundPosition: '-200% 0' }, '100%': { backgroundPosition: '200% 0' } },
        'float-slow':     { '0%,100%': { transform: 'translateY(0)' }, '50%': { transform: 'translateY(-8px)' } },
        'pulse-soft':     { '0%,100%': { opacity: '.8' }, '50%': { opacity: '1' } },
        'grain':          { '0%,100%': { transform: 'translate(0,0)' }, '25%': { transform: 'translate(-2%,1%)' }, '50%': { transform: 'translate(1%,-1%)' }, '75%': { transform: 'translate(-1%,2%)' } },
      },
      animation: {
        'accordion-down': 'accordion-down 0.2s ease-out',
        'accordion-up':   'accordion-up 0.2s ease-out',
        'shimmer':        'shimmer 2.4s linear infinite',
        'float-slow':     'float-slow 6s ease-in-out infinite',
        'pulse-soft':     'pulse-soft 3.2s ease-in-out infinite',
        'grain':          'grain 8s steps(6) infinite',
      },
    }
  },
  plugins: [require("tailwindcss-animate")],
}
