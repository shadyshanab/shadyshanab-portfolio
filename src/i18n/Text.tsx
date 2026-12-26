import React from 'react';

/** Text whose line breaks are marked with \n. */
export const Lines = ({ text }: { text: string }) =>
    text.split('\n').map((line, i) => <React.Fragment key={i}>{i > 0 && <br />}{line}</React.Fragment>);

/** Text whose highlighted parts are marked with **. */
export const Marked = ({ text }: { text: string }) =>
    text.split('**').map((part, i) => (i % 2 ? <span key={i}>{part}</span> : <React.Fragment key={i}>{part}</React.Fragment>));
