export const ParseToken = (token) => {
    let newToken = decodeURIComponent(token);
    return decodeURIComponent(newToken);
}

// export const ParseToken = (token) => {
//     return decodeURIComponent(token).replace(/%20/g, " ");
// }