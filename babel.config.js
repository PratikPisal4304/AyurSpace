module.exports = function (api) {
  api.cache(true);
  return {
    presets: ["babel-preset-expo"],
    plugins: [
      [
        "module-resolver",
        {
          root: ["./src"],
          alias: {
            "@": "./src",
            "@/components": "./src/components",
            "@/modules": "./src/modules",
            "@/store": "./src/store",
            "@/hooks": "./src/hooks",
            "@/utils": "./src/utils",
            "@/types": "./src/types",
            "@/constants": "./src/constants",
            "@/db": "./src/db",
            "@/services": "./src/services",
          },
        },
      ],
    ],
  };
};
