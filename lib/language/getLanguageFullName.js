export const getFullName = (lang) => {
    switch (lang) {
        case "ms":
            return "Malay";
        case "en":
            return "English";
        case "es":
            return "Spanish";
        case "ar":
            return "Arab";
        default:
            return "English"
    }
}