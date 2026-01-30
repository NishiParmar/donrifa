import { INIT_LANGUAGE_CHANGE } from "../actionTypes";

export const updateLanguage = (lang) => {
    return {
        type: INIT_LANGUAGE_CHANGE,
        lang: lang,
    };
}