import React from "react";
import _JSXStyle from "styled-jsx/style";
import Router from "next/router";
import Rating from "react-rating";
import { connect } from "react-redux";

// Scss
// import "../static/scss/common.scss";

// Material-UI Components
import { withStyles } from "@material-ui/core/styles";
import CircularProgress from "@material-ui/core/CircularProgress";

// Content Components
import Context from "../context/context";
import Wrapper from "../hoc/wrapper";

// Imported Components
import dynamic from "next/dynamic";
const Header = dynamic(
  () => import("../containers/header/home-header"),
  {
    ssr: false,
  }
);
// import Footer from "../containers/footer/footer";
import ActionResponse from "../containers/action-loaders/action-loader";
import SubFooter from "../components/subfooter/home-subFooter";
import Footerbottom from "../components/Footer/footer";
import NormalProgressButton from "../components/loader/normal-button-with-loader";

// Images && Color
import { REVIEW_CAMERA, NO_REVIEW_DATA, THEME_COLOR, CROSS } from "../lib/config";
import CircularProgressButton from "../components/loader/circular-loader";

// Services
import { postuserreview } from "../services/post-review";
import { getProductReviewData } from "../services/products";
import { getProductDetails, getratableDeatils } from "../services/products";
import fileUploaderReview from "../lib/file-manager/file-managerreview";
import { getCookie, getLocalStorage } from "../lib/session";
import { getMegaMenu } from "../services/menu";
import NewMegaMenu  from "../containers/mega-menu/home-megaMenu";
import { convertToFloat } from "../lib/math/convertToFloat";
import InputBox from "../components/input-box/input-box";
import { SET_MEGA_MENU_DATA } from "../redux/actions/actionTypes";

const styles = (theme) => ({
  progress: {
    margin: theme.spacing(2),
  },
});

const userproductimg = [];
const images = [];
const UserImg = [];

