/*
In production the stylesheet is compiled to .next/static/style.css and served from /_next/static/style.css

You have to include it into the page using either next/head or a custom _document.js, as is being done in this file.
*/
/*eslint no-unused-vars: 0*/
import Document, { Head, Main, NextScript, Html } from "next/document";
import _JSXStyle from "styled-jsx/style";
import { API_KEY, FacebookPixelId } from "../lib/config";
export default class MyDocument extends Document {
  static async getInitialProps(ctx) {
    const initialProps = await Document.getInitialProps(ctx);
    return { ...initialProps };
  }

  render() {
    let gSource = `https://maps.googleapis.com/maps/api/js?key=${API_KEY}&libraries=geometry,drawing,places`

    return (
      <Html>
        <Head>
          <meta
            name="google-site-verification"
            content="XHgT3rOY33s46K9MPY7pRW8GVwcjFGJX4a8xvn51d9M"
          />
          <meta name="mobile-web-app-capable" content="yes" />
          <meta name="apple-touch-fullscreen" content="yes" />
          <meta name="apple-mobile-web-app-title" content="Expo" />
          <meta name="apple-mobile-web-app-capable" content="yes" />
          <meta
            name="apple-mobile-web-app-status-bar-style"
            content="default"
          />

          {/* Meta Pixel Code */}
           {/* <script
            dangerouslySetInnerHTML={{
              __html: `!function(f,b,e,v,n,t,s)
              {if(f.fbq)return;n=f.fbq=function(){n.callMethod?
              n.callMethod.apply(n,arguments):n.queue.push(arguments)};
              if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';
              n.queue=[];t=b.createElement(e);t.async=!0;
              t.src=v;s=b.getElementsByTagName(e)[0];
              s.parentNode.insertBefore(t,s)}(window, document,'script',
              'https://connect.facebook.net/en_US/fbevents.js');
              fbq('init', ${FacebookPixelId});
              fbq('track', 'PageView');`,
            }}
          ></script>
           <script src="https://checkout.placetopay.com/lightbox.min.js"> </script>

          <script
            async
            src={`https://www.facebook.com/tr?id=${FacebookPixelId}&ev=PageView&noscript=1`}
          ></script> */}
         {/* End Meta Pixel Code  */}

          <script src="https://checkout.placetopay.com/lightbox.min.js"> </script>

          {/* Google Tag Manager  */}
          <script async src="https://www.googletagmanager.com/gtag/js?id=G-1C4Y4HYDNN"></script>
          <script
            dangerouslySetInnerHTML={{
              __html: `window.dataLayer = window.dataLayer || []
              function gtag(){dataLayer.push(arguments)}
              gtag('js', new Date());gtag('config', 'G-1C4Y4HYDNN')`,
            }}
          ></script>
          {/* <script
            dangerouslySetInnerHTML={{
              __html: `(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
              new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
              j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
              'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
              })(window,document,'script','dataLayer','GTM-T7QL9PB');`,
            }}
          ></script> */}
          {/* End Google Tag Manager */}

          {/* checkout payment Gateway */}
          <script src="https://cdn.checkout.com/js/framesv2.min.js"></script>
          {/* end checkout payment Gateway */}
{/* 
          <link
            href="https://fonts.googleapis.com/css?family=Poppins:300,400,500,600,700&display=swap"
            rel="stylesheet"
          /> */}

          <script type="text/javascript" src={gSource}></script>

          <link
            rel="stylesheet"
            href="https://maxcdn.bootstrapcdn.com/bootstrap/4.3.1/css/bootstrap.min.css"
            crossOrigin="anonymous"
          />

          <link rel="preconnect" href="https://fonts.googleapis.com" />

          <link href="https://fonts.cdnfonts.com/css/clan-pro" rel="stylesheet"></link>

          <link
            rel="preconnect"
            href="https://fonts.gstatic.com"
            crossOrigin="true"
          />
          {/* <link
            href="https://fonts.googleapis.com/css2?family=Raleway:wght@500;600&display=swap"
            rel="stylesheet"
          /> */}

          {/* <link
            rel="stylesheet"
            href="https://use.fontawesome.com/releases/v5.8.1/css/all.css"
            integrity="sha384-50oBUHEmvpQ+1lW4y57PTFmhCaXp0ML5d60M1M7uH2+nqUivzIebhndOJK28anvf"
            crossOrigin="anonymous"
          /> */}

          {/* <link rel="stylesheet" href="/css/other/phone-input.css" /> */}

          {/* Cropper Img CDN */}
          {/* <script src="https://cdnjs.cloudflare.com/ajax/libs/cropperjs/0.8.1/cropper.min.js"></script> */}

          {/* Cropper CDN Latest */}
          {/* <link
            rel="stylesheet"
            href="https://cdnjs.cloudflare.com/ajax/libs/cropperjs/1.5.6/cropper.min.css"
          /> */}
          {/* <script src="https://checkout.razorpay.com/v1/checkout.js"></script> */}

          {/* <noscript>
            <iframe src="https://www.googletagmanager.com/ns.html?id=GTM-WVLMZDW"
            height="0" width="0" style="display:none;visibility:hidden"></iframe>
            </noscript> */}


          {/* <script
            dangerouslySetInnerHTML={{
              __html: `  window.dataLayer = window.dataLayer || [];
              function gtag(){dataLayer.push(arguments);}
              gtag('js', new Date());
            
              gtag('config', 'G-NGNTBEF260');`,
            }}
          ></script> */}
          <link href="/css/font-awesome.min.css" rel="stylesheet" />

          <link
            rel="apple-touch-icon"
            sizes="180x180"
            href="/images/banner/Fav-icon.png"
          />
          <link
            rel="apple-touch-startup-image"
            media="screen and (device-width: 320px) and (device-height: 568px) and (-webkit-device-pixel-ratio: 2) and (orientation: landscape)"
            href="/images/app_images/apple-splash-640-1136.png"
          />
          <link
            rel="apple-touch-startup-image"
            media="screen and (device-width: 375px) and (device-height: 812px) and (-webkit-device-pixel-ratio: 3) and (orientation: landscape)"
            href="/images/app_images/apple-splash-1125-2436.png"
          />
          <link
            rel="apple-touch-startup-image"
            media="screen and (device-width: 414px) and (device-height: 896px) and (-webkit-device-pixel-ratio: 2) and (orientation: landscape)"
            href="/images/app_images/apple-splash-1792-828.png"
          />
          <link
            rel="apple-touch-startup-image"
            media="screen and (device-width: 414px) and (device-height: 896px) and (-webkit-device-pixel-ratio: 2) and (orientation: portrait)"
            href="/images/app_images/apple-splash-828-1792.png"
          />
          <link
            rel="apple-touch-startup-image"
            media="screen and (device-width: 375px) and (device-height: 667px) and (-webkit-device-pixel-ratio: 2) and (orientation: landscape)"
            href="/images/app_images/apple-splash-1334-750.png"
          />
          <link
            rel="apple-touch-startup-image"
            media="screen and (device-width: 414px) and (device-height: 896px) and (-webkit-device-pixel-ratio: 3) and (orientation: portrait)"
            href="/images/app_images/apple-splash-1242-2688.png"
          />
          <link
            rel="apple-touch-startup-image"
            media="screen and (device-width: 414px) and (device-height: 736px) and (-webkit-device-pixel-ratio: 3) and (orientation: landscape)"
            href="/images/app_images/apple-splash-2208-1242.png"
          />
          <link
            rel="apple-touch-startup-image"
            media="screen and (device-width: 375px) and (device-height: 812px) and (-webkit-device-pixel-ratio: 3) and (orientation: portrait)"
            href="/images/app_images/apple-splash-1125-2436.png"
          />
          <link
            rel="apple-touch-startup-image"
            media="screen and (device-width: 414px) and (device-height: 736px) and (-webkit-device-pixel-ratio: 3) and (orientation: portrait)"
            href="/images/app_images/apple-splash-1242-2208.png"
          />
          <link
            rel="apple-touch-startup-image"
            media="screen and (device-width: 1024px) and (device-height: 1366px) and (-webkit-device-pixel-ratio: 2) and (orientation: landscape)"
            href="/images/app_images/apple-splash-2732-2048.png"
          />
          <link
            rel="apple-touch-startup-image"
            media="screen and (device-width: 414px) and (device-height: 896px) and (-webkit-device-pixel-ratio: 3) and (orientation: landscape)"
            href="/images/app_images/apple-splash-2688-1242.png"
          />
          <link
            rel="apple-touch-startup-image"
            media="screen and (device-width: 834px) and (device-height: 1112px) and (-webkit-device-pixel-ratio: 2) and (orientation: landscape)"
            href="/images/app_images/apple-splash-2224-1668.png"
          />
          <link
            rel="apple-touch-startup-image"
            media="screen and (device-width: 375px) and (device-height: 667px) and (-webkit-device-pixel-ratio: 2) and (orientation: portrait)"
            href="/images/app_images/apple-splash-750-1334.png"
          />
          <link
            rel="apple-touch-startup-image"
            media="screen and (device-width: 1024px) and (device-height: 1366px) and (-webkit-device-pixel-ratio: 2) and (orientation: portrait)"
            href="/images/app_images/apple-splash-2048-2732.png"
          />
          <link
            rel="apple-touch-startup-image"
            media="screen and (device-width: 834px) and (device-height: 1194px) and (-webkit-device-pixel-ratio: 2) and (orientation: landscape)"
            href="/images/app_images/apple-splash-2388-1668.png"
          />
          <link
            rel="apple-touch-startup-image"
            media="screen and (device-width: 834px) and (device-height: 1112px) and (-webkit-device-pixel-ratio: 2) and (orientation: portrait)"
            href="/images/app_images/apple-splash-1668-2224.png"
          />
          <link
            rel="apple-touch-startup-image"
            media="screen and (device-width: 320px) and (device-height: 568px) and (-webkit-device-pixel-ratio: 2) and (orientation: portrait)"
            href="/images/app_images/apple-splash-640-1136.png"
          />
          <link
            rel="apple-touch-startup-image"
            media="screen and (device-width: 834px) and (device-height: 1194px) and (-webkit-device-pixel-ratio: 2) and (orientation: portrait)"
            href="/images/app_images/apple-splash-1668-2388.png"
          />
          <link
            rel="apple-touch-startup-image"
            media="screen and (device-width: 768px) and (device-height: 1024px) and (-webkit-device-pixel-ratio: 2) and (orientation: landscape)"
            href="/assets/splash/apple-splash-2048-1536.png"
          />
          <link
            rel="apple-touch-startup-image"
            media="screen and (device-width: 768px) and (device-height: 1024px) and (-webkit-device-pixel-ratio: 2) and (orientation: portrait)"
            href="/assets/splash/apple-splash-1536-2048.png"
          />

          <link rel="manifest" href="/manifest.json" />
          {/* Google Tag Manager (noscript) */}
          {/* <script
            async
            src="https://www.googletagmanager.com/ns.html?id=GTM-T7QL9PB"
          ></script> */}
          {/* End Google Tag Manager (noscript) */}
          <script
            defer={true}
            src="https://cdnjs.cloudflare.com/ajax/libs/paho-mqtt/1.0.1/mqttws31.js"
            type="text/javascript"
          ></script>
          <script src="https://accounts.google.com/gsi/client" async defer></script>
    
          <script defer={true} src="/js/fingerprint.js"></script>
          {/* <script defer={true} src="/js/gtag.js"></script> */}


        </Head>


        <body>
          <Main />
          <NextScript />

          {/* <script src="https://ajax.googleapis.com/ajax/libs/jquery/1.11.1/jquery.min.js"></script> */}

          {/* <script src="https://www.gstatic.com/firebasejs/7.6.2/firebase-app.js"></script>
          <script src="https://www.gstatic.com/firebasejs/7.6.2/firebase-messaging.js"></script> */}

          <script
            src="https://code.jquery.com/jquery-3.5.1.min.js"
            integrity="sha256-9/aliU8dGd2tb6OSsuzixeV4y/faTqgFtohetphbbj0="
            crossOrigin="anonymous"
          ></script>

          <script
            src="https://maxcdn.bootstrapcdn.com/bootstrap/4.0.0/js/bootstrap.min.js"
            integrity="sha384-JZR6Spejh4U02d8jOt6vLEHfe/JQGiRRSQQxSfFWpi1MquVdAyjUar5+76PVCmYl"
            crossOrigin="anonymous"
          ></script>
        </body>

        <style jsx>
          {`
            :global(.cmn_height) {
              height: 100vh;
            }

            :global(.loaderPosition) {
              position: fixed;
              top: 50%;
              left: 50%;
              transform: translateX(-50%) translateY(-50%);
              background-color: rgba(0, 0, 0, 0.3) !important;
              height: 100vh;
              width: 100vw;
              z-index: 9999;
              justify-content: center;
              align-items: center;
              display: flex;
            }
          `}
        </style>
      </Html>
    );
  }
}
