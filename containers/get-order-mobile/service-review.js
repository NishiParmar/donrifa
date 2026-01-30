// Main React Components
import React from "react";
import _JSXStyle from "styled-jsx/style";
import Router from "next/router";
import Rating from "react-rating";

// Content Components
import Context from "../../context/context";
import Wrapper from "../../hoc/wrapper";

// Imported Components
import MobileHeader from "../../components/mobile-header/header";
import ActionResponse from "../../containers/action-loaders/action-loader";
import CircularProgressButton from "../../components/loader/progress-loader";

// Img && Color
import { PROFILE_IMG } from "../../lib/config";

// Services Components
import { postuserreview } from "../../services/post-review";

class ReviewMobileService extends React.Component {
  constructor(props) {
    super(props);
    this.state = {
      isFormValid: true,
      loading: false,
    };
  }

  // Services Rating API Call
  handlRating = (attributeData, data, event) => {
    const { OrderId, driverId } = this.props;
    const { attributeId } = attributeData || {};

    let PostRatingayload = {
      type: "1",
      productId: this.state.cpid,
      attributeId: attributeId || "",
      reviewTitle: "",
      reviewDescription: "",
      rating: event,
      images: [],
      city: "",
      country: "",
      reviewType: "0",
      driverId: driverId,
      orderId: OrderId,
    };

    if (attributeId) this.setState({ [attributeId]: event });
    else this.setState({ defaultRating: event });

    postuserreview(PostRatingayload).then((data) => {});
  };

  // For a Store Textarea
  handleSellerChange = (event) => {
    this.setState({
      Sellervalue:
        event.target.value && event.target.value.length > 0
          ? event.target.value
          : "",
      isFormValid: false,
    });
  };

  // For a Driver Textarea
  handleDriverChange = (event) => {
    this.setState({
      Drivervalue:
        event.target.value && event.target.value.length > 0
          ? event.target.value
          : "",
      isFormValid: false,
    });
  };

  // Oper Loader
  handleResponseActions = () => {
    this.ActionLoader.dialogClose();
  };

  // Close Loader
  handleErrResponseActions = () => {
    this.ActionLoader.dialogClose();
  };

  // API Call for Review
  handlePostReview = async (attributeData, event) => {
    const { OrderId, driverId } = this.props;

    this.setState({ loading: true });

    let PostReviewPayload = {
      type: "2",
      productId: "",
      attributeId: "",
      driverReview: this.state.Drivervalue,
      sellerReview: this.state.Sellervalue,
      rating: "",
      images: [],
      city: "",
      country: "",
      driverId: driverId,
      orderId: OrderId,
    };

    this.setState(
      {
        successMsg: null,
        actionErrMsg: null,
        loadingMsg: "Saving your valueable feedback...",
      },
      () => {
        this.ActionLoader.openDialog();
      }
    );

    postuserreview(PostReviewPayload)
      .then((data) => {
        this.setState({
          successMsg: "Feedback saved successfully!",
          actionErrMsg: null,
          loadingMsg: null,
        });

        setTimeout(() => {
          this.props.onClose();
        }, 1000);
      })
      .catch(() => {
        this.setState({
          successMsg: null,
          actionErrMsg: "Failed to update. Please try after sometime.",
          loadingMsg: null,
        });
      });
  };

