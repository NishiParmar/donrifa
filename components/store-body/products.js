import React from "react";
import _JSXStyle from "styled-jsx/style";
import Wrapper from "../../hoc/wrapper";
import {
  Offer_img1,
  Rating_icon,
  FONT_FAMILY,
  WHITE_COLOR,
  Shoppd_Icon_Home,
  CHEF_HAT,
  Purple_Theme,
  FLOW_TYPE,
} from "../../lib/config";
import Router from "next/router";
import { getCookie, setCookie } from "../../lib/session";
import Modal from "../../components/model/center-modal";
import Button from "../../components/button/button";
import { connect } from "react-redux";
import CircularProgress from "@material-ui/core/CircularProgress";
import {
  isCannbisFlow,
  isLiquorFlow,
  isSuperMarket,
} from "../../lib/flow-manager/flow-detection";
import GrocerStoreCardUI from "./grocer-store-card-ui";

class Products extends React.Component {
  state = {
    isLiqour: false,
  };

  goAhead = () => this.toggleModal();

  goBackToServicePage = () => Router.push("/");

  toggleModal = () =>
    this.setState({ isLiqour: !this.state.isLiqour }, () => {
      setCookie("allow", "allow");
    });

  handleStoreLink = (store) => {
    let storeName = store && store.storeName.replace(/[, /]+/g, "").trim();
    setCookie("storeid", store._id);
    setCookie("storeName", storeName);
    let uri = `${store.businessLocationAddress.address}`;
    let url = uri.replace(/[, /]+/g, "-").trim();
    setCookie("storeAddress", url);
    Router.push(`/stores/${getCookie("service")}/${storeName}/${url}`);
  };

  componentDidMount() {
    if (isLiquorFlow() || isCannbisFlow()) {
      this.setState({ isLiqour: true });
    }
    if (getCookie("allow") == "allow") {
      this.setState({ isLiqour: false });
    }
  }

