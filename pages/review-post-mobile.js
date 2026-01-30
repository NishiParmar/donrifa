import React from "react";
import _JSXStyle from "styled-jsx/style";
import Router from "next/router";
import Rating from "react-rating";

// Scss
// import "../static/scss/common.scss";

// Content Components
import Context from "../context/context";
import Wrapper from "../hoc/wrapper";

// Imported Components
import MobileHeader from "../components/mobile-header/header";
import ActionResponse from "../containers/action-loaders/action-loader";
import CircularProgressButton from "../components/loader/progress-loader";

// Assets && Color
import {
  DARK_GREY,
  WHITE_COLOR,
  REVIEW_CAMERA,
  NO_REVIEW_DATA,
  THEME_COLOR,
  BLACK_COLOR,
} from "../lib/config";
import Image from "../components/image/image";

// Services
import { postuserreview } from "../services/post-review";
import { getProductReviewData } from "../services/products";
import { getProductDetails, getratableDeatils } from "../services/products";
import fileUploader from "../lib/file-manager/file-manager";

const userproductimg = [];
const images = [];

class PostReviewMobile extends React.Component {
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
      loading: false,
    };

    this.handleChange = this.handleChange.bind(this);
    this.handleChangeTitle = this.handleChangeTitle.bind(this);
    this.uploadFiles = this.uploadFiles.bind(this);
  }

  componentDidMount() {
    this.handleProductReview();
  }

  // Review && Rating API Call
  handleProductReview = () => {
    this.setState(
      { productid: Router.query.pid, cpid: Router.query.cpid },
      () => {
        getProductDetails(this.state.productid, this.state.cpid)
          .then((data) => {
            this.setState(
              {
                ReviewProduct:
                  data.data.data && data.data.data.productData.data[0],
              },
              () => {
              }
            );
          })
          .catch((err) => {
          });

        this.handleratableData();
      }
    );
  };

  // Ratable Attribute API Call
  handleratableData = () => {
    getratableDeatils(this.state.cpid)
      .then((data) => {
        const rateableAttrs =
          data.data && data.data.data ? data.data.data.reviewData : [];
        this.setState({
          rateableAttrs: rateableAttrs,
          defaultRating:
            rateableAttrs && rateableAttrs[0].userReview
              ? rateableAttrs[0].userReview.rating
              : this.state.defaultRating,
        });
      })
      .catch((err) => {
      });
  };

  // For a Textarea
  handleChange(event) {
    this.setState({ value: event.target.value, isFormValid: true }, () => {
    });
  }

  // Start Loader
  startLoader = () => {
    this.setState({ loading: true });
  };

  // Stop Loader
  stopLoader = () => {
    this.setState({ loading: false });
  };

  // For a Title
  handleChangeTitle(event) {
    this.setState({ valuetitle: event.target.value }, () => {
    });
  }

  // Checking File Size
  isFileSizeValid = (size) => {
    ``;
    return size <= 2000000;
  };

  // Upload a new Store Img
  handleStoreImg = (event) => {
    let fileData = event.target.files;

    if (
      fileData &&
      fileData[0] &&
      (fileData[0].type == "image/jpeg" ||
        fileData[0].type == "image/png" ||
        fileData[0].type == "image/jpg" ||
        fileData[0].type == "application/pdf" ||
        fileData[0].type == "application/msword")
    ) {
      let reader = new FileReader();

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
      productId: this.state.cpid,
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

    postuserreview(PostRatingayload).then((data) => {
    });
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
      fileUploader(file)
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
    this.startLoader();
    const { attributeId } = attributeData || {};

    try {
      if (userproductimg && userproductimg) {
        for (let i = 0; i < userproductimg.length; i++) {
          await this.uploadFiles(userproductimg[i].image);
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
        productId: this.state.cpid,
        attributeId: "",
        reviewTitle: this.state.valuetitle,
        reviewDescription: this.state.value,
        rating: "",
        images: this.state.Productimg,
        city: "",
        country: "",
      };

      postuserreview(PostReviewPayload)
        .then((data) => {
          this.stopLoader();
          this.setState({
            successMsg: "Feedback saved successfully!",
            actionErrMsg: null,
            loadingMsg: null,
          });
          this.props.onClose();
        })
        .catch(() => {
          this.setState({
            successMsg: null,
            actionErrMsg: "Failed to update. Please try after sometime.",
            loadingMsg: null,
          });
        });
    } catch (e) {
    }
  };

  render() {
    const { ProductData } = this.props;
    const {
      ReviewProduct,
      UserProductImge,
      rateableAttrs,
      defaultRating,
      loading,
    } = this.state;

    return (
      <Wrapper>
        <Context.Provider value={{ locale: this.props.locale }}>
          <div className="postreview_mobile">
            {/* Header Module */}
            <MobileHeader
              Headername="Rate & Review"
              icon="fa fa-arrow-left"
              onClose={this.props.onClose}
            />

            {/* Post Review Module */}
            {rateableAttrs &&
            rateableAttrs[0] &&
            rateableAttrs[0].isOrder == true ? (
              <Wrapper>
                {/* Product Name Module */}
                <div className="col-12 py-3 mb-2 MProduct_DetailColor">
                  <div className="row align-items-center">
                    <div className="col-3 text-center">
                      <Image
                        src={
                          ProductData.images[0].thumbnail ||
                          ProductData.images[0].small ||
                          ProductData.images[0].mobile
                        }
                        alt="product image"
                        style={{
                          width: "auto",
                          height: "100px",
                          maxWidth: "100%",
                          maxHeight: "100%",
                          objectFit: "contain",
                        }}
                        priority
                      />
                    </div>
                    <div className="pl-0 col-9 MProduct_Price">
                      <p className="m-0">{ProductData.productName}</p>
                      <div className="my-2">
                        <span>
                          {ProductData.currency}{" "}
                          {ProductData.finalPriceList
                            ? ProductData.finalPriceList.finalPrice
                            : ""}
                        </span>
                        <span className="ml-2">
                          {ProductData.currency}{" "}
                          {ProductData.finalPriceList
                            ? ProductData.finalPriceList.basePrice
                            : ""}
                        </span>
                        <span className="ml-2">
                          ({ProductData.currency}{" "}
                          {ProductData.finalPriceList
                            ? ProductData.finalPriceList.discountPrice
                            : ""}
                          )
                        </span>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="col-12">
                  {/* Rating and Review Input Sections */}
                  <div className="Mobilerate_product">
                    <div className="py-3 px-2 user_review">
                      <p className="m-0 pb-2" style={{ fontWeight: 500 }}>
                        Rate Product
                      </p>
                      <div className="reviewbox">
                        <h6 className="mb-2">Overall</h6>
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
                                height: "100%",
                                background: "green",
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
                                  <h6 className="mb-2">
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
                                            height: "100%",
                                            background: "green",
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
                    </div>
                    <div className="py-3 px-2 user_review">
                      <p className="m-0" style={{ fontWeight: 500 }}>
                        Review Product
                      </p>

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
                                {/* <div id="review"> */}
                                <input
                                  type="file"
                                  id="File"
                                  className="d-none"
                                  style={{ display: "none" }}
                                  onChange={this.handleStoreImg}
                                />
                                {/* </div> */}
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
                        placeholder="Title"
                        onChange={this.handleChangeTitle}
                      />

                      <textarea
                        placeholder="Description"
                        className="mobile_review"
                        onChange={this.handleChange}
                      />
                    </div>

                    <div className="py-1 mobile_submitbtn">
                      <CircularProgressButton
                        buttonText={"Submit"}
                        onClick={this.handlePostReview}
                        loading={loading}
                        disabled={!this.state.isFormValid}
                      />
                    </div>
                  </div>
                </div>
              </Wrapper>
            ) : (
              <div className="p-0 col-12 col-md-9 text-center norate_product">
                <div className="col-12 no_purchasedata">
                  <img src={NO_REVIEW_DATA} className="mb-3" width="175px" alt=""/>
                  <h2 className="no_purchase">
                    Haven't purchased this product?
                  </h2>
                  <h6 className="mb-2 not_allowed">
                    Sorry! you are not allowed to review this product since
                    haven't bought it Our Site
                  </h6>
                  <a href="/" className="shop_more">
                    Shop Now
                  </a>
                </div>
              </div>
            )}
          </div>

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
        </Context.Provider>

        <style jsx>{`
          .postreview_mobile {
            width: 100vw;
            height: 100vh;
            background: #f8f8f8;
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
            padding: 20px 15px;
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

          .MProduct_Title {
            margin: 0;
            padding: 10px 0;
            // font-weight: 500;
            font-size: 16px;
            text-transform: capitalize;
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
  }
}

export default PostReviewMobile;
