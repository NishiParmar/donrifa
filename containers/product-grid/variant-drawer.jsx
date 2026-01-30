import React from "react";
import Fade from "react-reveal/Fade";
import CircularProgress from "@material-ui/core/CircularProgress";
import Button from "../../components/button/button";
import { CORRECT_PLP_ICON, CROSS_PLP_ICON, THEME_COLOR, WHITE_COLOR } from "../../lib/config";
import Wrapper from "../../hoc/wrapper";
import { useDispatch } from "react-redux";

const VariantDrawer = (props) => {
    const { sizeVarient, handleSelectVarient, handleModel, isDisabled, handleCart, closeVarient, btnText, selectVarient, product, productVarient } = props;
    
    const dispatch = useDispatch();
    return (
        <>
            <Fade bottom>
                <div className="variant_data_container">
                    <div className="variant_data col-12">
                    <div className="varient_header border-bottom">
                        <h6>Select Size</h6>
                    </div>
                    {sizeVarient && sizeVarient.length > 0
                        ? sizeVarient.map((data, index) => (
                        <div
                            className="row border_bottom align-items-center"
                            key={index}
                            onClick={
                            data.outOfStock
                                ? ""
                                : () => handleSelectVarient(data)
                            }
                        >
                            <div
                            className={
                                data.outOfStock ? "col-4" : "col-9"
                            }
                            >
                            <p
                                className={
                                selectVarient == data.size
                                    ? "Svarient_size"
                                    : "varient_size"
                                }
                            >
                                {data.size}
                            </p>
                            </div>
                            <div
                            className={
                                data.outOfStock
                                ? "col-8 pl-0 text-right"
                                : "col-3 text-right"
                            }
                            >
                            {data.outOfStock ? (
                                <Wrapper>
                                    <span className="product_soldout">
                                        Sold Out
                                    </span>
                                    <span
                                        className="product_notifyme"
                                        onClick={() => handleModel(product)}
                                    >
                                        Notify Me
                                    </span>
                                </Wrapper>
                            ) : selectVarient == data.size ? (
                                <img
                                src={CORRECT_PLP_ICON}
                                width="20px"
                                alt="Checked Icon"
                                className="checked_icon"
                                />
                            ) : (
                                ""
                            )}
                            </div>
                        </div>
                        ))
                        : ""}
                    </div>

                    {/* btn Module */}
                    <div
                    className="col-12 text-center my-3 varient_drawer"
                    // onClick={handleVariants}
                    >
                    <Button
                        className="varient_btn"
                        disabled={isDisabled}
                        style={{ opacity: isDisabled ? "0.5" : "1" }}
                        onClick={(event) =>
                        handleCart(
                            event,
                            0,
                            productVarient,
                            props.myCart,
                            1,
                            dispatch
                        )}
                    >
                        {props.cartLoading &&
                        props.addCartProductId == product.parentProductId ? (
                            <CircularProgress size={24} />
                        ) : (
                            btnText
                        )}
                    </Button>

                    <img
                        src={CROSS_PLP_ICON}
                        width="30px"
                        className="ml-2"
                        onClick={closeVarient}
                        alt=""
                    />
                    </div>
                </div>
            </Fade>
            <style jsx>
                {`
                .variant_data_container {
                    position: absolute;
                    bottom: -42px;
                    right: 0;
                    width: -webkit-fill-available;
                    box-shadow: 0 3px 10px rgb(0 0 0 / 20%);
                    border-radius: 10px;
                    z-index: 999;
                    background: ${WHITE_COLOR};
                  }
                  .variant_data {
                    height: auto;
                    // height: 195px;
                    background-color: ${WHITE_COLOR};
                  }

                  .varient_header {
                    font-size: 1.119vw;
                    // font-weight: 500;
                    padding-top: 10px;
                  }

                  .border_bottom {
                    border-bottom: 1px solid #eef0f2;
                  }

                  .varient_size {
                    margin: 0;
                    padding: 12px 0;
                    font-size: 0.79vw;
                  }
                  .Svarient_size {
                    margin: 0;
                    padding: 12px 0;
                    font-size: 0.987vw;
                    color: ${THEME_COLOR};
                  }

                  .product_soldout {
                    color: red;
                    font-size: 0.987vw;
                  }

                  
                .product_notifyme {
                    margin-left: 10px;
                    font-size: 0.987vw;
                    text-decoration: underline;
                }

                .checked_icon{
                    width : 1.317vw !important;
                  }

                  .varient_drawer {
                    display: flex;
                    align-items: center;
                    justify-content: space-around;
                  }
                  .varient_drawer img {
                    cursor: pointer;
                  }

                  :global(.varient_btn) {
                    background: ${THEME_COLOR};
                    border: none;
                    font-size: 0.79vw;
                    border-radius: 20px;
                    padding: 0.329vw 0.987vw;
                    width: 100%;
                    height: 2.436vw;
                    color: white;
                  }
        
                `}
            </style>
        </>
    )
}

export default VariantDrawer;