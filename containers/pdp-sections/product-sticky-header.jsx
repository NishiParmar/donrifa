
import dynamic from 'next/dynamic';
import React from 'react';
import { useSelector } from 'react-redux';
import Image from '../../components/image/image';
import { DARK_GREY, PLACE_HOLDER2, THEME_COLOR, WHITE_COLOR } from '../../lib/config';
import { attachListener, removeListener } from '../../lib/eventManagement';
import { convertToFloat } from '../../lib/math/convertToFloat';
import { isDiscountedProduct } from '../../lib/product/product';
import { getCookie } from '../../lib/session';
import Reveal  from "react-reveal/Reveal"

const ProductStickyHeader = (props) => {
    const { addToCartBtn, ProductData, currencySymbol, outOfStock, currentProductQty, handleAddItemCart } = props;
    const locale = useSelector(state => state.locale);
    const [visible, setVisible] = React.useState(false);

    const handleScroll = () => {
        setVisible(window.scrollY > 575);
      };

    React.useEffect(() => {
        attachListener(window, "scroll", handleScroll);

        return () => {
            removeListener(window, "scroll", handleScroll);
        }
    }, []);

    return (
        <>
            <Reveal effect="fadeInUp">
                {visible && (
                    <div className="col-12 ProductAddCart ">
                            <div className="row align-items-center">
                                <div className="col-6">
                                    <div className="row align-items-center">
                                        <div className="col-auto pl-4 ml-3 text-center">
                                            <Image
                                                src={
                                                    ProductData &&
                                                        ProductData.images &&
                                                        ProductData.images[0]
                                                        ? ProductData.images[0].small ||
                                                        ProductData.images[0].image
                                                        : ""
                                                }
                                                onError={(e) => {
                                                    e.target.onerror = null;
                                                    e.target.src = PLACE_HOLDER2;
                                                }}
                                                style={{
                                                    maxWidth: "70px",
                                                    borderRadius: "4px",
                                                    height: "4.279vw",
                                                }}
                                                priority
                                            />
                                        </div>
                                        <div className="col-9 pl-2">
                                            <p className="m-0" style={{ fontSize: "0.79vw" }}>
                                                <strong>
                                                    {ProductData && ProductData
                                                        ? ProductData.brandName
                                                        : ""}
                                                </strong>
                                            </p>
                                            <p className="m-0 pName text-dark">
                                                {ProductData && ProductData
                                                    ? ProductData.productName
                                                    : ""}
                                            </p>
                                            <p className="m-0 pName">
                                                {ProductData &&
                                                    ProductData.linkedVariant &&
                                                    ProductData.linkedVariant.map(
                                                        (varient, index) => (
                                                            <span key={index}>
                                                                {varient.keyName} : {varient.name}
                                                                {index <
                                                                    ProductData.linkedVariant.length - 1
                                                                    ? ", "
                                                                    : ""}
                                                            </span>
                                                        )
                                                    )}
                                            </p>
                                        </div>
                                    </div>
                                </div>
                                <div className="col-6">
                                    <div className="row align-items-center justify-content-end pr-4">
                                        <div className="col-auto HeaderPrice">
                                            {isDiscountedProduct(ProductData, "PDP") ? (
                                                <p className="m-0 basePrice">
                                                    {" "}
                                                    {currencySymbol}{" "}
                                                    {convertToFloat(
                                                        ProductData && ProductData.finalPriceList
                                                            ? ProductData.finalPriceList.basePrice
                                                            : 0.0,
                                                        2
                                                    )}
                                                </p>
                                            ) : (
                                                ""
                                            )}
                                            <p className="m-0 finalPrice">
                                                {" "}
                                                {currencySymbol}{" "}
                                                {convertToFloat(
                                                    ProductData && ProductData.finalPriceList
                                                        ? ProductData.finalPriceList.finalPrice
                                                        : 0.0,
                                                    2
                                                )}
                                            </p>
                                        </div>

                                        {outOfStock ? (
                                            <div className="col-3 soldOutSection">
                                                <h4>{locale.soldOut}</h4>
                                                {/* <p>{locale.currentlyOutOfStock}</p> */}
                                            </div>
                                        ) : (
                                            ""
                                        )}

                                        {!outOfStock &&
                                            currentProductQty &&
                                            currentProductQty.value > 0 ? (
                                            // <div className="p-0 col-auto cartDropDown">
                                            //   <form
                                            //     className={classes.root}
                                            //     autoComplete="off"
                                            //   >
                                            //     {cartQtyDropDown}
                                            //   </form>
                                            // </div>
                                            <div className="quantity_module">
                                                <div
                                                    className="Minus"
                                                    onClick={() =>
                                                        handleAddItemCart(
                                                            ProductData,
                                                            2,
                                                            0,
                                                            currentProductQty.value,
                                                            false,
                                                            false,
                                                            "removedcart"
                                                        )
                                                    }
                                                >
                                                    {" "}
                                                    -{" "}
                                                </div>
                                                <div className="number">
                                                    {currentProductQty.value}
                                                </div>
                                                <div
                                                    className="Plus"
                                                    onClick={() =>
                                                        handleAddItemCart(
                                                            ProductData,
                                                            2,
                                                            1,
                                                            currentProductQty.value
                                                        )
                                                    }
                                                >
                                                    +
                                                </div>
                                            </div>
                                        ) : (
                                            ""
                                        )}

                                        {!outOfStock ? (
                                            <div className="col-auto headerCartOption">
                                                {addToCartBtn}
                                            </div>
                                        ) : (
                                            ""
                                        )}
                                    </div>
                                </div>
                            </div> 
                    </div>
                )}
            </Reveal>
            <style jsx>
                {`
                .ProductAddCart {
                    position: fixed;
                    top:  ${getCookie("catId") ? `110px` : `81px`};
                    padding: 50px 10px 10px 10px;
                    z-index: 9;
                    background: ${WHITE_COLOR};
                    box-shadow: 0px 3px 0px -1px rgba(0, 0, 0, 0.1);
                    transition: all 0.6s ease 0s;
                  }

                  .pName {
                    letter-spacing: 0.6px;
                    margin-bottom: 10px;
                    font-weight: 400;
                    line-height: 1.8;
                    color: #454545;
                    overflow: hidden;
                    display: -webkit-box;
                    -webkit-line-clamp: 1;
                    -webkit-box-orient: vertical;
                    font-size: 0.79vw;
                  }

                  
                .HeaderPrice .basePrice {
                    font-size: 1.053vw;
                    text-decoration: line-through;
                    color: ${DARK_GREY};
                }

                .HeaderPrice .finalPrice {
                    color: rgb(186, 63, 32);
                    font-size: 1.185vw;
                    // font-weight: 500;
                }
        
                .quantity_module{
                    display: flex;
                    justify-content: space-around;
                    width: 9.875vw;
                    border: 1px solid #999;
                    align-items: center;
                    border-radius: 4px;
                 
                }

                .Minus{
                    font-size:1.977vw;
                    color:${THEME_COLOR};
                    cursor:pointer;
                }
                .Plus{
                    font-size:1.977vw;
                    color:${THEME_COLOR};
                    cursor:pointer;
                }
                .number{
                    font-size: 1.053vw;
                }
                @media only screen and (min-width: 600px) and (max-width: 1200px) and (orientation: landscape) {
                    .headerCartOption {
                      width: 15vw;
                    }
                    .ProductAddCart {
                      top:  ${getCookie("catId") ? `12.5vh` : `12.5vh`};
                    }
                  }
                `}
            </style>
        </>
    )
}

export default ProductStickyHeader;