'use client'
import React, { useEffect, useState } from "react";
import Preloader from "../preloader/Preloader";

// The page is always rendered, with the preloader on top of it until the scripts are
// ready. Rendering the preloader instead of the page would leave the HTML that search
// engines and link previews read empty.
const ThemeProvider = ({ children }: { children: React.ReactNode }) => {
  const [ready, setReady] = useState(false);
  useEffect(() => setReady(true), []);
  return (
    <>
      {children}
      {!ready && <Preloader />}
    </>
  );
};

export default ThemeProvider;
