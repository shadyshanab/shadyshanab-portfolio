/**
 * The share-card renderer (next/og) neither measures joined Arabic letters correctly nor
 * sets text from right to left. These helpers hand it text it can draw as is: every letter
 * in its joined shape, already in the order it appears on screen.
 */

// Unicode holds the shapes of each letter in a row: alone, at the end, at the start, in the
// middle. Letters with two shapes don't join the letter after them.
const shapes = new Map<string, string[]>();
for (let code = 0xfe80; code <= 0xfefc; code++) {
    const shape = String.fromCharCode(code);
    const letter = shape.normalize('NFKC');
    shapes.set(letter, [...(shapes.get(letter) ?? []), shape]);
}

const MARKS = /[\u064b-\u0652]/g;
// Latin letters (Lycée included) and digits, with the punctuation between them: Next.js, 3D, 7,900+.
const LATIN = /[A-Za-z0-9\u00c0-\u024f]/;
const LATIN_WORD = /^[A-Za-z0-9\u00c0-\u024f]([\x21-\x7e\u00c0-\u024f]*[A-Za-z0-9\u00c0-\u024f+%])?$/;
const PARTS = /[A-Za-z0-9\u00c0-\u024f](?:[\x21-\x7e\u00c0-\u024f]*[A-Za-z0-9\u00c0-\u024f+%])?|[^A-Za-z0-9\u00c0-\u024f]+/g;
const joinsNext = (letter?: string) => !!letter && (letter === 'ـ' || (shapes.get(letter)?.length ?? 0) === 4);
const joinsPrevious = (letter?: string) => !!letter && (letter === 'ـ' || (shapes.get(letter)?.length ?? 0) > 1);

function shape(word: string) {
    // Lam and alef are drawn as one letter.
    const letters = word.match(/ل[اأإآ]|[^]/g) ?? [];
    return letters.map((letter, i) => {
        const forms = shapes.get(letter);
        if (!forms) return letter;
        const before = joinsNext(letters[i - 1]) && forms.length > 1;
        const after = forms.length === 4 && joinsPrevious(letters[i + 1]);
        return forms[(before ? 1 : 0) + (after ? 2 : 0)];
    });
}

/** A word in display order: Arabic letters reversed, Latin words and numbers inside it kept. */
const display = (word: string) =>
    (word.match(PARTS) ?? [])
        .map((part) => (LATIN.test(part) ? part : shape(part).reverse().join('')))
        .reverse()
        .join('');

/** The words of a text, ready to be laid out in a row that runs from the right. */
export function displayWords(text: string) {
    const words: string[] = [];
    let latin = false;
    for (const word of text.replace(MARKS, '').split(' ')) {
        const isLatin = LATIN_WORD.test(word);
        // Neighbouring Latin words read from the left, so they stay together.
        if (isLatin && latin) words[words.length - 1] += ` ${word}`;
        else words.push(display(word));
        latin = isLatin;
    }
    return words;
}