class WebReview extends React.Component {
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
      ReviewProductImg: [],
      rateableAttrs: [],
      loading: false,
    };

    this.handleChange = this.handleChange.bind(this);
    this.handleSellerChange = this.handleSellerChange.bind(this);
    this.handleChangeTitle = this.handleChangeTitle.bind(this);
    this.uploadFiles = this.uploadFiles.bind(this);
  }

  componentDidMount() {
    this.handleMegaMenu()
    this.setState({
      header: JSON.parse(getLocalStorage("header")) || {},

    });
    this.setState(
      { productid: Router.query.pid, cpid: Router.query.cpid },
      () => {
        // Get Product Details API Call
        this.handleProductData();

        // Ratable Attribute API Call
        getratableDeatils(this.state.cpid, this.state.productid)
          .then((data) => {
            const rateableAttrs =
              data.data && data.data.data ? data.data.data.reviewData : [];
            const sellerAttrs =
              data.data && data.data.data ? data.data.data.sellerData : [];

            const { userReview } = rateableAttrs && rateableAttrs[0];
            const { image } = userReview || {};

            this.setState(
              {
                rateableAttrs: rateableAttrs,
                sellerAttrs: sellerAttrs,
                defaultRating:
                  rateableAttrs && rateableAttrs[0].userReview
                    ? rateableAttrs[0].userReview.rating
                    : this.state.defaultRating,
                UserProductImge: image
                  ? image.map((item) => {
                    return { image: item };
                  })
                  : [],
              },
              () => {
              }
            );
          })
          .catch((err) => {
            this.setState({
              rateableAttrs: {},
            });
          });
      }
    );
  }

  // Get Product Details API Call
  handleProductData = () => {
    getProductDetails(this.state.productid, this.state.cpid)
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

  // For a Product Textarea
  handleChange =(event) => {
    this.setState({
      value:
      event.target.value
    });
  }

  // For a Seller Textarea
  handleSellerChange =(event) => {
    this.setState({
      Sellervalue:
        event.target.value && event.target.value.length > 0
          ? event.target.value
          : "",
    });
  }

  debounce(func, timeout = 1000){
    let timer;
    return (...args) => {
      clearTimeout(timer);
      timer = setTimeout(() => { func.apply(this, args); }, timeout);
    };
  }

  // For a Product Title
  handleChangeTitle = (event) => {
     this.setState({ valuetitle: event.target.value });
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

  // Function for Product Rating
  handlRating = (attributeData, event) => {
    const { attributeId } = attributeData || {};

    let PostRatingayload = {
      type: "1",
      productId: this.state.cpid,
      childProductId: this.state.productid,
      attributeId: attributeId || "",
      reviewTitle: "",
      reviewDescription: "",
      rating: event,
      images: [],
      city: getCookie("ucity"),
      country: "",
      reviewType: "0",
    };

    if (attributeId) this.setState({ [attributeId]: event });
    else this.setState({ defaultRating: event });

    // this.setState({ [attributeId || "defaultRating"]: event });

    postuserreview(PostRatingayload).then((data) => {
    });
  };

  // Function for Seller Rating
  handlRatingSeller = (attributeData, event) => {
    const { attributeId } = attributeData || {};

    let PostRatingayload = {
      type: "1",
      productId: this.state.cpid,
      childProductId: this.state.productid,
      attributeId: attributeId || "",
      reviewTitle: "",
      reviewDescription: "",
      rating: event,
      images: [],
      city: getCookie("ucity"),
      country: "",
      reviewType: "1",
      sellerReview: "",
    };

    if (attributeId) this.setState({ [attributeId]: event });
    else this.setState({ defaultRating: event });

    // this.setState({ [attributeId || "defaultRating"]: event });

    postuserreview(PostRatingayload).then((data) => {
    });
  };

  handleResponseActions = () => {
    this.ActionLoader.dialogClose();
  };

  handleErrResponseActions = () => {
    this.ActionLoader.dialogClose();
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
    this.setState({ loading: true });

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
          loadingMsg: "Saving your valuble feedback",
        },
        () => {
          this.ActionLoader.openDialog();
        }
      );

      let PostReviewPayload = {
        type: "2",
        productId: this.state.cpid,
        childProductId: this.state.productid,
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
          this.setState(
            {
              successMsg:
                "Thank you for reviewing the product and the seller, We really appreciate this!",
              actionErrMsg: null,
              loadingMsg: null,
              loading: false,
            },
            () => {
              Router.push(`/profile/orders`);
            }
          );
        })
        .catch(() => {
          this.setState({
            successMsg: null,
            actionErrMsg: "Failed to update. Please try after sometime.",
            loadingMsg: null,
            loading: false,
          });
        });
    } catch (e) {
    }
  };

  // Remove the Item from the Array
  handleRemoveImg = (index, image) => {
    var array = [...this.state.UserProductImge]; // make a separate copy of the array
    var index = array.indexOf(image);
    if (index !== -1) {
      array.splice(index, 1);
      this.setState({ UserProductImge: array });
    }
  };
  handleMegaMenu = () => {
    if(this.props.megaMenu && this.props.megaMenu.length > 0){
      this.setState({
        menu: this.props.megaMenu,
      });
    } else {
      getMegaMenu()
        .then((data) => {
          this.props.dispatch({type: SET_MEGA_MENU_DATA, data: data?.data?.data});
          this.setState({
            menu: data && data.data && data.data.data ? data.data.data : [],
          });
        })
        .catch((err) => {
          this.setState({
            menu: [],
          });
        });
    }
  };
  render() {
    const { classes, locale } = this.props;
    const {
      ReviewProduct,
      UserProductImge,
      rateableAttrs,
      defaultRating,
      loading,
      sellerAttrs,
      header,
      menu
    } = this.state;

    const UserData =
      rateableAttrs && rateableAttrs[0] && rateableAttrs[0]
        ? rateableAttrs[0].userReview
        : " ";
    const SellerData =
      sellerAttrs && sellerAttrs.sellerReview ? sellerAttrs.sellerReview : "";

    return (
      <Wrapper>
        <Context.Provider value={{ locale: this.props.locale }}>
          {/* Header Module */}
          <Header
            ecomProduct={true}
            newEcom={true}
            ecomheader={header}
            menu={menu}
          />
          <NewMegaMenu menu={menu} newEcom={true} />
          {/* Body Module */}
          <div className="review_container">
            <div className="col-12">
              <div className="py-3">
                {/* Heading Module */}
                <div className="col-12">
                  <div className="row align-items-center review_header">
                    <div className="col-6 text-left">
                      <h5 className="m-0" style={{ fontWeight: "700" }}>{locale.RatingReview}</h5>
                    </div>
                    <div className="col-6 text-right">
                      <div className="row justify-content-end align-items-center">
                        <div className="pr-0 col">
                          <p className="m-0 reviewproname">
                            {ReviewProduct && ReviewProduct.productName}
                          </p>
                          <div className="d-flex justify-content-end mt-2">
                            <div className="style_rating">
                              <span className="rating_module">
                                {" "}
                                {this.state.defaultRating ? convertToFloat(this.state.defaultRating, 1) : "0.0"}
                              </span>
                              <i
                                className="fa fa-star pl-1"
                                aria-hidden="true"
                                style={{ color: "white" }}
                              ></i>
                            </div>
                          </div>

                        </div>
                        <div className="pl-0 text-center col-2">
                          <img
                            width="55px"
                            height="60px"
                            style={{ objectFit: "contain" }}
                            src={
                              ReviewProduct &&
                                ReviewProduct.images &&
                                ReviewProduct.images[0]
                                ? ReviewProduct.images[0].small ||
                                ReviewProduct.images[0].medium ||
                                ReviewProduct.images[0].large
                                : ""
                            }
                            alt={
                              ReviewProduct &&
                                ReviewProduct.images &&
                                ReviewProduct.images[0]
                                ? ReviewProduct.images[0].altText
                                : ""
                            }
                          />
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Body Module */}
                <div className="pl-0  col-12 py-3">
                  <div className="row">
                    <div className="col-12 col-md-3">
                      <div className="rate_product">
                        <div className="col-12">
                          <p
                            className="py-3 m-0 border-bottom"
                            style={{ fontSize: "18px", fontWeight: "700" }}
                          >
                           {locale.RATEREVIEW}
                          </p>
                          <div className="py-3 rating border-bottom">
                            <h6>{locale.UsedProduct}</h6>
                            <p className="m-0 review_data">
                              {locale.UserExperience}
                            </p>
                          </div>
                          <div className="py-3 rating border-bottom">
                            <h6>{locale.WhyReviewProduct}</h6>
                            <p className="m-0 review_data">
                              {locale.valueableFeedback}
                            </p>
                          </div>
                          <div className="py-3 rating border-bottom">
                            <h6>{locale.HOWReviewProduct}</h6>
                            <p className="m-0 review_data">
                              {locale.ReviewMsg}
                            </p>
                          </div>
                        </div>
                      </div>
                    </div>

                    {rateableAttrs &&
                      rateableAttrs[0] &&
                      rateableAttrs[0].isOrder ? (
                      <div className="pl-0 pr-0 col-12 col-md-9">
                        {/* Rating and Review Input Sections */}
                        <div className="rate_product" style={{ background: "white" }}>
                          <div>
                            {/* Product Rating Module */}
                            <div className="pb-3 user_review">
                              <div className="col-12 py-3 bg_header">
                                <p className="m-0 review_data">
                                  {locale.RateProduct}
                                </p>
                              </div>

                              {/* Over All Product Review Module */}
                              <div className="col-12 reviewbox mt-3">
                                <h6 className="mb-2">{locale.Overall}</h6>
                                <Rating
                                  // emptySymbol="fa fa-star-o fa-2x"
                                  // fullSymbol="fa fa-star fa-2x"
                                  fractions={1}
                                  initialRating={this.state.defaultRating}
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
                                          paddingTop: "5px",
                                          height: "30px",

                                        }}
                                        className="icon-text"
                                      >
                                        {n}
                                      </span>
                                    )
                                  )}
                                  onChange={this.handlRating.bind(this, {})}
                                />
                              </div>

                              {/* Dynmic Product Rating API Call */}
                              {rateableAttrs &&
                                rateableAttrs[0] &&
                                rateableAttrs[0].userReview &&
                                rateableAttrs[0].userReview.attribute
                                ? rateableAttrs[0].userReview.attribute.map(
                                  (attrb, attrbIndex) => (
                                    <div
                                      className="col-12 reviewbox"
                                      key={"attrb-index-" + attrbIndex}
                                    >
                                      <h6 className="mb-2">
                                        {attrb.attributeName}
                                      </h6>
                                      <Rating
                                        // emptySymbol="fa fa-star-o fa-2x"
                                        // fullSymbol="fa fa-star fa-2x"
                                        fractions={1}
                                        initialRating={
                                          this.state[attrb.attributeId] ||
                                          attrb.attributeRating
                                        }
                                        emptySymbol={[1, 2, 3, 4, 5].map(
                                          (n) => (
                                            <span className="icon-text">
                                              {n}
                                            </span>
                                          )
                                        )}
                                        fullSymbol={[
                                          "1",
                                          "2",
                                          "3",
                                          "4",
                                          "5",
                                        ].map((n) => (
                                          <span
                                            style={{
                                              display: "block",
                                              width: "100%",
                                              height: "100%",
                                              background: "green",
                                              height: "30px",
                                              paddingTop: "5px",
                                            }}
                                            className="icon-text"
                                          >
                                            {n}
                                          </span>
                                        ))}
                                        onChange={this.handlRating.bind(
                                          this,
                                          attrb
                                        )}
                                      />
                                    </div>
                                  )
                                )
                                : ""}
                            </div>

                            {/* Seller Rating Module */}
                            {sellerAttrs && sellerAttrs.storeName ? (
                              <div>
                                <div className="py-3 user_review">
                                  <div className="col-12 py-3 bg_header">
                                    <p className="m-0 review_data">
                                      {locale.RatethisSeller}
                                    </p>
                                  </div>

                                  {/* Dynmic Seller Rating API Call */}
                                  {sellerAttrs && sellerAttrs.attribute
                                    ? sellerAttrs.attribute.map(
                                      (attrb, attrbIndex) => (
                                        <div
                                          className="col-12 reviewbox reviewseller"
                                          key={"attrb-index-" + attrbIndex}
                                        >
                                          <h6 className="mb-2">
                                            {attrb.attributeName}
                                          </h6>
                                          <Rating
                                            // emptySymbol="fa fa-star-o fa-2x"
                                            // fullSymbol="fa fa-star fa-2x"
                                            fractions={1}
                                            initialRating={
                                              this.state[attrb.attributeId] ||
                                              attrb.attributeRating
                                            }
                                            emptySymbol={[1, 2, 3, 4, 5].map(
                                              (n) => (
                                                <span className="icon-text">
                                                  {n}
                                                </span>
                                              )
                                            )}
                                            fullSymbol={[
                                              "1",
                                              "2",
                                              "3",
                                              "4",
                                              "5",
                                            ].map((n) => (
                                              <span
                                                style={{
                                                  display: "block",
                                                  width: "100%",
                                                  height: "100%",
                                                  background: "green",
                                                  height: "30px",
                                                  paddingTop: "5px",
                                                }}
                                                className="icon-text"
                                              >
                                                {n}
                                              </span>
                                            ))}
                                            onChange={this.handlRating.bind(
                                              this,
                                              attrb
                                            )}
                                          />
                                        </div>
                                      )
                                    )
                                    : ""}
                                </div>
                              </div>
                            ) : (
                              ""
                            )}

                            {/* Product Review Heading */}
                            <div className="col-12 py-3 bg_header  ">
                              <p className="m-0 review_data">
                                {locale.ReviewProduct}
                              </p>
                            </div>

                            {/* Product Review TextBox */}
                            <div className="col-12 py-3 user_review border-bottom">
                              <p className="m-0 py-1" style={{ fontWeight: "500", fontSize: '15px' }}>{locale.Sellerratting}</p>
                              <input
                                className="mb-2"
                                type="text"
                                placeholder={locale.Title}
                                // value={
                                //   this.state.valuetitle
                                // }
                                onChange={this.debounce(this.handleChangeTitle)}
                              />
                              
                              <p className="m-0 py-1" style={{ fontWeight: "500", fontSize: '15px' }}>{locale.Sellerreview} </p>
                              <textarea
                                placeholder={locale.description}
                                onChange={this.debounce(this.handleChange)}
                                // value={
                                //   this.state.value 
                                // }
                              />
                              <div className="pt-3">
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
                                        <input
                                          type="file"
                                          id="File"
                                          className="d-none"
                                          style={{ display: "none" }}
                                          onChange={this.handleStoreImg}
                                        />
                                      </label>
                                      {UserProductImge &&
                                        UserProductImge.length > 0
                                        ? UserProductImge.map((data, index) => (
                                          <Wrapper key={index}>
                                            <img
                                              src={data.image}
                                              width="65px"
                                              height="65px"
                                              className="ml-3"
                                              alt=""
                                            />
                                            <img
                                              src={CROSS}
                                              className="close_icon"
                                              onClick={() =>
                                                this.handleRemoveImg(
                                                  index,
                                                  data
                                                )
                                              }
                                              style={{ cursor: "pointer" }}
                                              alt=""
                                            />
                                          </Wrapper>
                                        ))
                                        : ""}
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
                            </div>

                            {/* Seller Review TextBox */}
                            {sellerAttrs && sellerAttrs.storeName ? (
                              <div>
                                <div className="col-12 py-3 bg_header  ">
                                  <p className="m-0 review_data">
                                    {locale.ReviewthisSeller}
                                  </p>
                                </div>

                                <div className="col-12 py-3 user_review border-bottom">
                                  <textarea
                                    placeholder="Description"
                                    onChange={this.handleSellerChange}
                                    value={this.state.Sellervalue || SellerData}
                                  />
                                </div>
                              </div>
                            ) : (
                              ""
                            )}

                            {/* Btn Module */}
                            <div className="col-12 py-3 user_review">
                              <div className="col-12">
                                <div className="row justify-content-start post_review">
                                  <NormalProgressButton
                                    loading={loading}
                                    onClick={this.handlePostReview}
                                    review={true}
                                  >
                                    {locale.Submit}{" "}
                                  </NormalProgressButton>
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    ) : (
                      <div className="p-0 col-12 col-md-9 text-center norate_product">
                        <div className="py-5 col-12">
                          <img src={NO_REVIEW_DATA} alt=""/>
                          <h2 className="no_purchase">{locale.NotPurchase}</h2>
                          <h6 className="not_allowed">{locale.NotAllowed}</h6>
                          <a className="shop_more">{locale.ShopNow}</a>
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* SubFooter Module */}
          <div className="pt-5">
            <SubFooter />
          </div>

          {/* Footer Module */}
          <Footerbottom />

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
          .review_container {
            background: #fff;
          }

          .bg_header {
            background: #FCFBFA;
          }

          #review {
            width: 125px;
            height: 60px;
            background-repeat: no-repeat;
            background-size: contain;
          }

          .review_data {
            font-size: 16px;
            //font-weight: 600;
          
          }

          .review_header {
            background: #F7F8FF;
            padding: 15px 0;
            border-radius: 10px;
          }

          .no_purchase {
            padding: 10px 0;
            margin: 0;
            font-size: 24px;
          }
          :global(.post_review .addreviewBtn){
            width: 200px !important;
            border-radius: 20px !important;
          }
          .not_allowed {
            margin: 0;
            font-size: 14px;
            padding-bottom: 20px;
          }
          .style_rating {
            background: green;
            border-radius: 12px;
          
            width: -webkit-fit-content;
            width: -moz-fit-content;
            width: fit-content;
            padding: 4px 7px;
            color: white;
            display: flex;
            align-items: center;
          }
          .rating_module {
            font-size: 12px;
            // font-weight: 500;
            margin: 0px;
          }
          .rate_product {
            background: #FCFBFA;
          }

          .norate_product {
            background: #fff;
          
            border: 1px solid #dfdfdf;
            height: 430px;
          }

          .rating h6 {
            font-size: 16px;
            color: #141414;
            font-weight: normal;
          }

          .rating p {
            font-size: 12px;
            color: #141414;
            font-weight: normal;
          }

          .shop_more {
            border: 1px solid;
            padding: 5px 10px;
            cursor: pointer;
          }

          .user_review textarea {
            border: 1px solid #dfdfdf;
            width: 100%;
            height: 160px;
            padding: 10px;
          }

          .close_icon {
            position: relative;
            bottom: 29px;
            font-size: 19px;
            right: 13px;
            cursor: pointer;
            background: #f6f6f6;
            padding: 5px;
            border-radius: 44px;
          }

          .user_review input {
            border: 1px solid #dfdfdf;
            width: 100%;
            padding: 10px;
          }

          .post_review button {
            background: ${THEME_COLOR};
            border: none;
            color: #fff;
            padding: 10px;
            width: 20%;
          }

          .reviewbox {
            margin-bottom: 10px;
          }

          .reviewseller {
            margin-top: 20px !important;
            margin-bottom: 0;
          }
        `}</style>
      </Wrapper>
    );
  }
}

const mapStateToProps = (state) => {
  return {
    locale: state.locale,
    megaMenu: state.megaMenu,
  };
};

export default connect(mapStateToProps, null)(withStyles(styles)(WebReview));
