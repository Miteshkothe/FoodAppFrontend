/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        primary: '#FF6B35',
        secondary: '#004E89',
        success: '#2ECC71',
        warning: '#F39C12',
        danger: '#E74C3C',
        background: '#FFFFFF',
        foreground: '#1F2937',
        muted: '#E5E7EB',
      },
    },
  },
  plugins: [],
};
