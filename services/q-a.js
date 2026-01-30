import { getCurrentLanguage } from "../lib/language/getCurrentLanguage";
import { ParseToken } from "../lib/parsers/token-parser";
import { post, get, patch } from "../lib/py-request";
import { getCookie } from "../lib/session";
let language = getCurrentLanguage();
export const productQuetions = (payload) => {


    let headers = {
        // authorization: ParseToken(getCookie("token")),
        language: language,
    };

    return get(`/productQuestion?skip=${payload.skip}&limit=${payload.limit}&parentProductId=${payload.perentProductId}&trigger=${payload.trigger}&searchName=${payload.searchName}`, headers)
}
export const productQuetionsRaffles = (payload) => {
    let headers = {
        // authorization: ParseToken(getCookie("token")),
        language: language,
    };

    return get(`/productQuestion?skip=${payload.skip}&limit=${payload.limit}&parentProductId=${payload.perentProductId}&trigger=${payload.trigger}&searchName=${payload.searchName}&raffleId=${payload.raffleId}`, headers)
}
export const productQuestionPost = (payload) => {
    let finalPayload = {
        ...payload,
    };

    let headers = {
        Authorization: ParseToken(getCookie("token")),
        language: language,
    };

    return post("/productQuestion", finalPayload, headers);
};

export const productQuestionAnswer = (payload) => {
    let finalPayload = {
        ...payload,
    };

    let headers = {
        Authorization: ParseToken(getCookie("token")),
        language: language,
    };

    return post("/productQuestionAnswer", finalPayload, headers);
};
export const productAnswers = (skip, limit, questionId) => {


    let headers = {
        // authorization: ParseToken(getCookie("token")),
        language: language,
    };

    return get(`/productQuestionAnswer?skip=${0}&limit=${5}&questionId=${questionId}`, headers)
}
export const likeDislikeProduct = (payload) => {
    let finalPayload = {
        ...payload,
    };

    let headers = {
        Authorization: ParseToken(getCookie("token")),
        language: language,
    };

    return post("/productQuestionAnswerLike", finalPayload, headers);
};

export const likeDislikeProductPatch = (payload) => {
    let finalPayload = {
        ...payload,
    };

    let headers = {
        Authorization: ParseToken(getCookie("token")),
        language: language,
    };

    return patch("/productQuestionAnswerLike", finalPayload, headers);
};

export const reportProductQuestionAnswer = (payload) => {
    let finalPayload = {
        ...payload,
    };

    let headers = {
        Authorization: ParseToken(getCookie("token")),
        language: language,
    };

    return post("/reportProductQuestionAnswer", finalPayload, headers);
};
