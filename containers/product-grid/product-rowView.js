import React from 'react'
import { parseStringToHtml } from "../../lib/parsers/html-parser";
import Rating from "react-rating";
import CustomLink from '../../components/link/link';
import { fetchKeyAndGenLink } from '../../lib/cloudfrontImage';
import { CORRECT_PLP_ICON, CROSS_PLP_ICON, PLACE_HOLDER2 } from '../../lib/config';
import { convertToFloat } from '../../lib/math/convertToFloat';
import Button from '../../components/button/button';
import AddCartButton from "../../containers/cart/buttons/add-to-cart";
import Fade from "react-reveal/Fade";
const CircularProgress = dynamic(() => import("@material-ui/core/CircularProgress"));
import Wrapper from '../../hoc/wrapper';
import dynamic from 'next/dynamic';

const ProductRowView = () => {
  return (
    <>
        <div className="col-12 my-4 pb-4 border-bottom">
          <div className="row">
            <div className="col-3 cursor_pointer">
               <CustomLink
                href={`/product/${productName
                  ?.replace(/\//g, "-")
                  .replace("0.5%", "")
                  .replace("10%", "")
                  .replace(/ /g, "-")
                  .replace("&", '')
                  .replace("%", '')
                  .replace("+", '')
                  .replace(
                    /#/g,
                    "%23"
                  )}?pid=${childProductId}&cpid=${parentProductId}`}
                as={
                  `/product/${productName
                    ?.replace(/\//g, "-")
                    .replace("0.5%", "")
                    .replace("&", '')
                    .replace("%", '')
                    .replace("10%", "")
                    .replace(/#/g, "%23")}?pid=${childProductId}`
                    .replace(/%20/g, "-")
                    .replace(/,/g, "")
                    .replace("&", '')
                    .replace("%", '')
                    .replace("+", '')
                    .replace(/ /g, "-") + `&cpid=${parentProductId}`
                }
                // target="_blank"
                // style={{ width: "100%", height: "100%", display: "block" }}
              >
                <img
                  src={
                    modelImage && modelImage[0]
                      ? modelImage[0].extraLarge
                        ? fetchKeyAndGenLink({ URL: modelImage[0].extraLarge })
                        : modelImage[0].large
                          ? fetchKeyAndGenLink({ URL: modelImage[0].large })
                          : images && images[0]
                            ?  fetchKeyAndGenLink({ URL: images[0].extraLarge ||
                              images[0].large ||
                              images[0].medium ||
                              images[0].small })
                            : PLACE_HOLDER
                      : images && images[0]
                        ?  fetchKeyAndGenLink({ URL: images[0].extraLarge ||
                          images[0].large ||
                          images[0].medium ||
                          images[0].small })
                        : PLACE_HOLDER
                  }
                  width="100%"
                  onError={(e) => {
                    e.target.onerror = null;
                    e.target.src = PLACE_HOLDER2;
                  }}
                  loading="lazy"
                  height="100%"
                  style={{
                    objectFit: "cover",
                  }}
                  alt=""
                />
              </CustomLink>
            </div>
            <div className="col-6">
              <div className="brand_name cursor_pointer">{brandName}</div>
              <CustomLink
                href={`/product/${productName
                  ?.replace(/\//g, "-")
                  .replace("0.5%", "")
                  .replace("&", '')
                  .replace("%", '')
                  .replace(/ /g, "-")
                  .replace("10%", "")
                  .replace(/#/g, "%23")}?pid=${childProductId}&cpid=${parentProductId}`}
                as={
                  `/product/${productName
                    ?.replace(/\//g, "-")
                    .replace("0.5%", "")
                    .replace("&", '')
                    .replace("%", '')
                    .replace("10%", "")
                    .replace(/#/g, "%23")}?pid=${childProductId}`
                    .replace(/%20/g, "-")
                    .replace(/,/g, "")
                    .replace(/ /g, "-") + `&cpid=${parentProductId}`
                }
                // target="_blank"
                // style={{ width: "100%", height: "100%", display: "block" }}
              >
                <h6 className="product_name cursor_pointer my-1">
                  {productName}
                </h6>
              </CustomLink>
              {TotalStarRating && TotalStarRating > 0 ?
                <div className="arrow_rating">
                  <Rating
                    emptySymbol="fa fa-star-o fa-2x"
                    fullSymbol="fa fa-star fa-2x"
                    initialRating={TotalStarRating ? TotalStarRating : 0}
                    readonly={"true"}
                  />
                  <span>
                    {convertToFloat(TotalStarRating ? TotalStarRating : 0, 1)}
                  </span>
                </div>
                : ""}
              <div className="my-2">
                {/* <Button className="quick_btn">Quick View</Button> */}
                <Button
                  className="similiar_btn"
                  onClick={() => props.handleSimilarProduct(parentProductId)}
                >
                  Similar Products
                </Button>
              </div>

              {hightlight && hightlight.length > 0 ? (
                hightlight.map((data, index) => (
                  <div className="product_dec">
                    <p key={index}>- {data}</p>{" "}
                  </div>
                ))
              ) : (
                <div className="product_dec">
                  <p className="d-flex"> - {" "} {parseStringToHtml(detailDescription)}</p>{" "}
                </div>
              )}
            </div>

            <div className="col-3">
              <div className="row justify-content-end">
                <div className="col-12">
                  <div className="product_Mprice">
                    {currencySymbol}{" "}
                    {convertToFloat(finalPriceList?.finalPrice, 2)}
                  </div>
                  {convertToFloat(finalPriceList?.discountPrice, 2) > 0 ? (
                    <div>
                      {convertToFloat(finalPriceList?.discountPrice, 2) > 0 ? (
                        <span className="product_Mbase">
                          {currencySymbol}{" "}
                          {convertToFloat(finalPriceList?.basePrice, 2)}
                        </span>
                      ) : (
                        ""
                      )}
                      <span className="product_Mdiscount">
                        {getDiscount(
                          finalPriceList,
                          currencySymbol,
                          discountType
                        ) ? (
                          <p className="itemofferTag">
                            (
                            {getDiscount(
                              finalPriceList,
                              currencySymbol,
                              discountType
                            )}
                            ){" "}
                          </p>
                        ) : (
                          ""
                        )}
                      </span>
                    </div>
                  ) : (
                    ""
                  )}

                  <div className="pt-2">
                    <AddCartButton
                      childProductId={childProductId}
                      parentProductId={parentProductId}
                      product={{
                        ...product,
                        ...productVarient,
                        variantCount: isVarient,
                      }}
                      localFavOption={localFavOption}
                      setlocalFavOption={setlocalFavOption}
                      localFavOptionenable={true} 
                      handleVariants={handleVariants}
                      handleSelectVarient={handleSelectVarient}
                      itemAddedCart={itemAddedCart}
                      gridView={true}
                      showRemoveIcon={props.showRemoveIcon}
                      handleWishList={props.handleWishList}
                      onRemove={onRemove}
                    />
                  </div>

                  {/* Varient Drawer Module */}
                  {isVariant ? (
                    <Fade bottom>
                      <div className="variant_data_container_table">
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
                                props.dispatch
                              )
                            }
                          >
                            {props.cartLoading &&
                              props.addCartProductId ==
                              product.parentProductId ? (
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
                  ) : (
                    ""
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
    </>
  )
}

export default ProductRowView