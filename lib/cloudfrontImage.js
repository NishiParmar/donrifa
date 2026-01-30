const fetchKeyFromURL = (URL = "https://cdn.meolaa.com/products/0/0/large/Hydrating-spray_1649143369.jpeg") => {
  const baseURLArray = ["https://d1vmf4qp7cgwfk.cloudfront.net/", "https://dubaioutletmall.s3.amazonaws.com/", "https://s3.us-east-1.amazonaws.com/dubaioutletmall/"];;

  // Checking if URL consists any base URL
  const baseURLFound = baseURLArray.find(baseurl => URL?.includes(baseurl))
  if (baseURLFound) {
    const encodedKey = URL.replace(baseURLFound, "");
    let imgKey = "";
    try {
      const decodedObj = JSON.parse(atob(encodedKey));
      imgKey = decodedObj.key;
    } catch (err) {
      // It means there got some issue while parsing the encoded base64URL, for example for this URL it will fail and land here
      // https://cdn.meolaa.com/products/0/0/large/Hydrating-spray_1649143369.jpeg
      imgKey = encodedKey;
    };
    const validKey = true;
    return [imgKey, validKey];
  } else return [URL, false];
};


const textencode = (str) => {
  try {
    return btoa(unescape(encodeURIComponent(str)));
  } catch (e) {
    console.error("ERROR IN textencode", e);
  }
};

const viewUnitConvert = (vwOrvh = '') => {
  if (vwOrvh.includes('vw')) {
    return parseInt((window.innerWidth / 100) * parseInt(vwOrvh));
  }
  if (vwOrvh.includes('vh')) {
    return parseInt((window.innerHeight / 100) * parseInt(vwOrvh));
  }
}
export const s3ImageLinkGen = ({ baseImgURL = "https://d1vmf4qp7cgwfk.cloudfront.net/", publicId, quality, width, height, blur }) => {
  const s3Options = { "bucket": "dubaioutletmall", "key": publicId, "edits": { "resize": {}, "flatten": { "background": { "r": 253, "g": 222, "b": 214 } }, "jpeg": { "quality": 80, "progressive": true, "mozjpeg": true } } };
  if (quality) {
    s3Options.edits.jpeg.quality = +quality;
  }
  if (width) {
    if (+width) s3Options.edits.resize.width = +width;
    else if (width?.includes('v') && typeof window !== 'undefined') {
      let widthVw = viewUnitConvert(width);
      s3Options.edits.resize.width = +widthVw;
    }
  };
  if (height) {
    if (+height) s3Options.edits.resize.height = +height;
    else if (height?.includes('v') && typeof window !== 'undefined') {
      let heightVh = viewUnitConvert(height);
      s3Options.edits.resize.height = +heightVh;
    }
  };
  if (blur) {
    s3Options.edits.jpeg.quality = 1;
    s3Options.edits.blur = +blur;
  };
  const url = `${baseImgURL}${textencode(JSON.stringify(s3Options))}`;
  return url;
}

export const fetchKeyAndGenLink = ({ URL, baseImgURL = "https://d1vmf4qp7cgwfk.cloudfront.net/", width, height, blur, quality }) => {
  let [key, validKey] = fetchKeyFromURL(URL);
  if (key && validKey) return s3ImageLinkGen({ baseImgURL: baseImgURL, width, height, blur, quality, publicId: key });
  else return key;
}


const convertImage = (w, h) => `
  <svg width="${w}" height="${h}" version="1.1" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink">
    <defs>
      <linearGradient id="g">
        <stop stop-color="#eff1f3" offset="4%" />
        <stop stop-color="#e2e2e2" offset="25%" />
        <stop stop-color="#eff1f3" offset="36%" />
      </linearGradient>
    </defs>
    <rect width="${w}" height="${h}" fill="#eff1f3" />
    <rect id="r" width="${w}" height="${h}" fill="url(#g)" />
    <animate xlink:href="#r" attributeName="x" from="-${w}" to="${w}" dur="1s" repeatCount="indefinite"  />
  </svg>`;

const toBase64 = (str) =>
  typeof window === 'undefined'
    ? Buffer.from(str).toString('base64')
    : window.btoa(str);

export const blurDataURLCreator = ({ width = 100, height = 100 }) => (`data:image/svg+xml;base64,${toBase64(
  convertImage(width, height)
)}`);
