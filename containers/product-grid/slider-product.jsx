import dynamic from 'next/dynamic';
import React from 'react';
import _JSXStyle from "styled-jsx/style";
import Router from "next/router";
import CustomSlider from '../../components/slider/slider';
import { fetchKeyAndGenLink } from '../../lib/cloudfrontImage';
import { PLACE_HOLDER, PLACE_HOLDER2, WHITE_COLOR } from '../../lib/config';
const CircularProgress = dynamic(() => import("@material-ui/core/CircularProgress"));

let webSetting = {
    slidesToShow: 1,
    // dots: true,
    lazyLoad: true,
    initialSlide: 0,
    infinite: true,
    autoplay: true,
    speed: 500,
    slidesToScroll: 1,
    adaptiveHeight: true,
    arrows: true,
    pauseOnHover: false,
};

const SliderProductView = ({ loader, images, productName, handlePdpRoute, childProductId, parentProductId, modelImage, product }) => {
    return (
        <>
            <div className="slick_ProductbannerArrow">
                {loader ? (
                    <div className="slider_loading">
                        <CircularProgress
                            size={24}
                            style={{ color: WHITE_COLOR }}
                        />
                    </div>
                ) : (
                    ""
                )}

                <CustomSlider settings={webSetting}>
                    {images &&
                        images.map((item, index) => (
                            <div
                                // href={`/product/${productName
                                //   ?.replace(/\//g, "-")
                                //   .replace("&", '')
                                //   .replace("%", '')
                                //   .replace("0.5%", "")
                                //   .replace("10%", "")
                                //   .replace("+", '')
                                //   .replace(
                                //     /#/g,
                                //     "%23"
                                //   )}?pid=${childProductId}&cpid=${parentProductId}`}
                                // as={
                                //   `/product/${productName
                                //     ?.replace(/\//g, "-")
                                //     .replace("&", '')
                                //     .replace("%", '')
                                //     .replace("10%", "")
                                //     .replace("0.5%", "")
                                //     .replace("+", '')
                                //     .replace(/#/g, "%23")}?pid=${childProductId}`
                                //     .replace(/%20/g, "-")
                                //     .replace(/,/g, "")
                                //     .replace(/ /g, "-") + `&cpid=${parentProductId}`
                                // }
                                // target="_blank"
                                // style={{ width: "100%", height: "100%", display: "block" }} 
                                onClick={() => Router.push(handlePdpRoute(product))}
                            >
                                <img
                                    key={index}
                                    src={
                                        item
                                            ? fetchKeyAndGenLink({ URL: item.extraLarge || item.large || item.medium, height: 400 }) ||
                                            PLACE_HOLDER2
                                            : PLACE_HOLDER2
                                    }
                                    onError={(e) => {
                                        e.target.onerror = null;
                                        e.target.src = PLACE_HOLDER2;
                                    }}
                                    loading="lazy"
                                    alt={item ? item.altText : productName}
                                    width={"100%"}
                                    style={{ height: "21.725vw", objectFit: "cover" }}
                                />
                            </div>
                        ))}
                    {modelImage &&
                        modelImage[0] &&
                        modelImage[0].extraLarge != images &&
                        images[0] &&
                        images[0].extraLarge ? (
                        <a
                            href={handlePdpRoute(product)}
                        // target="_blank"
                        // style={{ width: "100%", height: "100%", display: "block" }}
                        >
                            <img
                                key={""}
                                src={
                                    modelImage && modelImage[0]
                                        ? modelImage[0].extraLarge != ""
                                            ? fetchKeyAndGenLink({ URL: modelImage[0].extraLarge, height: 400 })
                                            : modelImage[0].large != ""
                                                ? fetchKeyAndGenLink({ URL: modelImage[0].large, height: 400 })
                                                : PLACE_HOLDER
                                        : PLACE_HOLDER
                                }
                                onError={(e) => {
                                    e.target.onerror = null;
                                    e.target.src = PLACE_HOLDER2;
                                }}
                                alt={productName}
                                loading="lazy"
                                width={"100%"}
                                style={{ height: "21.725vw" }}
                            />
                        </a>
                    ) : (
                        ""
                    )}
                </CustomSlider>
            </div>
            <style>{`
             :global(.slick_ProductbannerArrow .slick-dots) {
                top: 0px !important;
                width: 100%;
                margin: 0;
                left: 0px;
                list-style: none;
                height: 1.646vw;
                text-align: left !important;
              }
              :global(.slick_ProductbannerArrow .slick-dots li) {
                position: relative;
                display: inline-block;
                width: 15px !important;
                height: 15px !important;
                margin: 0 !important;
                padding: 0;
                cursor: pointer;
              }
              :global(.slick_ProductbannerArrow > div > .slick-prev) {
                background: transparent;
                border-radius: 50%;
                height: 1.646vw;
                box-shadow: 0 3px 10px rgb(0 0 0 / 0.2);
                width: 1.646vw;
                right: 0.329vw;
                left: 0.329vw;
                box-shadow: none;
                background: black;
              }
    
              :global(.slick_ProductbannerArrow > div > .slick-next) {
                background: transparent;
                border-radius: 50%;
                height: 1.646vw;
                box-shadow: 0 3px 10px rgb(0 0 0 / 0.2);
                width: 1.646vw;
                right: 0.329vw;
                box-shadow: none;
                background: black;
              }
    
              :global(.slick_ProductbannerArrow > div > .slick-prev:before) {
                color: ${WHITE_COLOR} !important;
                border-bottom: 1px solid;
                border-left: 1px solid;
                transform: rotate(45deg);
                left: 0.658vw;
                width: 0.592vw;
                height: 0.592vw;
                position: absolute;
                top: 0.527vw;
                content: "" !important;
                opacity: inherit !important;
              }
    
              :global(.slick_ProductbannerArrow > div > .slick-next:before) {
                border-bottom: 1px solid;
                border-left: 1px solid;
                transform: rotate(-135deg);
                left: 0.395vw;
                width: 0.592vw;
                height: 0.592vw;
                position: absolute;
                top: 0.527vw;
                color: white !important;
                content: "" !important;
                opacity: inherit !important;
              }
        `}</style>
        </>
    )
}

export default SliderProductView;