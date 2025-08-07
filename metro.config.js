const { withNativeWind } = require("nativewind/metro");
const { getDefaultConfig } = require("expo/metro-config");
const path = require("path");

const config = getDefaultConfig(__dirname);

// Add resolver configuration for @/* path mapping
config.resolver = {
  ...config.resolver,
  alias: {
    "@": path.resolve(__dirname),
  },
};

module.exports = withNativeWind(config, { input: "./global.css" });
