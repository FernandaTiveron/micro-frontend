const { ModuleFederationPlugin } = require("webpack").container;

module.exports = {
  devServer: {
    port: 3002,
  },
  webpack: {
    configure: (webpackConfig) => {
      webpackConfig.output.publicPath = "auto";
      return webpackConfig;
    },
    plugins: {
      add: [
        new ModuleFederationPlugin({
          name: "pedido",
          filename: "remoteEntry.js",
          exposes: {
            "./Pedido": "./src/Pedido",
          },
          shared: {
            react: { singleton: true, eager: true, requiredVersion: false },
            "react-dom": { singleton: true, eager: true, requiredVersion: false },
          },
        }),
      ],
    },
  },
};