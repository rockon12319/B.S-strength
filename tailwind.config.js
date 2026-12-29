/** Keep the project's existing Tailwind utilities in the production stylesheet
 * rather than requiring a third-party runtime script on every visit. */
module.exports = {
  content: ["./src/**/*.{js,jsx,ts,tsx}", "./public/index.html"],
  theme: { extend: {} },
  plugins: [],
};
