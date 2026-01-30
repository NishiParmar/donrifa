import React from "react";
import _JSXStyle from "styled-jsx/style";
// import "../../../public/scss/index.scss";
import dynamic from "next/dynamic";
import { connect } from "react-redux";

// Wrapper Module
import Wrapper from "../../../hoc/wrapper";

// Material-UI Components
import { withStyles } from "@material-ui/core/styles";
import CustomSlider from '../../slider/slider';
// Img && Color
import {
  THEME_COLOR,
  FONT_FAMILY,
  PLACE_HOLDER,
  mobileWidth,
  WHITE_COLOR,
  DEFAULT_COUNTRY,
} from "../../../lib/config";

// imported Components
import {
  EMAIL,
} from "../../../lib/input-control-data/input-definitions";
import { getParameterByName } from "../../../lib/url/getQueryParameterValue";
const Model = dynamic(() => import("../../../components/model/model"),{ ssr: false });
const NotifyModel = dynamic(() => import("./notifyModel"),{ ssr: false });
import { getMyIP } from "../../../lib/platform/user-platform-data";
import Image from "../../../components/image/image";
import ImageMagnify from "../../ImageMagnify/ImageMagnify";
import { getCookie } from "../../../lib/session";
import { isUserLoggedIn } from "../../../lib/user-actions/isUserLoggedIn";

// Validations
import {
  requiredValidator,
} from "../../../lib/validation/validation";
import { fetchKeyAndGenLink } from "../../../lib/cloudfrontImage";
import { SHOW_SNACKBAR } from "../../../redux/actions/actionTypes";
const settings = {
  dots: false,
  infinite: false,
  slidesToShow: 4.3,
  slidesToScroll: 1,
  // vertical: true,
  // verticalSwiping: true,
  swipeToSlide: true,
  beforeChange: function (currentSlide, nextSlide) {

  },
  afterChange: function (currentSlide) {

  }
};
const styles = (theme) => ({
  root: {
    display: "flex",
    flexWrap: "wrap",
  },
  formControl: {
    margin: 0,
    width: 70,
    "&:focus": {
      outline: "none",
    },
  },
  selectEmpty: {
    marginTop: 0,
    border: "1px solid",
    textAlign: "center",
    height: "40px",
    borderRadius: "4px",
  },
  buttonbuy: {
    margin: "0",
    padding: "12px 25px",
    background: THEME_COLOR,
    borderRadius: "1px",
    boxShadow: "none !important",
    fontSize: "14px",
    fontFamily: FONT_FAMILY,
    fontWeight: 400,
    textTransform: "capitalize",
    "&:hover": {
      background: THEME_COLOR,
      opacity: 0.8,
      transition: "0.3s",
    },
  },
  buttonReplacement: {
    margin: "0",
    padding: "12px 25px",
    background: "#FFCD00",
    borderRadius: "1px",
    boxShadow: "none !important",
    fontSize: "14px",
    fontFamily: FONT_FAMILY,
    fontWeight: 400,
    textTransform: "capitalize",
    "&:hover": {
      background: "#FFCD00",
      opacity: 0.8,
      transition: "0.3s",
    },
  },
  buttoncart: {
    margin: "0",
    padding: "7px 15px",
    background: THEME_COLOR,
    boxShadow: "none !important",
    fontSize: "14px",
    fontFamily: FONT_FAMILY,
    "&:hover": {
      background: THEME_COLOR,
      opacity: 0.8,
      transition: "0.3s",
    },
  },
  leftIcon: {
    marginRight: theme.spacing.unit,
  },
  iconSmall: {
    fontSize: 20,
  },
});

class ProductImageSection extends React.Component {
  state = {
    Product: "",
    name: "hai",
    labelWidth: 0,
    isFavouriteLocal: false,
    notifyModel: false,
    isFormValid: false,
    signUpPayload: {},
    substituteProduct: false,
  };


