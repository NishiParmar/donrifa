import React from "react";
import _JSXStyle from "styled-jsx/style";
import Router from "next/router";
import Rating from "react-rating";

// Scss
// import "../../public/scss/common.scss";

// Content Components
import Context from "../../context/context";
import Wrapper from "../../hoc/wrapper";

// Material-UI Components
import { withStyles } from "@material-ui/core/styles";

// Imported Components
import MobileHeader from "../../components/mobile-header/header";
import ActionResponse from "../../containers/action-loaders/action-loader";
import CircularProgressButton from "../../components/loader/progress-loader";

// Redux Components
import { connect } from "react-redux";
import {
  RIGHTARROW,
  THEME_COLOR,
  BLACK_COLOR,
  DARK_GREY,
  WHITE_COLOR,
  REVIEW_CAMERA,
  NO_REVIEW_DATA,
} from "../../lib/config";
import Image from "../../components/image/image";
import VerticalTabs from "../filters/tabs/vertical-tabs-filters";

// Services
import { postuserreview } from "../../services/post-review";
import { getProductReviewData } from "../../services/products";
import { getProductDetails, getratableDeatils } from "../../services/products";
import fileUploaderReview from "../../lib/file-manager/file-managerreview";
import { getOrder, getOrderDetails, reorderApi } from "../../services/order";
import { getCookie } from "../../lib/session";
import CircularUnderLoad from "../../components/loader/circular-loader";

const userproductimg = [];
const images = [];

const styles = (theme) => ({});
const UserImg = [];

class GetOrderMobileReview extends React.Component {
  constructor(props) {
    super(props);
    this.state = {
      value: "",
      valuetitle: "",
      files: [],
      UserProductImge: [],
      newFile: [],
      ShowPhotoFormat: false,
      currentprofilepicarr: "",
      ProductReview: [],
      Productid: "",
      RatingStar: "",
      Productimg: [],
      defaultRating: 0,
      isFormValid: false,
      skip: 0,
      limit: 10,
      isloading: true
    };

    this.handleChange = this.handleChange.bind(this);
    this.handleChangeTitle = this.handleChangeTitle.bind(this);
    this.uploadFiles = this.uploadFiles.bind(this);
  }

  componentDidMount() {
    this.handleProductReview(); // Get Product Details API Call
    this.handleratableData(); // Get Ratable Attribute API Call
  }

  // Product Details API Call
  handleProductReview = () => {
    getProductDetails(
      this.props.ratingProduct.productId,
      this.props.ratingProduct.centralProductId
    )
      .then((data) => {
        this.setState({
          ReviewProduct: data.data.data && data.data.data.productData.data[0],
        });
      })
      .catch((err) => {
        this.setState({
          ReviewProduct: {},
        });
      });
  };

  // Ratable Attribute API Call
  handleratableData = () => {
    getratableDeatils(
      this.props.ratingProduct.centralProductId,
      this.props.ratingProduct.productId
    )
      .then((data) => {
        const rateableAttrs =
          data.data && data.data.data ? data.data.data.reviewData : [];

        const sellerAttrs =
          data.data && data.data.data ? data.data.data.sellerData : [];

        const { userReview } = rateableAttrs && rateableAttrs[0];
        const { image } = userReview || {};

        this.setState({
          rateableAttrs: rateableAttrs,
          sellerAttrs: sellerAttrs,
          isloading: false,
          defaultRating:
            rateableAttrs && rateableAttrs[0].userReview
              ? rateableAttrs[0].userReview.rating
              : this.state.defaultRating,
          UserProductImge: image
            ? image.map((item) => {
                return { image: item };
              })
            : [],
        });
      })
      .catch((err) => {
        this.setState({
          isloading: false,
        })        
      });
  };

  // For Textarea Module
  handleChange(event) {
    this.setState({ value: event.target.value, isFormValid: true });
  }

  // For Title Module
  handleChangeTitle(event) {
    this.setState({ valuetitle: event.target.value, isFormValid: true });
  }

  // Checking File Size
  isFileSizeValid = (size) => {
    return size <= 2000000;
  };