  render() {
    const { storeData, userProfileData, pageLoad } = this.props;

    const isGrocery = getCookie(FLOW_TYPE) == 3 || isSuperMarket()
    return (
      <Wrapper>
        {this.props.topLoading ? (
          <div className="position-absolute col-12 d-flex justify-content-center align-items-center">
            <CircularProgress />
          </div>
        ) : (
          ""
        )}

        {/* Favourites */}
        {storeData.penCount ? (
          <Wrapper>
            <div className="row pb-md-0 pb-4">
              <div className="container">
                {storeData &&
                  storeData.favourite &&
                  storeData.favourite.length > 0 && (
                    <Wrapper>
                      <h4 className="mb-4 font-weight-bold heading">
                        Favourites for{" "}
                        {userProfileData && userProfileData.firstName}
                      </h4>
                      <div className="row">
                        {storeData.favourite.map((store) => {
                          return (
                            isGrocery ? (
                              <GrocerStoreCardUI 
                                handleStoreLink={this.handleStoreLink}
                                store={store}
                              />
                            ) : (
                              <div
                                className="col-sm-6 col-lg-4 mb-2 py-2 hoverEffect"
                                onClick={() => this.handleStoreLink(store)}
                              >
                                <div className="row">
                                  <div className="col-12 col-md-auto pr-0 mb-4 mb-md-0">
                                    {store.logoImages.logoImageweb ? (
                                      <>
                                        {" "}
                                        <figure className="position-relative">
                                          <img
                                            src={store.logoImages.logoImageweb}
                                            className="categoryImg"
                                            alt="Heritage Fresh"
                                          />
                                        </figure>
                                      </>
                                    ) : (
                                      <>
                                        <div className="restContainer d-flex justify-content-center align-items-center">
                                          <p className="m-0 restName">
                                            {store.storeName[0]}
                                          </p>
                                        </div>
                                      </>
                                    )}
                                  </div>
                                  <div className="col d-flex flex-column ">
                                    <p className="subTitle mb-0">
                                      {store.storeName}
                                    </p>
                                    {store.cuisines && (
                                      <span className="rareDesc d-block mb-2">
                                        {store.cuisines}
                                      </span>
                                    )}
                                    <span className="rareDesc d-block mb-2 ">
                                      {store.addressArea},{store.city}
                                    </span>
                                    {store.percentageText ? (
                                      <span className="rareDesc d-block mb-2 offer">
                                        <img
                                          className="offerImg"
                                          src={Offer_img1}
                                          alt=""
                                        />
                                        {store.percentageText}
                                      </span>
                                    ) : (
                                      <span className="rareDesc d-block mb-2 ">
                                        <img />
                                      </span>
                                    )}
                                    <span className="rareDesc spanBorder  ">
                                      <img
                                        className="starImg"
                                        src={Rating_icon}
                                        alt=""
                                      />
                                      <span className="pr-2">
                                        {" "}
                                        {store.avgRating}
                                      </span>{" "}
                                      <span className="pr-2">
                                        {" "}
                                        {(" ", store.distanceKm)}km{" "}
                                      </span>
                                      <span className="pr-2">
                                        {" "}
                                        Minimum Order {store.currencySymbol}{" "}
                                        {store.minimumOrder}
                                      </span>
                                    </span>
                                  </div>
                                </div>
                              </div>
                            )
                          );
                        })}
                      </div>
                    </Wrapper>
                  )}
              </div>
            </div>
            {/* Recommended */}
            <div className="row pb-md-0 pb-4">
              <div className="container">
                {storeData &&
                  storeData.otherStores &&
                  storeData.otherStores.length > 0 && (
                    <Wrapper>
                      <h4 className="mb-4 font-weight-bold heading">
                        Recommended Stores
                      </h4>
                      <div className="row">
                        {storeData.otherStores.map((store) => {
                          return (
                            isGrocery ? (
                              <GrocerStoreCardUI 
                                handleStoreLink={this.handleStoreLink}
                                store={store}
                              />
                            ) : (
                            <div
                              className="col-sm-6 col-lg-4 mb-4 py-2 hoverEffect"
                              onClick={() => this.handleStoreLink(store)}
                            >
                              <div className="row">
                                <div className="col-12 col-md-auto pr-0 mb-4 mb-md-0">
                                  {store.logoImages.logoImageweb ? (
                                    <>
                                      {" "}
                                      <figure className="position-relative">
                                        <img
                                          src={store.logoImages.logoImageweb}
                                          className="categoryImg"
                                          alt="Heritage Fresh"
                                        />
                                      </figure>
                                    </>
                                  ) : (
                                    <>
                                      <div className="restContainer d-flex justify-content-center align-items-center">
                                        <p className="m-0 restName">
                                          {store.storeName[0]}
                                        </p>
                                      </div>
                                    </>
                                  )}
                                </div>
                                <div className="col d-flex flex-column ">
                                  <p className="subTitle mb-0">
                                    {store.storeName}
                                  </p>
                                  {store.cuisines && (
                                    <span className="rareDesc d-block mb-2">
                                      {store.cuisines}
                                    </span>
                                  )}
                                  <span className="rareDesc d-block mb-2 ">
                                    {store.addressArea},{store.city}
                                  </span>
                                  {store.percentageText ? (
                                    <span className="rareDesc d-block mb-2 offer">
                                      <img
                                        className="offerImg"
                                        src={Offer_img1}
                                        alt=""
                                      />
                                      {store.percentageText}
                                    </span>
                                  ) : (
                                    <span className="rareDesc d-block mb-2 ">
                                      <img />
                                    </span>
                                  )}
                                  <span className="rareDesc spanBorder  ">
                                    <img
                                      className="starImg"
                                      src={Rating_icon}
                                      alt=""
                                    />
                                    <span className="pr-2">
                                      {" "}
                                      {store.avgRating}
                                    </span>{" "}
                                    <span className="pr-2">
                                      {" "}
                                      {(" ", store.distanceKm)}km{" "}
                                    </span>
                                    <span className="pr-2">
                                      {" "}
                                      Minimum Order {store.currencySymbol}{" "}
                                      {store.minimumOrder}
                                    </span>
                                  </span>
                                </div>
                              </div>
                            </div>
                          ));
                        })}
                      </div>
                    </Wrapper>
                  )}
              </div>
            </div>
            {/* close stores */}
            <div className="row pb-md-0 pb-4">
              <div className="container">
                {storeData &&
                  storeData.closeStores &&
                  storeData.closeStores.length > 0 && (
                    <Wrapper>
                      <h4 className="mb-4 font-weight-bold heading">
                        Closed Stores
                      </h4>
                      <div className="row">
                        {storeData.closeStores.map((store) => {
                          return (
                            isGrocery ? (
                              <GrocerStoreCardUI 
                                handleStoreLink={this.handleStoreLink}
                                store={store}
                              />
                            ) : (
                            <div
                              className="col-sm-6 col-lg-4 mb-4 py-2 hoverEffect"
                              onClick={() => this.handleStoreLink(store)}
                            >
                              <div className="row">
                                <div className="col-12 col-md-auto pr-0 mb-4 mb-md-0">
                                  {store.logoImages.logoImageweb ? (
                                    <>
                                      {" "}
                                      <figure className="position-relative">
                                        <img
                                          src={store.logoImages.logoImageweb}
                                          className="categoryImg"
                                          alt="Heritage Fresh"
                                        />
                                        {store.storeTag && (
                                          <Wrapper>
                                            <div className=" px-1 openTime text-center d-flex justify-content-center align-items-center">
                                              {store.storeTag}
                                            </div>
                                          </Wrapper>
                                        )}
                                      </figure>
                                    </>
                                  ) : (
                                    <>
                                      <div className="restContainer d-flex justify-content-center align-items-center">
                                        <p className="m-0 restName">
                                          {store.storeName[0]}
                                        </p>
                                      </div>
                                    </>
                                  )}
                                </div>
                                <div className="col d-flex flex-column ">
                                  <p className="subTitle mb-0">
                                    {store.storeName}
                                  </p>
                                  {store.cuisines && (
                                    <span className="rareDesc d-block mb-2">
                                      {store.cuisines}
                                    </span>
                                  )}
                                  <span className="rareDesc d-block mb-2 ">
                                    {store.addressArea},{store.city}
                                  </span>
                                  {store.percentageText ? (
                                    <span className="rareDesc d-block mb-2 offer">
                                      <img
                                        className="offerImg"
                                        src={Offer_img1}
                                        alt=""
                                      />
                                      {store.percentageText}
                                    </span>
                                  ) : (
                                    <span className="rareDesc d-block mb-2 ">
                                      <img />
                                    </span>
                                  )}
                                  <span className="rareDesc spanBorder  ">
                                    <img
                                      className="starImg"
                                      src={Rating_icon}
                                      alt=""
                                    />
                                    <span className="pr-2">
                                      {" "}
                                      {store.avgRating}
                                    </span>{" "}
                                    <span className="pr-2">
                                      {" "}
                                      {(" ", store.distanceKm)}km{" "}
                                    </span>
                                    <span className="pr-2">
                                      {" "}
                                      Minimum Order {store.currencySymbol}{" "}
                                      {store.minimumOrder}
                                    </span>
                                  </span>
                                </div>
                              </div>
                            </div>
                          ));
                        })}
                      </div>
                    </Wrapper>
                  )}
              </div>
            </div>
          </Wrapper>
        ) : pageLoad ? (
          ""
        ) : (
          <div className="row ">
            <div className="col-12 d-flex flex-column align-items-center justify-content-center">
              <img src={CHEF_HAT} width="20%" alt=""/>
              <h4
                className="text-center mt-2"
                style={{ color: `${Purple_Theme}` }}
              >
                No Stores Found
              </h4>
            </div>
          </div>
        )}

        <Modal
          width={this.state.isMobileFromClient ? "90%" : "30%"}
          toggle={this.toggleModal}
          isOpen={this.state.isLiqour}
          disableEscapeKeyDown={true}
          disableBackdropClick={true}
        >
          <div className="p-4">
            <div className="row">
              <div className="col-12 text-center pt-3">
                <img src={Shoppd_Icon_Home} alt="Pedija" />
              </div>
              <div className="col-12 text-center warningPopup-text1 pt-4">
                Are you atleast 21 years old ?
              </div>
              {isCannbisFlow() ? (
                ""
              ) : (
                <div className="col-12 text-center warningPopup-text2 pt-3">
                  Liquior products are tailored to your taste and experience,
                  delivered descreetly to your door.
                </div>
              )}
              <div className="col-12 pt-5">
                <div className="row">
                  <div className="col-12 selected-button">
                    <Button onClick={this.goAhead}>YES, I AM</Button>
                  </div>
                  <div className="col-12 not-selected-button pt-3">
                    <Button onClick={this.goBackToServicePage}>
                      I AM NOT 21 YET
                    </Button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </Modal>
        <style jsx>
          {`
            .del-pik-opt {
              text-transform: capitalize;
              position: absolute;
              z-index: 1;
              color: #fff;
              top: 4px;
              background: rgb(15 102 40 / 0.8);
              padding: 2px 8px;
              font-size: 11px;
              border-radius: 4px;
            }
            .container {
              max-width: 1250px;
              position: relative;
            }
            h4 {
              font-family: ${FONT_FAMILY};
              margin-bottom: 15px;
              font-size: 20px;
              color: #242a4b;
            }
            h6 {
              color: #000000;
              font-size: 13px;
              font-family: ${FONT_FAMILY};
              margin-bottom: 15px;
            }

            .categoryImg {
              height: 100px;
              width: 100px;
              position: relative;
            }
            .subTitle {
              color: #242a4b;
              font-size: 15px;
              text-transform: capitalize;
              //font-weight: 600;
              font-family: ${FONT_FAMILY};
            }
            .rareDesc {
              color: #5e6696;
              font-size: 13px;
            }
            .starImg {
              width: 7px;
              height: 7px;
              vertical-align: middle;
              margin-right: 2px;
              opacity: 0.8;
            }
            .offerImg {
              width: 12px;
              height: 12px;
              vertical-align: middle;
              margin-right: 4px;
              opacity: 0.8;
              margin-bottom: 3px;
            }

            .heading {
              font-size: 20px;
            }
            .restContainer {
              height: 90px;
              width: 90px;
              background: #f2a7ef;
            }
            .restContainer:hover {
              height: 90px;
              width: 90px;
              cursor: pointer;
              transform: scale(1.05);
            }
            .restName {
              font-family: ${FONT_FAMILY};
              color: white;
              font-size: 60px;
            }
            .spanBorder {
              border-top: 1px solid #e6edef;
              padding-top: 4px;
            }
            .driverIcon {
              width: 25px;
              height: 25px;
              position: absolute;
              top: -3px;
              left: 0px;
              cursor: pinter;
            }
            .offer {
              color: #ffffff !important;
              background-image: linear-gradient(92deg, #cf93ed, #a502f4);
              border-radius: 20px;
              width: fit-content;
              padding: 2px 7px;
            }
            .hoverEffect:hover {
              cursor: pointer;
              border-color: #d3d5df;
              box-shadow: 0 4px 7px 0 rgba(218, 220, 230, 0.6);
            }
            .openTime {
              position: absolute;
              border-radius: 3px;
              bottom: 2px;
              font-size: 10px;
              background-image: linear-gradient(to right, #ce00ff, #fe5196);
              margin: 2px;
              width: 95px;
              height: 30px;
              color: white;
            }

            :global(.warningPopup-text1) {
              font-family: ${FONT_FAMILY};
              color: #3a3a3a;
              font-size: 20px;
              //font-weight: 600;
            }
            :global(.warningPopup-text2) {
              font-family: ${FONT_FAMILY};
              font-size: 16px;
              color: #63656e !important;
              border: none !important;
              background: ${WHITE_COLOR};
            }
            :global(.selected-button button) {
              width: 100%;
              background: #9817d6 !important;
              font-family: ${FONT_FAMILY};
              font-size: 18px;
              border-radius: 4px;
              padding: 7px 0;
              //font-weight: 700;
              border: none !important;
              color: ${WHITE_COLOR} !important;
            }
            :global(.not-selected-button button) {
              width: 100%;
              background: ${WHITE_COLOR};
              font-family: ${FONT_FAMILY};
              font-size: 14px;
              padding: 7px 0;
              border: none !important;
              color: #515c6f !important;
            }

            @media only screen and (min-width: 768px) and (max-width: 1024px) {
              .openTime {
                width: 70px;
              }
            }

            @media (min-width: 992px) and (max-width: 1199.98px) {
              .container {
                max-width: 100%;
              }
            }
            @media (min-width: 576px) and (max-width: 991.98px) {
              .container {
                max-width: 860px;
              }
            }
          `}
        </style>
      </Wrapper>
    );
  }
}

const mapStateToProp = (state) => {
  return {
    userProfileData: state.userProfileData,
  };
};
export default connect(mapStateToProp)(Products);
