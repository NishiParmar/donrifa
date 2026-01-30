export const queryRemoval = (name) => {
    return name.toString().substr(0, name.indexOf("?"));
    // return name
}