  render() {
    const { sellerData, driverData, Sellervalue, Drivervalue, driverinfo } =
      this.props;

    return (
      <Context.Consumer>
        {(context) => {
          return (
            <Wrapper>
              <div className="service_drawer">
                {/* Header Module */}
                <MobileHeader
                  Headername="Rate Service"
                  icon="fa fa-arrow-left"
                  onClose={this.props.onClose}
                />

                {/* Driver Module */}
                {driverData && driverData.length > 0 ? (
                  <div className="col-12 driver_header">
                    <div className="row mx-0 align-items-center justify-content-center border-bottom py-2 mb-4">
                      <div className="col-auto pl-0">
                        <img
                          src={
                            driverinfo.profilePic
                              ? driverinfo.profilePic
                              : PROFILE_IMG
                          }
                          style={{ borderRadius: "50%" }}
                          width="50"
                          height="50"
                          alt=""
                        />
                      </div>
                      <div className="col pl-0">
                        <p className="mb-0 driver_detail">
                          Rate your delivery experience with
                        </p>
                        <p className="mb-0 driver_detail">
                          {driverinfo.driverName}
                        </p>
                      </div>
                    </div>
                  </div>
                ) : (
                  ""
                )}

                {/* Dynemic Driver Rating API Call */}
                {driverData && driverData.length > 0
                  ? driverData.map((attrb, attrbIndex) => (
                      <div
                        className="col-12 reviewbox pb-4"
                        key={"attrb-index-" + attrbIndex}
                      >
                        <h6 className="mb-2">{attrb.attributeName}</h6>
                        <Rating
                          emptySymbol="fa fa-star-o fa-2x"
                          fullSymbol="fa fa-star fa-2x"
                          fractions={1}
                          initialRating={
                            this.state[attrb.attributeId] ||
                            attrb.attributeRating
                          }
                          emptySymbol={[1, 2, 3, 4, 5].map((n) => (
                            <span className="icon-text">{n}</span>
                          ))}
                          fullSymbol={["1", "2", "3", "4", "5"].map((n) => (
                            <span
                              style={{
                                display: "block",
                                width: "100%",
                                height: "100%",
                                background: "green",
                              }}
                              className="icon-text"
                            >
                              {n}
                            </span>
                          ))}
                          onChange={(e) =>
                            this.handlRating(attrb, driverData, e)
                          }
                        />
                      </div>
                    ))
                  : ""}

                {sellerData &&
                sellerData.attribute &&
                sellerData.attribute.length > 0 ? (
                  <div className="col-12 driver_header border-bottom">
                    <p className="mb-1">Rate {sellerData.storeName}</p>
                  </div>
                ) : (
                  ""
                )}

                {/* Dynemic Seller Rating API Call */}
                {sellerData &&
                sellerData.attribute &&
                sellerData.attribute.length > 0
                  ? sellerData.attribute.map((attrb, attrbIndex) => (
                      <div
                        className="col-12 reviewbox pb-4"
                        key={"attrb-index-" + attrbIndex}
                      >
                        <h6 className="mb-2">{attrb.attributeName}</h6>
                        <Rating
                          emptySymbol="fa fa-star-o fa-2x"
                          fullSymbol="fa fa-star fa-2x"
                          fractions={1}
                          initialRating={
                            this.state[attrb.attributeId] ||
                            attrb.attributeRating
                          }
                          emptySymbol={[1, 2, 3, 4, 5].map((n) => (
                            <span className="icon-text">{n}</span>
                          ))}
                          fullSymbol={["1", "2", "3", "4", "5"].map((n) => (
                            <span
                              style={{
                                display: "block",
                                width: "100%",
                                height: "100%",
                                background: "green",
                              }}
                              className="icon-text"
                            >
                              {n}
                            </span>
                          ))}
                          onChange={(e) =>
                            this.handlRating(attrb, driverData, e)
                          }
                        />
                      </div>
                    ))
                  : ""}

                {/* Driver Module */}
                {driverData && driverData.length > 0 ? (
                  <div className="col-12">
                    <div className="driver_header border-bottom">
                      <p className="mb-1">Review Driver</p>
                    </div>
                    <div>
                      <textarea
                        placeholder="Enter Description"
                        onChange={this.handleDriverChange}
                        className="service_input"
                        value={this.state.Drivervalue || Drivervalue}
                      />
                    </div>
                  </div>
                ) : (
                  ""
                )}

                {/* Store Module */}
                <div className="col-12">
                  <div className="driver_header border-bottom pt-3">
                    <p className="mb-1">Review Store</p>
                  </div>
                  <div>
                    <textarea
                      placeholder="Enter Description"
                      onChange={this.handleSellerChange}
                      className="service_input"
                      value={this.state.Sellervalue || Sellervalue}
                    />
                  </div>
                </div>

                {/* btn Module */}
                <div className="py-1 px-3 submit_services">
                  <CircularProgressButton
                    buttonText={"Submit"}
                    onClick={this.handlePostReview}
                    loading={this.state.loading}
                    disabled={this.state.isFormValid}
                  />
                </div>
              </div>

              {/* Acion Loader Module */}
              <ActionResponse
                onRef={(ref) => (this.ActionLoader = ref)}
                handleResponseActions={this.handleResponseActions}
                handleErrResponseActions={this.handleErrResponseActions}
                loadingMsg={this.state.loadingMsg}
                actionErrMsg={this.state.actionErrMsg}
                successMsg={this.state.successMsg}
                top={65}
                circleColor="#1ed25f"
              />

              <style jsx>{`
                .service_drawer {
                  width: 100vw;
                  height: 100vh;
                  background: #f8f8f8;
                }

                .driver_header {
                  margin-bottom: 20px;
                }

                .driver_header p {
                  // font-weight: 500;
                  font-size: 16px;
                }

                .driver_detail {
                  font-weight: normal !important;
                  font-size: 14px !important;
                }

                :global(.submit_services > div > div button) {
                  width: 100%;
                }

                .service_input {
                  width: 100%;
                  height: 60px;
                  padding: 5px;
                }
              `}</style>
            </Wrapper>
          );
        }}
      </Context.Consumer>
    );
  }
}

export default ReviewMobileService;
