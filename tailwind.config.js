/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        border: "var(--border)",
        background: "var(--background)",
        foreground: "var(--foreground)",
        primary: {
          DEFAULT: "var(--primary)",
          foreground: "var(--primary-foreground)",
          hover: "var(--primary-hover)",
        },
        secondary: {
          DEFAULT: "var(--secondary)",
          foreground: "var(--secondary-foreground)",
        },
        card: {
          DEFAULT: "var(--card)",
          foreground: "var(--card-foreground)",
        },
        success: {
          DEFAULT: "var(--success)",
          foreground: "var(--success-foreground)",
        },
        muted: {
          DEFAULT: "var(--muted)",
          foreground: "var(--muted-foreground)",
        },
        accent: {
          DEFAULT: "var(--accent)",
          foreground: "var(--accent-foreground)",
        }
      },
      borderRadius: {
        xl: "0.75rem",
        '2xl': "1rem",
        '3xl': "1.5rem",
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        display: ['Outfit', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        'soft': '0 2px 10px 0 rgba(0, 0, 0, 0.03), 0 8px 30px 0 rgba(0, 0, 0, 0.02)',
        'premium': '0 4px 20px -2px rgba(0, 0, 0, 0.04), 0 10px 40px -4px rgba(0, 0, 0, 0.02)',
        'premium-hover': '0 6px 24px -2px rgba(0, 0, 0, 0.06), 0 16px 48px -4px rgba(0, 0, 0, 0.03)',
      }
    },
  },
  plugins: [],
}
