import { NordicTheme } from "../../src/themes/nordic.ts";

// The docs wear the package's own default theme. This turns the Nordic preset
// (src/themes/nordic.ts) into CSS variables, so its palette, radii and focus ring
// have one home; theme/custom.css maps them onto VitePress's variables.

type Scale = Record<string, string>;
type Scheme = { primary: Scale; highlight: Scale; surface: Scale };
type Preset = {
    semantic: {
        primary: Scale;
        focusRing: Scale;
        colorScheme: { light: Scheme; dark: Scheme };
    };
    components: {
        button: { root: { borderRadius: string } };
        card: { root: { borderRadius: string; shadow: string } };
    };
};

const kebab = (name: string) => name.replace(/[A-Z]/g, letter => `-${letter.toLowerCase()}`);

// A preset refers to its own scales as "{primary.600}".
const resolve = (value: string) => value.replace(/\{(primary|surface)\.(\d+)\}/g, "var(--tb-$1-$2)");

const declarations = (prefix: string, scale: Scale) =>
    Object.entries(scale).map(([name, value]) => `--tb-${prefix}${kebab(name)}:${resolve(value)}`);

function scheme ({ primary, highlight, surface }: Scheme) {
    return [
        ...declarations("surface-", surface),
        ...declarations("primary-", primary),
        ...declarations("highlight-", highlight),
    ];
}

export function nordicTokensCss () {
    const { semantic, components } = NordicTheme as unknown as Preset;
    const root = [
        ...declarations("primary-", semantic.primary),
        ...declarations("focus-", semantic.focusRing),
        `--tb-radius-control:${components.button.root.borderRadius}`,
        `--tb-radius-card:${components.card.root.borderRadius}`,
        `--tb-shadow-card:${components.card.root.shadow}`,
        ...scheme(semantic.colorScheme.light),
    ];
    return `:root{${root.join(";")}}.dark{${scheme(semantic.colorScheme.dark).join(";")}}`;
}
