import { useState } from "react";
import LanguagesContext from "../context/LanguagesContext";

function LanguageProvider({ children }) {
  const [lang, setLang] = useState("en");

  return (
  
    <LanguagesContext.Provider value={{ lang, setLang }}>
      {children}
    </LanguagesContext.Provider>
  );
}

export default LanguageProvider;