  // Add to Favourite Module
  addToFavorite = async (product) => {
    const productServices = await import('../../../services/products');

    let { isFavouriteLocal, isFavouriteTouched } = this.state;

    isFavouriteLocal = isFavouriteTouched
      ? isFavouriteLocal
      : product && product.isFavourite;

    if (isUserLoggedIn()) {
      this.setState(
        {
          isFavouriteLocal: !isFavouriteLocal,
          isFavouriteTouched: true,
          lastFavId: getParameterByName("pid") || product.childProductId,
        },
        async () => {
          let myIp = await getMyIP();

          let favoritePayload = {
            userid: getCookie("uid") || "5d3018c52121e9c0537bb9b5",
            productid:
              getParameterByName("pid") || product.childProductId || "",
            ipaddress: myIp,
            latitude: getCookie("lat") ? parseFloat(getCookie("lat")) : "",
            longitude: getCookie("long") ? parseFloat(getCookie("long")) : "",
            cityid: getCookie("ucity"),
            countryid: getCookie("country") || DEFAULT_COUNTRY,
          };

          if (isFavouriteLocal) {
            productServices.removeFromFavorite(favoritePayload)
              .then((data) => {
              this.props.dispatch({
                type:SHOW_SNACKBAR,
                data:{
                  message: "Removed from wishlist",
                  variant: "default",
                  timeout: 3000,
                  horizontal: "left",
                  vertical: "bottom",
                  open:true,
                }
              });
            })
              .catch((err) => { });
          } else {
            productServices.addToFavorite(favoritePayload)
              .then((data) => {
                  this.props.dispatch({
                    type:SHOW_SNACKBAR,
                    data:{
                      message: "Added to wishlist",
                      variant: "success",
                      timeout: 3000,
                      horizontal: "left",
                      vertical: "bottom",
                      open:true,
                    }
                  });
              })
              .catch((err) => { });
          }
        }
      );
    } else {
      this.handleAuthOpen();
    }
  };

  handleWishlistDataLayer = () => {
    const  { fbq, gtag } = window;
    if(fbq){
      fbq('track', 'AddToWishlist');
    }
  }


  handleAuthOpen = () => {
    this.props.handleAuthOpen();
  };

  // to Scroll Down
  handleProductImgDown = () => {
    let ScrollDown = document.getElementById("ProductScroll");
    ScrollDown.scrollBy(0, 50);
    this.setState({ scroll: true });
  };

  // to Scroll Top
  handleProductImgTop = () => {
    let ScrollTop = document.getElementById("ProductScroll");
    ScrollTop.scrollBy(0, -50);
  };

  // Function for input type
  handleChangeEmail = (name) => (event) => {
    let inputControl = event.target;
    let validate = requiredValidator(inputControl);
    this.setState({ [inputControl.name]: validate }, () => {
      this.checkIfFormValid();

      let tempPayload = this.state.signUpPayload;
      tempPayload[[name]] = inputControl.value;
      this.setState({
        signUpPayload: tempPayload,
      });
    });
  };

  // Checking Validation
  checkIfFormValid = () => {
    let isFormValid = false;
    isFormValid = this.state[EMAIL] == 1 ? true : false;
    this.setState({ isFormValid: isFormValid });
  };

  // Close Notify Model
  handleCloseNotifyModel = () => {
    this.setState({ notifyModel: false });
  };

  // Open Notify Model
  handleNotifyMe = (product) => {
    this.setState({ notifyModel: true, notifyproduct: product });
  };

