import { execFileSync } from "node:child_process";
export default {
  base: "./",
  plugins: [
    {
      name: "wiki",
      configureServer(server) {
        server.watcher.on("all", (_, p) => {
          if (/[\\/](content|data)[\\/].*\.(md|yaml)$/.test(p))
            try {
              execFileSync(process.execPath, ["scripts/build.js"]);
            } catch (e) {
              console.error(e.message);
            }
        });
      },
    },
  ],
};
