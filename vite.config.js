import { defineConfig } from "vite";
import { resolve } from "path";

export default defineConfig({
    root: "src/",
    publicDir: "../public",
    envDir: "../",
    build: {
        outDir: "../dist",
        rollupOptions: {
            input: {
                main: resolve(__dirname, "src/index.html"),
                showsinfo: resolve(__dirname, "src/show/index.html"),
                savedlists: resolve(__dirname, "/watchlist/index.html"),

            }
        }
    }

});
