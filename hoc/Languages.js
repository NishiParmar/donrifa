import React, { useContext } from "react";
import Language from "../context/language";
const useLang = () => {
  const { langCode, lang } = useContext(Language);
  return [lang, langCode];
};
export default useLang;
