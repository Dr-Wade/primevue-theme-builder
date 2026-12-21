import DefaultTheme from "vitepress/theme";
import type { Theme } from "vitepress";

// The --tb-* variables come from the Nordic preset (../tokens.ts, injected in the
// page head by config.ts); this sheet maps them onto VitePress.
import "./custom.css";

export default {
    extends: DefaultTheme,
} satisfies Theme;
