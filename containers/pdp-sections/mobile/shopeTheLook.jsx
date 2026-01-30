import React from 'react'
import CustomLink from '../../../components/link/link';
import { BAG_ICON, Ecom_Cart, FAVED_PRODUCT, FAV_PRODUCT, FONT_FAMILY, FONT_FAMILY3_BOLD, MAIN_BANNER, RIGHTARROW, SHARE_MOBILE, SIDE_BANNER1, SIDE_BANNER2, STAR_ICON, THEME_COLOR, WHITE_COLOR } from '../../../lib/config';
import { getCookie } from '../../../lib/session';
import _JSXStyle from "styled-jsx/style";
import CustomizedBadges from "../../../components/badge/badge";
import { CART_URL } from "../../../fixtures/path/path";
import ProductSaveLaterCard from "../../../containers/product-card/product-save-later";
import Image from '../../../components/image/image';
import CustomSlider from '../../../components/slider/slider';
import Button from '../../../components/button/button';
// slider settings for product list
const productListSettings = {
    dots: false,
    infinite: false,
    arrows: false,
    speed: 500,
    slidesToShow: 2.3,
    slidesToScroll: 1,
  
    // responsive: [
    //   {
    //     breakpoint: 1540,
    //     settings: {
    //       slidesToShow: 5,
    //       slidesToScroll: 1,
    //       infinite: false,
    //       // initialSlide: 2
    //     },
    //   },
    // ],
    // responsive: [
    //   {
    //     breakpoint: 1000,
    //     settings: {
    //       slidesToShow: 4,
    //       slidesToScroll: 1,
    //       infinite: false,
    //       // initialSlide: 2
    //     },
    //   },
    // ],
    // responsive: [
    //   {
    //     breakpoint: 500,
    //     settings: {
    //       slidesToShow: 2.2,
    //       slidesToScroll: 2,
    //       infinite: false,
    //       // initialSlide: 2
    //     },
    //   },
    // ],
  };
