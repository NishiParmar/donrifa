import React from "react";
import ReactImageMagnify from "react-image-magnify";
import _JSXStyle from "styled-jsx/style";
import { getCookie } from "../../lib/session";
import { WHITE_COLOR, PLACE_HOLDER } from "../../lib/config";
import { isPharmacy } from "../../lib/flow-manager/flow-detection";
import Wrapper from "../../hoc/wrapper";

const ImageMagnify = (props) => {
  const { largeImage, product } = props;

  return (
    <Wrapper>
      
      <div className={`imageZoom`} id={"imageZoom"}>
        <ReactImageMagnify
          {...{
            smallImage: {
              alt:
                product && product.images && product.images[0]
                  ? product.images[0].altText
                  : "",
              isFluidWidth: true,
              src: largeImage || PLACE_HOLDER,
              onError: (e) => {
                e.target.onerror = null;
                e.target.src = PLACE_HOLDER;
              },
              width: 400,
              height: 340,
              objectFit: "contain",
              padding: 25,
              background: "#fff",
              borderRadius: "10px",
              boxShadow: "0px 4px 9px #00000029",
              // src: PLACE_HOLDER,
            },
            enlargedImageContainerStyle: {
              background: "#fff",
              zIndex: 9999,
              width: 200,
              height: 400,
            },
            largeImage: {
              src: largeImage || PLACE_HOLDER,
              onError: (e) => {
                e.target.onerror = null;
                e.target.src = PLACE_HOLDER;
              },
               width: 2000, // try 2x or 3x your small image size
               height: 3000,
            },
            // enlargedImageStyle: {
            //   zoom: 0.5,
            // },
            lensStyle: {
              height: "100%",
            },
          }}
          enlargedImageContainerClassName="test1"
          imageClassName={"mainImage "}
          className="imgContainer"
        />
      </div>

      <style jsx>
        {`
        :global(.fade-in-hello) {
          animation: fade 0.5s ease-in;
        }
        @keyframes fade {
          0% {
            opacity: 0.1;
          }
          25% {
            opacity: 0.25;
          }
          50% {
            opacity: 0.5;
          }
          75% {
            opacity: 0.75;
          }
          100% {
            opacity: 1;
          }
        }
          :global(.mainImage) {
            position: relative;
            top: 0;
            left: 0;
            bottom: 0;
            right: 0;
            max-width: 100% !important;
            max-height: 100%;
            transition: opacity 0.1s linear;
            opacity: 1;
            margin: auto;
            z-index: 0;
            width: 90% !important;
            object-fit: contain;
            background:#ffffff;
          }

          .imageZoom{
            
            // max-height: 554px !important;
          }
     
          :global(.imgContainer) {
            // height: 100% !important;
            height: 354px !important;
            // max-height: 554px !important;
          }

          @media only screen and (min-width: 600px) and (max-width: 980px) {
            :global(.mainImage) {
              position: relative;
              top: 0;
              left: 0;
              bottom: 0;
              right: 0;
              max-width: 100% !important;
              max-height: 90%;
              transition: opacity 0.5s linear;
              opacity: 1;
              margin: auto;
              z-index: 0;
              width: 100% !important;
              object-fit: contain;
            }

            :global(.imgContainer) {
              height: 100% !important;
            }
          }

          @media only screen and (min-width: 981px) and (max-width: 1200px) {
            :global(.mainImage) {
              position: relative;
              top: 0;
              left: 0;
              bottom: 0;
              right: 0;
              max-width: 100% !important;
              max-height: 100%;
              transition: opacity 0.5s linear;
              opacity: 1;
              margin: auto;
              z-index: 0;
              width: 100% !important;
              object-fit: contain;
            }

            :global(.imgContainer) {
              height: 100% !important;
            }
          }
        `}
      </style>
    </Wrapper>
  );
};

export default ImageMagnify;
