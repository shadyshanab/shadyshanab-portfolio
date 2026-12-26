/**
 * Fails the build when a translation is missing something the original has: a key, or an
 * item of a list. TypeScript catches the keys but not the length of the lists.
 */
export function sameShape(original: unknown, translated: unknown, path: string) {
    if (Array.isArray(original)) {
        const length = Array.isArray(translated) ? translated.length : 'none';
        if (length !== original.length) throw new Error(`Translation of ${path}: expected ${original.length} items, found ${length}`);
        original.forEach((item, i) => sameShape(item, (translated as unknown[])[i], `${path}[${i}]`));
    } else if (original && typeof original === 'object') {
        Object.entries(original).forEach(([key, value]) => sameShape(value, (translated as Record<string, unknown>)?.[key], `${path}.${key}`));
    } else if (typeof translated !== typeof original) {
        throw new Error(`Translation of ${path} is missing`);
    }
}
