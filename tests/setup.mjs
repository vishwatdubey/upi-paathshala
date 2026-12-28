// Lets Node's own test tool load our TypeScript files the way Next.js does.
import { existsSync } from "node:fs";
import { registerHooks } from "node:module";
import { fileURLToPath } from "node:url";

const src = new URL("../src/", import.meta.url);

registerHooks({
  resolve(name, context, next) {
    // Next.js uses this to keep server code out of the browser. Empty here.
    if (name === "server-only") return { url: "data:text/javascript,", shortCircuit: true };

    // Next.js finds this without its ending; Node does not.
    if (name === "next/server") return next("next/server.js", context);

    const isOurs = name.startsWith("@/") || context.parentURL?.startsWith(src.href);
    if (isOurs && /^(@\/|\.)/.test(name)) {
      const file = name.startsWith("@/")
        ? new URL(`${name.slice(2)}.ts`, src)
        : new URL(`${name}.ts`, context.parentURL);
      if (existsSync(fileURLToPath(file))) return next(file.href, context);
    }
    return next(name, context);
  },
});
