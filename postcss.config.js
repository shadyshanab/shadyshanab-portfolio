// Mirrors every left/right rule for Arabic, in our SCSS and in the vendor CSS alike.
// `combined` scopes only the sided declarations to a direction, and `:where()` adds no
// specificity, so the cascade works as written in both. `html` is part of the prefix so
// that a left-to-right island on an Arabic page (a slider) doesn't get both versions.
// Rules that JavaScript positions from the left are marked `/*!rtl:ignore*/`.
module.exports = {
    plugins: {
        'postcss-rtlcss': {
            mode: 'combined',
            ltrPrefix: ':where(html[dir="ltr"])',
            rtlPrefix: ':where(html[dir="rtl"])',
            bothPrefix: ':where(html[dir])',
        },
    },
};
