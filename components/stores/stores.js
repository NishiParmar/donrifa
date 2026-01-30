// Main react Components
import React from "react";
import _JSXStyle from "styled-jsx/style";
import { connect } from "react-redux";
import Router from "next/router";

// Wrapper Components
import Wrapper from "../../hoc/wrapper";

import CircularProgress from "@material-ui/core/CircularProgress";

// Img && Color
import {
  STAR,
  DriverIcon,
  Delivery_sign,
  Discount_img,
  RESTAURANT_CAT_TEXT,
  FONT_FAMILY,
} from "../../lib/config";

// Imported Components
import DeliveryModal from "../../components/delivery-modal/modal";
import ProductCard from "../pedijaRestaurants/mobile-productcard";

// Services Components
import { getCookie, getCookiees, setCookie } from "../../lib/session";
import { isFoodFlow } from "../../lib/flow-manager/flow-detection";
import { isUserLoggedIn } from "../../lib/user-actions/isUserLoggedIn";

class Stores extends React.Component {
  state = {};

  // click on store card
  handleStoreLink = (store) => {
    let storeName = store && store.storeName.replace(/[, /]+/g, "").trim();
    setCookie("storeid", store._id);
    let uri = `${store.businessLocationAddress.address}`;
    let url = uri.replace(/[, /]+/g, "-").trim();
    setCookie("storeAddress", url);
    if (getCookie("service") == RESTAURANT_CAT_TEXT) {
      Router.push(`/food/${getCookie("ucity")}/${getCookie("service")}/${url}`);
    } else {
      Router.push(`/stores/${getCookie("service")}/${storeName}/${url}`);
    }
  };
  render() {
    const { foodStore, userProfileData } = this.props;
    return (
      <Wrapper>
        <div className="row mx-0">
          <div className="col-12">
            {foodStore &&
              foodStore.favourite &&
              foodStore.favourite.length > 0 && (
                <div className="row itemsRow align-items-center  customBorder4">
                  <div className="col-12">
                    <p className="mb-3 text-capitalize header_class">
                      {" "}
                      Your Favourite{" "}
                      {isFoodFlow() ? getCookie("service") : "Stores"}
                    </p>
                    <div className="row mb-3">
                      {foodStore.favourite.map((store, index) => {
                        let value = Array.isArray(store);
                        return (
                          <>
                            {value ? (
                              ""
                            ) : (
                              <Wrapper>
                                <div
                                  onClick={() => this.handleStoreLink(store)}
                                  className="col-12 card_post"
                                  key={"recomm" + index}
                                >
                                  <ProductCard store={store} />
                                </div>
                              </Wrapper>
                            )}
                          </>
                        );
                      })}
                    </div>
                  </div>
                </div>
              )}

            {foodStore &&
              foodStore.otherStores &&
              foodStore.otherStores.length > 0 && (
                <div className="row itemsRow align-items-center  customBorder4">
                  <div className="col-12">
                    <p className="my-3 pb-2 header_class">
                      Recommended{" "}
                      {isFoodFlow() ? getCookie("service") : "Stores"}
                    </p>
                    <div className="row">
                      {foodStore.otherStores.map((store, index) => {
                        let value = Array.isArray(store);
                        return (
                          <>
                            {value ? (
                              ""
                            ) : (
                              <Wrapper>
                                <div
                                  onClick={() => this.handleStoreLink(store)}
                                  className="col-12 card_post"
                                  key={"recomm" + index}
                                >
                                  <ProductCard store={store} />
                                </div>
                              </Wrapper>
                            )}
                          </>
                        );
                      })}
                    </div>
                  </div>
                </div>
              )}

            {foodStore &&
              foodStore.closeStores &&
              foodStore.closeStores.length > 0 && (
                <div className="row  itemsRow align-items-center mb-3 pb-3 customBorder4">
                  <div className="col-12">
                    <h5 className="my-4 header_class">
                      Closed {isFoodFlow() ? getCookie("service") : "Stores"}
                    </h5>
                    <div className="row">
                      {foodStore.closeStores.map((store, index) => (
                        <Wrapper>
                          <div
                            className="col-12"
                            key={"close" + index}
                            onClick={() => this.handleStoreLink(store)}
                          >
                            <ProductCard store={store} />
                          </div>
                        </Wrapper>
                      ))}
                    </div>
                  </div>
                </div>
              )}
          </div>
        </div>
        {this.props.bottomLoading ? (
          <div className="position-absolute col-12 d-flex justify-content-center align-items-center">
            <CircularProgress />
          </div>
        ) : (
          ""
        )}

        <DeliveryModal />
        <style jsx>{`
          .customBorder4 {
            border-bottom: 2px solid #e8e8e8;
          }
          .fontWght600 {
            //font-weight: 600 !important;
          }
          .fntSiz14 {
            font-size: 14px;
          }
          .fntSiz12 {
            font-size: 12px;
          }
          .catMainImg {
            object-fit: cover;
            box-shadow: 1px 3px 6px 1px #00000029;
            filter: brightness(0.7);
          }
          .rareDesc {
            color: #9faab7;
            font-size: 12px;
          }
          .starImg {
            width: 7px;
            height: 7px;

            margin-right: 4px;
            opacity: 0.8;
            vertical-align: baseline;
          }
          .openTime {
            position: absolute;
            border-radius: 3px;
            bottom: 7px;
            font-size: 11px;
            background-image: linear-gradient(to right, #ce00ff, #fe5196);
            width: 84px;
            color: white;
            text-transform: upper-case;
          }
          .parentDiv {
            position: relative;
          }

          .driverIcon {
            width: 24px;
            height: 24px;
            position: absolute;
            top: 2px;
            left: 3px;
            cursor: pointer;
            background-color: white;
            border-radius: 34px;
            padding: 2px;
          }
          .restContainer {
            height: 90px;
            width: 90px;
            background: #f2a7ef;
          }
          .restContainer:hover {
            height: 65px;
            width: 65px;
            cursor: pointer;
            transform: scale(1.05);
          }
          .restName {
            font-family: ${FONT_FAMILY};
            color: white;
            font-size: 60px;
          }
          .header_class {
            color: #242a4b;
            font-size: 18px;
            //font-weight: 700 !important;
          }
          .order_info {
            color: #5e6696;
            font-size: 10px;
            //font-weight: 600;
            display: flex;
          }

          .location_info {
            left: 0;
          }
          .position_loc {
            position: relative;
            min-height: 94px;
          }
          .card_post:last-child {
            margin-bottom: 0px;
          }
          .card_post {
            margin-bottom: 3px;
          }
          .fontStytle {
            font-weight: bold !important;
            font-size: 15px;
            color: #242a4b;
          }

          .fontParagraphStyle {
            font-size: 12px;
            color: #858aa8;
          }
          .discount {
            background-image: linear-gradient(#cf93ed, #a502f4);
            border-radius: 20px;
          }
        `}</style>
      </Wrapper>
    );
  }
}

const mapStateToProp = (state) => {
  return {
    userProfileData: state.userProfileData,
  };
};
export default connect(mapStateToProp)(Stores);
