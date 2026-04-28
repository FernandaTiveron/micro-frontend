const { ModuleFederationPlugin } = require("webpack").container;

module.exports = {
  devServer: {
    port: 3000,
  },
  webpack: {
    configure: (webpackConfig) => {
      webpackConfig.output.publicPath = "auto";
      return webpackConfig;
    },
    plugins: {
      add: [
        new ModuleFederationPlugin({
          name: "container",
          remotes: {
            cardapio: "cardapio@http://localhost:3001/remoteEntry.js",
            pedido: "pedido@http://localhost:3002/remoteEntry.js",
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