// Main react Components
import React from "react";
import NextHead from "next/head";

// Img && Color
import {
  APP_NAME,
  OG_TITLE,
  OG_DESC,
  WEB_LINK,
  DESK_LOGO,
  Meta_CartImg,
  OG_LOGO,
  SMALL_LOGO,
  FB_APP_ID,
  THEME_COLOR,
} from "../../lib/config";

const defaultTitle = APP_NAME;
const defaultOGTitle = OG_TITLE;
const defaultDescription = 'There is always a chance to win.';
const defaultOGURL = WEB_LINK;
const defaultOGImage = WEB_LINK + Meta_CartImg;

const CustomHead = (props) => {
  // console.log("CustomHead", props)
  return (
    <NextHead>
      <meta charSet="UTF-8" />
      <title>{props.title || defaultTitle}</title>
      <meta
        name="description"
        content={props.description || defaultDescription}
      />

      <meta property="og:url" content={props.url || defaultOGURL} />

      <meta
        property="og:title"
        content={props.ogTitle || defaultOGTitle || defaultTitle}
      />
      <meta
        property="og:description"
        content={props.description || defaultDescription}
      />
      <meta name="mobile-web-app-capable" content="yes" />
      {/* <meta name="msapplication-TileColor" content={THEME_COLOR} />
    <meta name="msapplication-tap-highlight" content="no" />
    <meta name="theme-color" content={THEME_COLOR} /> */}
      <meta property="og:type" content="website" />

      {/* twitter */}
      <meta name="twitter:site" content={props.url || defaultOGURL} />
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:image" content={props.ogImage || defaultOGImage} />

      {/* og image */}
      <meta property="og:image" content={props.ogImage || defaultOGImage} />
      <meta property="og:image:width" content="512" />
      <meta property="og:image:height" content="512" />

      <meta property="fb:app_id" content={FB_APP_ID} />
      {/* <meta name="google-site-verification" content="CsSyl2nKKKzWkA3n7gIGFR27jtdg-jdVrCG-0MD2vXk" /> */}
      <link href={SMALL_LOGO} rel="icon" />
      <link rel="canonical" href={props.url || defaultOGURL} />
      {/* <script type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: `[{
                "@context": "https://schema.org/",
              "@type": "Product",
              "name": ${JSON.stringify(props.title)},
              "image": ${JSON.stringify(props.ogImage)},
              "description": ${JSON.stringify(props.description)},
              "brand": {
                "@type": "Brand",
              "name": ${JSON.stringify(props.brandName) || ""}
        },
              "sku": "true",
              "aggregateRating": {
                "@type": "AggregateRating",
              "ratingValue": "0",
              "bestRating": "5",
              "worstRating": "1",
              "ratingCount": "0"
        }
      }]`,
        }}
      ></script> */}
      {/* <script type="application/ld+json">
        {
          "@context": "https://schema.org/",
        "@type": "Product",
        "name": "tushar",
        "image": "https://cdn.meolaa.com/productImages/16510554585476649.jpeg",
        "description": "fyyhgu",
        "brand": {
          "@type": "Brand",
        "name": "kkkk"
  },
        "sku": "",
        "aggregateRating": {
          "@type": "AggregateRating",
        "ratingValue": "4",
        "bestRating": "5",
        "worstRating": "1",
        "ratingCount": "8"
  }
}
      </script> */}


    </NextHead>
  )};

export default CustomHead;
