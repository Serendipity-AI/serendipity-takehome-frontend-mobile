// https://docs.expo.dev/guides/using-eslint/
module.exports = {
  extends: ["expo", "prettier"],
  plugins: ["prettier"],
  ignorePatterns: ["/dist/*", "/electron/*", "expo-env.d.ts"],
  rules: {
    "react/no-unescaped-entities": "off",
    "prettier/prettier": "error",
  },
};
