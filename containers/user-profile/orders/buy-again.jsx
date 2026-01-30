import React from "react";
import _JSXStyle from "styled-jsx/style";
import CustomSlider from "../../../components/slider/slider";
import Head from "next/head";
import { useDispatch } from "react-redux";
import { BLACK_COLOR, WHITE_COLOR } from "../../../lib/config";
import CartButtons from "../../cart/buttons/cart-button";
import { inCart } from "../../../lib/cart/inCart";

const BuyAgain = (props) => {
  let arry = [1, 2, 3, 4, 5, 6, 7, 8, 9];
  const dispatch = useDispatch();
  // const { categoryData } = props.BuyAgain;
  let webSettings = {
    dots: false,
    infinite: false,
    speed: 300,
    slidesToShow: 7,
    slidesToScroll: 2,
    responsive: [
      {
        breakpoint: 1440,
        settings: {
          slidesToShow: 7,
          slidesToScroll: 2,
          dots: false,
          arrows: true,
        },
      },
      {
        breakpoint: 1024,
        settings: {
          slidesToShow: 5,
          slidesToScroll: 2,
          arrows: false,
        },
      },
      {
        breakpoint: 992,
        settings: {
          slidesToShow: 4,
          slidesToScroll: 2,
          arrows: false,
        },
      },
      {
        breakpoint: 768,
        settings: {
          slidesToShow: 3,
          slidesToScroll: 2,
          arrows: false,
        },
      },
      {
        breakpoint: 512,
        settings: {
          slidesToShow: 2,
          slidesToScroll: 2,
          arrows: false,
        },
      },
    ],
  };

  let mobileSettings = {
    slidesToShow: 3,
    dots: false,
    lazyLoad: true,
    initialSlide: 0,
    infinite: true,
    autoplay: false,
    speed: 500,
    slidesToScroll: 1,
    adaptiveHeight: true,
    arrows: false,
    responsive: [
      {
        breakpoint: 1440,
        settings: {
          slidesToShow: 7,
          slidesToScroll: 2,
          dots: false,
          arrows: true,
        },
      },
      {
        breakpoint: 1024,
        settings: {
          slidesToShow: 5,
          slidesToScroll: 2,
          arrows: false,
        },
      },
      {
        breakpoint: 992,
        settings: {
          slidesToShow: 5,
          slidesToScroll: 2,
          arrows: false,
        },
      },
      {
        breakpoint: 768,
        settings: {
          slidesToShow: 4,
          slidesToScroll: 2,
          arrows: false,
        },
      },
      {
        breakpoint: 512,
        settings: {
          slidesToShow: 2,
          slidesToScroll: 2,
          arrows: false,
        },
      },
    ],
  };
  return (
    <>
      {/* <Head>
        <link rel="stylesheet" href="/css/other/phone-input.css" />
        <link
          rel="stylesheet"
          type="text/css"
          charSet="UTF-8"
          href="https://cdnjs.cloudflare.com/ajax/libs/slick-carousel/1.6.0/slick.min.css"
        />

        <link
          rel="stylesheet"
          type="text/css"
          href="https://cdnjs.cloudflare.com/ajax/libs/slick-carousel/1.6.0/slick-theme.min.css"
        />
      </Head> */}
      {props.BuyAgain &&
        props.BuyAgain.categoryData &&
        props.BuyAgain.categoryData.length > 0 ? (
        <div className="col-12">
          <div className="">
            <h3 className="main_header pt-2">Buy Again</h3>
          </div>

          <div className="product_card_module slick_bannerArrow">
            <CustomSlider
              settings={props.isMobile ? mobileSettings : webSettings}
            >
              {props?.BuyAgain?.categoryData.map((data, indx) => {
                return (
                  <div className="product_card col-12 pl-0">
                    <img
                      src={
                        (data?.images &&
                          data?.images[0] &&
                          data?.images[0].medium) ||
                        data?.images[0].large ||
                        data?.images[0].small
                      }
                      width="100%"

                      style={{ height: props.isMobile ? "130px" : "13.167vw" }}
                      className="img_styale"
                      alt=""
                    />
                    {inCart(data.childProductId, props.cartProducts) > -1 ? (
                      <div className="d-flex justify-content-center">
                        <CartButtons
                          childProductId={data.childProductId}
                          quantity={
                            props.cartProducts[
                              inCart(data.childProductId, props.cartProducts)
                            ].quantity
                          }
                          product={data}
                          navbar={true}
                          isMobile={props.isMobile}
                        />
                      </div>
                    ) : (
                      <button
                        className="addtocart"
                        onClick={(event) =>
                          props.addToCart(
                            event,
                            0,
                            data,
                            props.myCart,
                            1,
                            dispatch
                          )
                        }
                      >
                        move to cart
                      </button>
                    )}
                  </div>
                );
              })}
            </CustomSlider>
          </div>
        </div>
      ) : (
        ""
      )}
      <style jsx>
        {`
         :global(.slick_bannerArrow > div > .slick-prev) {
          background: ${WHITE_COLOR};
          border-radius: 50%;
          height: 30px;
          width: 30px;
          right: 5px;
          box-shadow: 0 3px 10px rgb(0 0 0 / 0.2);
          left: -10px;
        }

        .product_card_module :global(.slick-slider .slick-track){
          margin-left: ${props.isMobile ? props?.BuyAgain?.categoryData?.length >= 3 ? `auto` : `initial` :  props?.BuyAgain?.categoryData?.length >= 7 ? `auto` : `initial` };
        }

        :global(.slick_bannerArrow > div > .slick-next) {
          background: ${WHITE_COLOR};
          border-radius: 50%;
          box-shadow: 0 3px 10px rgb(0 0 0 / 0.2);
          height: 30px;
          width: 30px;
          right: 5px;
        }

        :global(.slick_bannerArrow > div > .slick-prev:before) {
          border-bottom: 3px solid;
          border-left: 3px solid;
          transform: rotate(45deg);
          left: 12px;
          width: 10px;
          height: 10px;
          position: absolute;
          top: 10px;
          color: rgb(0, 0, 0) !important;
          content: "" !important;
          opacity: inherit !important;
        }

        :global(.slick_bannerArrow > div > .slick-next:before) {
          border-bottom: 3px solid;
          border-left: 3px solid;
          transform: rotate(-135deg);
          right: 12px;
          width: 10px;
          height: 10px;
          position: absolute;
          top: 10px;
          color: rgb(0, 0, 0) !important;
          content: "" !important;
          opacity: inherit !important;
        }

        .addtocart {
          color: black!important; //for safari browser
          border: 1px solid rgb(153, 153, 153);
          padding: 5px;
          border-radius: 22px;
          display: flex;
          -webkit-box-pack: center;
          justify-content: center;
          margin-top: 10px;
          text-transform: uppercase;
          //font-weight: 600;
          background: none;
          width: 100%;
          height: ${props.isMobile ? "30px" : "1.975vw"} ;
          font-size :${props.isMobile ? "12px" : "0.79vw"} ;
        }
        .main_header {
          font-size: ${props.isMobile ? "17px" : "1.119vw"} ;
          padding-bottom: 10px;
          //font-weight: 900;
        }
        .img_styale {
          object-fit: cover;
          border-radius: 8px;
        }
        `}
      </style>
    </>
  );
};
export default BuyAgain;