const shopeTheLook = (props) => {
    const { onClose, ProductName, ProductData, isFavouriteLocal, cartProducts } = props;
  return (
    <div>
         {/* Product Header */}
         <div className="col-12 py-3 sticky_header">
            <div className="row align-items-center">
                <div className="col-2 text-left">
                    <img
                        src={RIGHTARROW}
                        width={"18px"}
                        onClick={onClose}
                        alt=""
                    />
                </div>
                <div className="col p-0">
                    {ProductName ? (
                    !getCookie("catId") ? (
                        ""
                    ) : (
                        <h4 className="m-0 scroll_pname">
                        {ProductData && ProductData.productName}
                        </h4>
                    )
                    ) : (
                    ""
                    )}
                </div>
                <div className="col-4 text-right pl-0 pdp_icon">
                    {isFavouriteLocal ? (
                    <a
                        className="favoriteBtn"
                        // onClick={this.addToFavorite.bind(this, ProductData)}
                        style={{
                        color: THEME_COLOR,
                        }}
                    >
                        <img
                        src={FAVED_PRODUCT}
                        style={{ height: "18px", width: "18px" }}
                        alt=""
                        />
                    </a>
                    ) : (
                    <a
                        className="favoriteBtn"
                        // onClick={this.addToFavorite.bind(this, ProductData)}
                    >
                        <img
                        src={FAV_PRODUCT}
                        style={{ height: "18px", width: "18px" }}
                        alt=""
                        />
                    </a>
                    )}

                    <div>
                    <img src={SHARE_MOBILE} alt=""/>
                    </div>

                    <CustomLink href={`/${CART_URL}`}>
                    <a>
                        <CustomizedBadges
                        boxMargin={"0"}
                        classNames="p-0 m-0"
                        buttonStyle={{ padding: "0" }}
                        badgeContent={
                            cartProducts && cartProducts.length > 0
                            ? cartProducts.length
                            : 0
                        }
                        >
                        <img src={Ecom_Cart} width="20px" height="20px" alt=""/>
                        </CustomizedBadges>
                    </a>
                    </CustomLink>
                </div>
            </div>
        </div>
        <div>
            <Image src={MAIN_BANNER} width="100%" className="" priority/>
        </div>
        <div className='py-2 cardSection'>
            <label className='px-2 shopTitles'>Shope the look</label>
            <div>
                <CustomSlider settings={productListSettings}>
                    <div className='px-1'>
                        <Image src={SIDE_BANNER2} width="100%" className="banners__sections" priority/>
                    </div>
                    <div className='px-1'>
                        <Image src={SIDE_BANNER1} width="100%" className="banners__sections" priority/>
                    </div>
                    <div className='px-1'>
                        <Image src={SIDE_BANNER2} width="100%" className="banners__sections" priority/>
                    </div>
                </CustomSlider>
            </div>
        </div>
        <div className='col-12 pt-3'>
            <div className='subHeader'>3 styles in this outfit</div>
            <div className='py-2 outfit__section d-flex justify-content-around flex-column'>
                <div className='d-flex py-1'>
                    <div>
                        <Image src={STAR_ICON} width="15px" className="" priority/>
                    </div>
                    <div className='pl-2'>Free shipping to India in 3-5 days</div>
                </div>
                <div className='d-flex py-1'>
                    <div>
                        <Image src={STAR_ICON} width="15px" className="" priority/>
                    </div>
                    <div className='pl-2'>Free climate compensated shipping</div>
                </div>
                <div className='d-flex py-1'>
                    <div>
                        <Image src={STAR_ICON} width="15px" className="" priority/>
                    </div>
                    <div className='pl-2'>Free returns within 90 days</div>
                </div>
                <div className='d-flex py-1'>
                    <div>
                        <Image src={STAR_ICON} width="15px" className="" priority/>
                    </div>
                    <div className='pl-2'>Free returns within 90 days</div>
                </div>
            </div>
            <div className='py-3'>
                <div className="py-1 d-flex justify-content-between">
                    <div>Original Price (4 products)</div>
                    <div>INR 140</div>
                </div>
                <div className="py-1 d-flex justify-content-between">
                    <div>Outfit discount 0%</div>
                    <div>INR 140</div>
                </div>
                <div className="col-12 product_line" />
                <div className="py-1 d-flex justify-content-between">
                    <div className='finelTotel'>4 Items Subtotal</div>
                    <div className='finelTotel'>INR 140</div>
                </div>
            </div>
        </div>
        <div className='addBag_container'>
            <div className='addBagBtn'>ADD TO CART</div>
        </div>
        <style jsx>{`
        
        .product_line {
            background: #F7F8FF;
            height: 6px;
          }

          .addBag_container{
            padding: 9px 15px;
            position: sticky;
            bottom: 0;
            background: #fff;
            box-shadow: rgb(0 0 0 / 30%) 0px 0px 10px;
          }

          .addBagBtn{
            background: ${THEME_COLOR};
            padding: 9px;
            text-align: center;
            color: #fff;
            border-radius: 30px;
          }

                .scroll_pname {
                display: -webkit-box;
                -webkit-line-clamp: 1;
                -webkit-box-orient: vertical;
                overflow: hidden;
                font-size: 18px;
                font-family:${FONT_FAMILY3_BOLD};
                }
                .finelTotel{
                    font-weight: bolder;
                }

                .shopTitles{
                    font-size: 13px;
                    font-family: ${FONT_FAMILY};
                }

                .cardSection{
                    border-bottom: 1px solid #E7E9FA;
                }

                .favoriteBtn i {
                    color: #cccccc;
                  }
        
                  .favoriteBtn:hover {
                    cursor: pointer;
                  }
                  .product__SubTotel{
                      //font-weight: 600;
                  }
                  :global(.checkout__btn, .checkout__btn:hover){
                      width: 100%;
                      background: ${THEME_COLOR};
                      border-radius: 41px;
                      height: 41px;
                      color: #fff;
                  }
                  .outfit__section{
                      height: calc(100% - 19px);
                  }

                  .billmain_section{
                    background: ${THEME_COLOR}12;
                    border-radius: 11px;   
                }
                .orderBill__section{
                    border-bottom: 1px solid #D9D9D9;
                }
                  .banners__sections{
                    border-radius: 6px;
                }

                  .headerDetails{
                    font-size: 13px;
                    font-weight: 400;  
                    color: #d2d5dd;                  
                }
                  
                .subHeader{
                    font-size: 13px;
                    //font-weight: 600;                    
                }

              .sticky_header {
                position: sticky;
                top: 0;
                z-index: 99;
                background: ${WHITE_COLOR};
                box-shadow: rgba(0, 0, 0, 0.05) 0px 4px 2px;
              }

              .pdp_icon {
                display: flex;
                justify-content: space-around;
              }
          
        `}</style>
    </div>
  )
}

export default shopeTheLook