  // Upload a new Store Img
  handleStoreImg = (event) => {
    let fileData = event.target.files;

    if (
      fileData &&
      fileData[0] &&
      (fileData[0].type == "image/jpeg" ||
        fileData[0].type == "image/webp" ||
        fileData[0].type == "image/png" ||
        fileData[0].type == "image/jpg")
    ) {
      let reader = new FileReader();

      UserImg.push(fileData);
      this.setState({ ReviewProductImg: UserImg });

      reader.onload = (e) => {
        var output = document.getElementById("review");
        userproductimg.push({ file: e.target.files, image: e.target.result });
        this.setState({ UserProductImge: userproductimg });
      };

      reader.readAsDataURL(event.target.files[0]);
    }
  };

  // Fucntion for Rating
  handlRating = (attributeData, event) => {
    const { attributeId } = attributeData || {};

    let PostRatingayload = {
      type: "1",
      productId: this.props.ratingProduct.centralProductId,
      childProductId: this.props.ratingProduct.productId,
      attributeId: attributeId || "",
      reviewTitle: "",
      reviewDescription: "",
      rating: event,
      images: [],
      city: "",
      country: "",
    };

    if (attributeId) this.setState({ [attributeId]: event });
    else this.setState({ defaultRating: event });

    postuserreview(PostRatingayload).then((data) => {});
  };

  handleResponseActions = () => {
    this.ActionLoader.dialogClose();
  };

  handleErrResponseActions = () => {
    this.ActionLoader.dialogClose();
  };

  startloading = () => {
    this.setState({ loading: true });
  };

  stoploading = () => {
    this.setState({ loading: false });
  };

  // Used to Upload a File to AWS S3
  uploadFiles = async (file) => {
    return new Promise((resolve, reject) => {
      fileUploaderReview(file)
        .then((data) => {
          images.push(data);
          this.setState({ Productimg: images }, () => {
            return resolve(data);
          });
        })
        .catch((err) => {
          return reject(err);
        });
    });
  };

  // API Call for Review
  handlePostReview = async (attributeData, event) => {
    const { attributeId } = attributeData || {};
    const { sellerAttrs, rateableAttrs } = this.state;

    try {
      if (UserImg && UserImg) {
        for (let i = 0; i < UserImg.length; i++) {
          await this.uploadFiles(UserImg);
        }
      }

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

      let PostReviewPayload = {
        type: "2",
        productId: this.props.ratingProduct.centralProductId,
        childProductId: this.props.ratingProduct.productId,
        attributeId: "",
        reviewTitle:
          this.state.valuetitle ||
          (rateableAttrs && rateableAttrs[0] && rateableAttrs[0].userReview
            ? rateableAttrs[0].userReview.reviewTitle
            : " "),
        reviewDescription:
          this.state.value ||
          (rateableAttrs && rateableAttrs[0] && rateableAttrs[0].userReview
            ? rateableAttrs[0].userReview.reviewDescription
            : " "),
        rating: 0,
        images: this.state.Productimg,
        city: getCookie("ucity"),
        country: "",
        reviewType: "0",
        sellerReview:
          this.state.Sellervalue || (sellerAttrs && sellerAttrs.sellerReview),
      };

      postuserreview(PostReviewPayload)
        .then((data) => {
          this.setState({
            successMsg: "Feedback saved successfully!",
            actionErrMsg: null,
            loadingMsg: null,
          });

          setTimeout(() => {
            this.props.onClose();
            window.location.reload();
          }, 1000);
        })
        .catch(() => {
          this.setState({
            successMsg: null,
            actionErrMsg: "Failed to update. Please try after sometime.",
            loadingMsg: null,
          });
        });
    } catch (e) {}
  };

  // To go back in Product Page
  handleBack = () => {
    this.props.onClose();
    // this.props.handleOrder();
  };

  // To go back in Order Page
  handleBackOrder = () => {
    this.handleOrder();
    this.props.onClose();
  };

  // Function for the Order API Call
  handleOrder = () => {
    let payload = {
      skip: this.state.skip,
      limit: this.state.limit,
    };

    getOrder(payload)
      .then((data) => {
        if (data.data) {
          let newOrders = data.data.data;
          const { totalOrders, isApiCalling } = this.state;
          this.setState({
            totalOrders: [...totalOrders, ...newOrders],
            orderCount: data.data.count || 20,
            isApiCalling: false,
            noOrders:
              !totalOrders || (totalOrders && totalOrders.length < 1)
                ? true
                : false,
          });
        }
      })
      .catch((err) => {
        this.setState({ noOrders: true, isApiCalling: false });
      });
  };

