import ReactHtmlParser from 'react-html-parser';

export const parseStringToHtml = (html) => {
    return ReactHtmlParser(html);
}