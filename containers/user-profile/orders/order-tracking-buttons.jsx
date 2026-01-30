import React from "react";
import _JSXStyle from "styled-jsx/style";
import CustomLink from "../../../components/link/link";
import Button from "../../../components/button/button";
import Wrapper from "../../../hoc/wrapper";
import Rating from "react-rating";
import { convertToFloat } from "../../../lib/math/convertToFloat";
import { CANCEL_ORDER_URL, ORDER_URL } from "../../../fixtures/path/path";
import { PRODUCT_ORDER } from "../../../fixtures/orders/order-types";
import {
  NEW,
  ACCEPTED,
  CANCELLED,
  PACKED,
  READY_FOR_PICKUP,
  IN_DISPATCH,
  COMPLETED,
  PICKED,
  REPLACEMENT,
} from "../../../fixtures/orders/order-status-codes";

import LocationOnIcon from "@material-ui/icons/LocationOn";
import { POST_REVIEW } from "../../../fixtures/path/path";
import StarRatings from "react-star-ratings";
import { getCookie, setCookie } from "../../../lib/session";
import { BLACK_COLOR, FONT_FAMILY2, THEME_COLOR } from "../../../lib/config";

const getProductStatus = (product) => {
  return product.status ? product.status.status : 99;
};

export const OrderTrackingButtons = (props) => {
  const {
    handleReorder,
    product,
    orderData,
    currentOrder,
    openTrackOrder,
    toggleStatusDrawer,
    storeOrderDetailsFunc,
    StoreType,
    storeOrder,
    fromDetails,
    insideOrder,
    locale,
  } = props;

  return (
    <Wrapper>
      {insideOrder ? (
        ""
      ) : getProductStatus(product) == COMPLETED ? (
        StoreType == 8 ? (
          product.status.status !== CANCELLED ? (
            <div className="reorder">
              <Button
                onClick={() =>
                  openTrackOrder(product, { storeName: orderData.storeName })
                }
              >
                <div className="d-flex align-items-center">
                  <span className="pr-1">
                    <LocationOnIcon style={{ width: "14px" }} />
                  </span>
                  <span>{locale?.Track}</span>
                </div>
              </Button>
            </div>
          ) : ""
        ) : (
          ""
        )
      ) : (
        ""
      )}

      {/* Rating and Track Button Module */}
      {product.status && product.status.status == COMPLETED ? (
        <Wrapper>
          {/* <div className="WebratingSec">
            {product.status && product.status.status == COMPLETED ? (
              product.rattingData && product.rattingData.isRated == false ? (
                <div>
                  {StoreType == 1 ? (
                    ""
                  ) : (
                    <CustomLink
                      href={`/${POST_REVIEW}?pid=${product.productId}&cpid=${product.centralProductId}`}
                    >
                      <Button className="intial_rating">Rate Product</Button>
                    </CustomLink>
                  )}
                </div>
              ) : (
                <Wrapper>
                  <StarRatings
                    rating={product.rattingData && product.rattingData.rating}
                    starDimension="25px"
                    starSpacing="1px"
                    starRatedColor="#ffcd2f"
                  />
                  <CustomLink
                    href={`/${POST_REVIEW}?pid=${product.productId}&cpid=${product.centralProductId}`}
                  >
                    <p className="m-0 editreview">Edit Review</p>
                  </CustomLink>
                </Wrapper>
              )
            ) : (
              ""
            )}
          </div> */}

          {StoreType == 8 ? (
            fromDetails ? (
              ""
            ) : (
              <div className="reorder">
                {product.status.status == CANCELLED ? (
                  <Button
                    className="h-100"
                    onClick={(event) =>
                      handleReorder(
                        product.productOrderId,
                        PRODUCT_ORDER,
                        event,
                        orderData
                      )
                    }
                  >
                    {locale.buyNow}
                  </Button>
                ) : (
                  <Button
                    className="h-100"
                    onClick={(event) =>
                      handleReorder(
                        product.productOrderId,
                        PRODUCT_ORDER,
                        event,
                        orderData
                      )
                    }
                  >
                    {locale.BuyAgain}
                  </Button>
                )}
              </div>
            )
          ) : (
            ""
          )}
        </Wrapper>
      ) : (
        <Wrapper>
          {(StoreType == 8 && product.status.status !== CANCELLED) ? (
            <div className="reorder">
              <Button
                onClick={() =>
                  openTrackOrder(product, { storeName: orderData.storeName })
                }
              >
                <div className="d-flex align-items-center">
                  <span className="pr-1">
                    <LocationOnIcon style={{ width: "14px" }} />
                  </span>
                  <span>{locale?.Track}</span>
                </div>
              </Button>
            </div>
          ) : (
            ""
          )}

          {getProductStatus(product) == CANCELLED ||
          getProductStatus(product) == COMPLETED ? (
            StoreType == 8 ? (
              fromDetails ? (
                ""
              ) : (
                <div className="reorder">
                  {product.status.status == CANCELLED ? (
                    <Button
                      className="h-100"
                      onClick={(event) =>
                        handleReorder(
                          product.productOrderId,
                          PRODUCT_ORDER,
                          event,
                          orderData
                        )
                      }
                    >
                       {locale.buyNow}
                    </Button>
                  ) : (
                    <Button
                      className="h-100"
                      onClick={(event) =>
                        handleReorder(
                          product.productOrderId,
                          PRODUCT_ORDER,
                          event,
                          orderData
                        )
                      }
                    >
                      {locale.BuyAgain}
                    </Button>
                  )}
                </div>
              )
            ) : (
              ""
            )
          ) : fromDetails ? (
            ""
          ) : StoreType == 8 && product.status.status < 3? (
            <CustomLink
              href={`${CANCEL_ORDER_URL}?moid=${currentOrder.orderId}&poid=${product.productOrderId}`}
            >
              <a className=" orderAction orderCancelBtn">{locale.cancelbtn}</a>
            </CustomLink>
          ) : (
            ""
          )}
        </Wrapper>
      )}

      <style jsx>{`
        :global(.WebratingSec > span > span) {
          color: green;
          font-size: 10px;
          height: auto;
          margin-right: 8px;
        }

        .orderAction {
          text-decoration: none;
          font-size: 14px;
          font-family:${FONT_FAMILY2} !important;
          color: ${BLACK_COLOR}!important;
          border-color:${THEME_COLOR}!important;
          display: flex;
          align-items: center;
        }

        :global(.intial_rating) {
          font-size: 0.79vw;
          color: ${THEME_COLOR};
          // font-weight: 500;
          height: 1.646vw !important;
          border-width: 1px;
          border-style: solid;
          border-color: ${THEME_COLOR};
          border-image: initial;
          padding: 3px 10px;
          border-radius: 5px;
          background: transparent;
        }

        :global(.editreview) {
          text-align: left;
          font-size: 11px;
          color: green;
        }
      `}</style>
    </Wrapper>
  );
};