  render() {
    const { classes, ratingProduct, orderreview, productRating } = this.props;
    const {
      ReviewProduct,
      UserProductImge,
      rateableAttrs,
      defaultRating,
      loading,
      sellerAttrs,
    } = this.state;

    const UserData =
      rateableAttrs && rateableAttrs[0] && rateableAttrs[0]
        ? rateableAttrs[0].userReview
        : " ";

    return (
      <Context.Consumer>
        {(context) => {
          return (
            <Wrapper>
              <div className="postreview_mobileorder">
                {/* Header Module */}

                {orderreview ? (
                  <MobileHeader
                    Headername="Rate & Review"
                    icon="fa fa-arrow-left"
                    onClose={this.handleBackOrder}
                  />
                ) : (
                  <MobileHeader
                    Headername="Rate & Review"
                    icon="fa fa-arrow-left"
                    onClose={this.handleBack}
                  />
                )}

                {this.state.isloading ? (
                  <Wrapper>
                    <div
                        className="row justify-content-center align-items-center"
                        style={{ height: "100vh" }}
                    >
                        <CircularUnderLoad
                            loaderStyle={{ color: THEME_COLOR }}
                            thickness={3}
                        />
                    </div>
                  </Wrapper>

                ) : (
                  <Wrapper>
                    {/* Post Review Module */}
                    {rateableAttrs &&
                    rateableAttrs[0] &&
                    rateableAttrs[0].isOrder == true ? (
                      <Wrapper>
                        {/* Product Name Module */}
                        <div className="col-12 py-3 mb-2 MProduct_DetailColor">
                          <div className="row">
                            <div className="col-3 text-center">
                              <Image
                                src={
                                  ratingProduct.images
                                    ? ratingProduct.images.extraLarge ||
                                      ratingProduct.images.large ||
                                      ratingProduct.images.medium ||
                                      ratingProduct.images.small
                                    : ""
                                }
                                alt={
                                  ratingProduct.images
                                    ? ratingProduct.images.altText
                                    : ""
                                }
                                style={{
                                  width: "auto",
                                  height: "80px",
                                  maxWidth: "100%",
                                  maxHeight: "100%",
                                  objectFit: "contain",
                                }}
                                priority
                              />
                            </div>
                            <div className="pl-0 col-9 MProduct_Price">
                              <p className="m-0">{ratingProduct.name}</p>
    
                              {/* Size && Color Module */}
                              <div className="cartProductAttrsorder">
                                {ratingProduct.attributes &&
                                  ratingProduct.attributes.map(
                                    (attrData, attrIndex) =>
                                      attrData.value &&
                                      (attrData.value.length > 0 ||
                                        attrData.value > 0) ? (
                                        <p className="d-flex">
                                          <p className="m-0 font-weight-bold">
                                            {attrData.attrname} :{" "}
                                          </p>
                                          <p className="mx-2"> {attrData.value}</p>{" "}
                                        </p>
                                      ) : (
                                        ""
                                      )
                                  )}
                              </div>
                              <div className="mb-2">
                                <span>
                                  {ratingProduct.productLevelAccounting
                                    ? ratingProduct.productLevelAccounting
                                        .currency
                                    : ""}{" "}
                                  {ratingProduct.productLevelAccounting
                                    ? ratingProduct.productLevelAccounting
                                        .finalPrice
                                    : ""}
                                </span>
                                {/* <span className="ml-2">
                                  {ratingProduct.productLevelAccounting
                                    ? ratingProduct.productLevelAccounting
                                        .currency
                                    : ""}{" "}
                                  {ratingProduct.productLevelAccounting
                                    ? ratingProduct.productLevelAccounting
                                        .offerDisscount
                                    : ""}
                                </span>
                                <span className="ml-2">
                                  {ratingProduct.productLevelAccounting
                                    ? ratingProduct.productLevelAccounting
                                        .currency
                                    : ""}{" "}
                                  {ratingProduct.productLevelAccounting
                                    ? ratingProduct.productLevelAccounting.discount
                                    : ""}
                                </span> */}
                              </div>
                            </div>
                          </div>
                        </div>
    
                        <div className="col-12 Mobilerate_product">
                          {/* Rating and Review Input Sections */}
                          {/* Rating Module */}
                          <div className="py-3 px-1 user_review">
                            <p className="m-0 review_heading">Rate Product</p>
                            <div className="reviewbox">
                              <h6 className="mb-3">Overall</h6>
                              <Rating
                                emptySymbol="fa fa-star-o fa-2x"
                                fullSymbol="fa fa-star fa-2x"
                                fractions={1}
                                initialRating={this.state.defaultRating}
                                emptySymbol={[1, 2, 3, 4, 5].map((n) => (
                                  <span className="icon-text">{n}</span>
                                ))}
                                fullSymbol={["1", "2", "3", "4", "5"].map((n) => (
                                  <span
                                    style={{
                                      display: "block",
                                      width: "100%",
                                      height: "30px",
                                      background: "green",
                                      paddingTop: "5px",
                                    }}
                                    className="icon-text"
                                  >
                                    {n}
                                  </span>
                                ))}
                                onChange={this.handlRating.bind(this, {})}
                              />
                            </div>
    
                            {rateableAttrs
                              ? rateableAttrs.map(
                                  (product) =>
                                    product.attribute &&
                                    product.attribute.map((attrb, attrbIndex) => (
                                      <div
                                        className="reviewbox"
                                        key={"attrb-index-" + attrbIndex}
                                      >
                                        <h6 className="mb-3">
                                          {attrb.attributeName}
                                        </h6>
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
                                          fullSymbol={["1", "2", "3", "4", "5"].map(
                                            (n) => (
                                              <span
                                                style={{
                                                  display: "block",
                                                  width: "100%",
                                                  height: "30px",
                                                  background: "green",
                                                  paddingTop: "5px",
                                                }}
                                                className="icon-text"
                                              >
                                                {n}
                                              </span>
                                            )
                                          )}
                                          onChange={this.handlRating.bind(
                                            this,
                                            attrb
                                          )}
                                        />
                                      </div>
                                    ))
                                )
                              : ""}
    
                            {productRating ? (
                              ""
                            ) : sellerAttrs &&
                              sellerAttrs.attribute &&
                              sellerAttrs.attribute.length > 0 ? (
                              <p className="m-0 review_heading">Rate Seller</p>
                            ) : (
                              ""
                            )}
    
                            {productRating
                              ? ""
                              : sellerAttrs &&
                                sellerAttrs.attribute &&
                                sellerAttrs.attribute.length > 0
                              ? sellerAttrs.attribute.map((data, index) => (
                                  <div
                                    className="reviewbox"
                                    key={"attrb-index-" + index}
                                  >
                                    <h6 className="mb-3">{data.attributeName}</h6>
                                    <Rating
                                      emptySymbol="fa fa-star-o fa-2x"
                                      fullSymbol="fa fa-star fa-2x"
                                      fractions={1}
                                      initialRating={
                                        this.state[data.attributeId] ||
                                        data.attributeRating
                                      }
                                      emptySymbol={[1, 2, 3, 4, 5].map((n) => (
                                        <span className="icon-text">{n}</span>
                                      ))}
                                      fullSymbol={["1", "2", "3", "4", "5"].map(
                                        (n) => (
                                          <span
                                            style={{
                                              display: "block",
                                              width: "100%",
                                              height: "30px",
                                              background: "green",
                                              paddingTop: "5px",
                                            }}
                                            className="icon-text"
                                          >
                                            {n}
                                          </span>
                                        )
                                      )}
                                      onChange={this.handlRating.bind(this, data)}
                                    />
                                  </div>
                                ))
                              : ""}
                          </div>
    
                          {/* Review Product Module */}
                          <div className="pb-3 px-1 user_review">
                            <p className="m-0 review_heading">Review Service</p>
    
                            <div className="py-3">
                              <form encType="multipart/form-data">
                                <div className="row align-items-center">
                                  <div className="col-auto">
                                    <label htmlFor="File">
                                      <img
                                        src={REVIEW_CAMERA}
                                        className="mr-3"
                                        style={{ cursor: "pointer" }}
                                        alt=""
                                      />
                                      {UserProductImge && UserProductImge.length > 0
                                        ? UserProductImge.map((data) => (
                                            <img
                                              src={data.image}
                                              width="65px"
                                              height="65px"
                                              className="ml-3"
                                              alt=""
                                            />
                                          ))
                                        : ""}
                                      <input
                                        type="file"
                                        id="File"
                                        className="d-none"
                                        style={{ display: "none" }}
                                        onChange={this.handleStoreImg}
                                      />
                                    </label>
                                  </div>
    
                                  <div className="pl-0 col d-inline-block">
                                    {/* To Show Uploaded User Images */}
                                    {this.state.ProductReview
                                      ? this.state.ProductReview.map(
                                          (data, index) => (
                                            <div
                                              ke={index}
                                              className="mb-2 mx-2 d-inline-block"
                                            >
                                              <img
                                                src={data}
                                                width="45px"
                                                height="45px"
                                                alt=""
                                              />
                                            </div>
                                          )
                                        )
                                      : " "}
                                  </div>
                                </div>
                              </form>
                            </div>
    
                            <input
                              className="mb-4 mobile_review"
                              type="text"
                              value={
                                this.state.valuetitle ||
                                (UserData && UserData.reviewTitle)
                              }
                              placeholder="Title"
                              onChange={this.handleChangeTitle}
                            />
    
                            <textarea
                              placeholder="Description"
                              className="mobile_review"
                              value={
                                this.state.value ||
                                (UserData && UserData.reviewDescription)
                              }
                              onChange={this.handleChange}
                            />
                          </div>
    
                          {/* Btn Module */}
                          <div className="py-1 px-1 mobile_submitbtn">
                            <CircularProgressButton
                              buttonText={"Submit"}
                              onClick={this.handlePostReview}
                              loading={loading}
                              disabled={!this.state.isFormValid}
                            />
                          </div>
                        </div>
                      </Wrapper>
                    ) : (
                      <div className="p-0 col-12 col-md-9 text-center norate_product">
                        <div className="col-12 no_purchasedata">
                          <img
                            src={NO_REVIEW_DATA}
                            className="mb-3"
                            width="175px"
                            alt=""
                          />
                          <h2 className="no_purchase">
                            Haven't purchased this product?
                          </h2>
                          <h6 className="mb-3 not_allowed">
                            Sorry! you are not allowed to review this product since
                            haven't bought it Our Site
                          </h6>
                          <a href="/" className="shop_more">
                            Shop Now
                          </a>
                        </div>
                      </div>
                    )}
                  </Wrapper>
                )}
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
                .postreview_mobileorder {
                  width: 100vw;
                  height: 100vh;
                  background: #f8f8f8;
                }

                .review_heading {
                  // font-weight: 500;
                  font-size: 16px;
                }

                .no_purchasedata {
                  display: flex;
                  flex-direction: column;
                  height: 90vh;
                  justify-content: center;
                  align-items: center;
                  background: ${WHITE_COLOR};
                }

                .no_purchase {
                  font-size: 15px;
                }

                .not_allowed {
                  font-size: 10px;
                  color: #707070;
                }

                .shop_more {
                  border: 1px solid ${BLACK_COLOR};
                  padding: 5px 15px;
                  color: ${BLACK_COLOR};
                }

                .Mobilerate_product {
                  background: ${WHITE_COLOR};
                }

                .mobile_review {
                  width: 100%;
                  border: 1px solid #e1e1e1 !important;
                  padding: 7px !important;
                }

                .mobile_review:focus {
                  outline: none;
                }

                .MProduct_DetailColor {
                  background: ${WHITE_COLOR};
                }

                .Product_title {
                  font-size: 20px;
                  //font-weight: 600;
                }

                .cartProductAttrsorder > p {
                  margin: 0;
                }

                .cartProductAttrsorder > p > p {
                  margin: 0;
                  font-size: 12px !important;
                  text-transform: capitalize;
                }

                .MProduct_Price p {
                  font-size: 16px;
                  // font-weight: 500;
                }

                .MProduct_Price span:nth-child(1) {
                  font-size: 16px;
                  // font-weight: 500;
                }

                .reviewbox {
                  background: #faf8f8;
                  padding: 15px 10px;
                  margin: 15px 0;
                }

                .MProduct_Price span:nth-child(2) {
                  color: ${DARK_GREY};
                  text-decoration: line-through;
                  font-size: 14px;
                }

                .MProduct_Price span:nth-child(3) {
                  color: #527d47;
                  font-size: 14px;
                }

                .MProduct_highdata {
                  padding-left: 20px;
                }

                :global(.mobile_submitbtn > div > div button) {
                  width: 100%;
                }

                .MProduct_highdata li {
                  font-size: 14px;
                  font-weight: 400;
                  margin-bottom: 5px;
                }
              `}</style>
            </Wrapper>
          );
        }}
      </Context.Consumer>
    );
  }
}

const mapStateToProps = (state) => {
  return {
    selectedLang: state.selectedLang,
    locale: state.locale,
    cartProducts: state.cartProducts,
  };
};

export default connect(mapStateToProps)(
  withStyles(styles)(GetOrderMobileReview)
);