  render() {
    const {
      product,
    } = this.props;

    let { isFavouriteLocal, isFavouriteTouched } = this.state;

    // isFavouriteLocal = isFavourite;
    isFavouriteLocal = isFavouriteTouched
      ? isFavouriteLocal
      : product && product.isFavourite;

    return (
      <Wrapper>
        <div className="col-12 pl-md-0 whiteBg">
          {/* Image Section */}
          <div className="alignStretch ">
            {/* Img Magnifire Module */}
            <div className="magnifier">
              <ImageMagnify
                largeImage={
                  fetchKeyAndGenLink({ URL: this.props.currentImage || this.props.ProductMainImg, height: 500 })
                }
                product={product}
                hover={this.props.hover}
              />
            </div>
            <div className="smallImages ">
              <div className="innerSmallImages ">
                <div className="leftSection">
                  {/* Product Thumbnail View Module */}
                  <div className="Product_scroll" id="ProductScroll">
                    <CustomSlider settings={settings}>
                      {this.props.imgThumbs &&
                        this.props.imgThumbs.length &&
                        this.props.imgThumbs.map((thumbs, thumbsIndex) => (
                          <div
                            key={"pdp-desk-thumb-" + thumbsIndex}
                            className={"thumbs"}
                          >
                            <div className="text-center">
                              <a
                                onMouseOver={() =>{
                                  this.props.mouseOnThumbs(thumbs.extraLarge, thumbsIndex);
                                  this.setState({imageUpdated: true});
                                }
                                }
                                className={"thumbs-link"}
                              >
                                <Image
                                  src={
                                    thumbs.small || thumbs.image || PLACE_HOLDER
                                  }
                                  loading="lazy"
                                  className={
                                    `leftImageSection cursor-pointer ${this.props.currentImage == thumbs.extraLarge || (!this.state.imageUpdated && thumbsIndex === 0) ? "selected_border" : ""}`
                                  }
                                  onError={(e) => {
                                    e.target.onerror = null;
                                    e.target.src = PLACE_HOLDER;
                                  }}
                                  priority
                                />
                              </a>
                            </div>
                          </div>
                        ))}
                    </CustomSlider>
                  </div>
                </div>
              </div>
            </div>   
          </div>
        </div>

        {/* Notify Model */}
        {this.state.notifyModel && <Model
          open={this.state.notifyModel}
          onClose={this.handleCloseNotifyModel}
        >
          <NotifyModel
            userProfileData={this.props.userProfileData}
            handleCloseNotifyModel={this.handleCloseNotifyModel}
            handleChangeEmail={this.handleChangeEmail}
            notifyproduct={this.state.notifyproduct}
            signUpPayload={this.state.signUpPayload}
            isFormValid={this.state.isFormValid}
          />
        </Model>}
        <style jsx>
          {`
          :global(.slick-slide) {
            max-width:100px !important;
          }
          // :global(.slick-track) {
          //   width: 502px !important;
          // }
            .Products_down {
              box-shadow: 0 0 10px -1px rgba(0, 0, 0, 0.3);
              border: 1px solid #d1d1d1;
              cursor: pointer;
            } 
            :global(.selected_border) {
              border: 1px solid ${THEME_COLOR};
            }

            :global(.magnifier > model-viewer) {
              width: 100%;
              height: 110%;
            }

            .whiteBg{
              background-color: #fff;
            }


            .favoriteBtn {
              font-size: 20px;
              box-shadow: 0 1px 4px 0 rgba(0, 0, 0, 0.1);
              border-radius: 50%;
              display: flex;
              align-items: center;
              height: 36px;
              width: 36px;
              justify-content: center;
            }

            .favoriteBtn i {
              color: #cccccc;
            }

            .favoriteBtn:hover {
              cursor: pointer;
            }
            .Product_scroll :global(.slick-track){
              margin:0px !important;
            }
            .Product_scroll :global(.slick-slider .slick-arrow){
              height: 79px!important;
              width: 36px!important;
              z-index: 1;
              transform: rotate(90deg)!important;
            }
            .Product_scroll :global(.slick-vertical .slick-slide){
              width: 100%!important;
            }
            .Product_scroll :global(.slick-prev::before){
              font-size: 20px!important;
              color: ${THEME_COLOR}!important;
            }

            .Product_scroll :global(.slick-next::before){
              font-size: 20px!important;
              color: ${THEME_COLOR}!important;
            }

            .Product_scroll :global(.slick-prev){
              top: -17px!important;
              left: 20px!important;
            }

            .Product_scroll :global(.slick-next){
              left: 20px !important;
              top: ${this.props.productquick ? '51vh!important' : '52vh!important'};
            }

            .Product_scroll :global(.slick-slider){
              // padding: 32px 0px 25px 0px;
              height: 100%;
            }

            @media screen and (max-width:  1200px) and (orientation: landscape) { 
              .Product_scroll :global(.slick-next){
                left: 20px !important;
                top: ${this.props.productquick ? '51vh!important' : '44vh!important'};
              }
              .Product_scroll :global(.slick-slider){
                // padding: 54px 0px 25px 0px;
                height: 100%;
              }
            }
            // @media screen and (max-width: ${mobileWidth}) {
            //   .mainPadding{
            //     padding-top: 8.756vw;
            //   }
            // }

            .Product_scroll{
              // width:100px;
              // height: ${this.props.productquick ? '500px!important' : '550px!important'};
            }

            :global(.leftImageSection){
              width: 100%;
              object-fit:contain;
              height: 3.2vw;
              background:${WHITE_COLOR};
            }
            .Product_favorite {
              position: absolute;
              top: 0;
              right: 0px;
              padding-left: 30px;
            }

            .notifyMsg {
              font-size: 12px;
              color: #999;
              text-align: center;
            }

            .thumbs-link {
              // height: 75px !important;
              width: auto !important;
              max-width: 75px !important;
              display: block;
              margin-bottom: 10px;
              display: flex;
              justify-content: center;
              align-items: center;
            }

            @media only screen and (min-width: 600px) and (max-width: 980px) {
              .cart_btn {
                margin-top: 4px !important;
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

export default connect(
  mapStateToProp,
  null
)(withStyles(styles)(ProductImageSection));
