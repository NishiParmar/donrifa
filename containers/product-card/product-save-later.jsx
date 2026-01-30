import React, { useState } from "react";
import _JSXStyle from "styled-jsx/style";
import { connect } from "react-redux";
import Rating from "react-rating";
import {
  CROSS_ICON,
  DeleteIcon,
  DUMMY_PRODUCT1,
  Ecom_Copy,
  Header_Heart,
  STARIMG,
  THEME_COLOR,
  WHITE_COLOR,
} from "../../lib/config";

// Img && Color
import {
  DULL_RED,
  DEFAULT_REVIEW_SUPPORT,
  DEFAULT_RATING,
  PLACE_HOLDER2,
  FLOW_TYPE,
  BLACK_COLOR,
  OFFER_BANNER_COLOR,
} from "../../lib/config";
import ProductMobileCard from "../product-card/product-card-mobile";
// Imported Components
import CustomLink from "../../components/link/link";
import { convertToFloat } from "../../lib/math/convertToFloat";
import Wrapper from "../../hoc/wrapper";
import Model from "../../components/model/model";
import NotifyModel from "../pdp-sections/mobile/notify-model";
import MobileLoader from "../mobile-progress/mobile-loader";
import BottomDrawer from "../../components/Drawer/bottom-drawer";
import { getSimilarProduct } from "../../services/similar-product";
import ProductList from "../../containers/product-card/product-list";
import CartButtons from "../../containers/cart/buttons/cart-button";
import CustomSlider from "../../components/slider/slider";
import CircularProgress from "@material-ui/core/CircularProgress";
import NoProductsFound from "../empty-screens/no-products";
import { isMobile, isMobileServerSide } from "../../lib/platform/device-data";

const productListSettings = {
  dots: false,
  infinite: false,
  arrows: true,
  speed: 500,
  slidesToShow: 6,
  slidesToScroll: 1,
  // initialSlide: 2,

  responsive: [
    {
      breakpoint: 1540,
      settings: {
        slidesToShow: 5,
        slidesToScroll: 1,
        infinite: false,
        // initialSlide: 2
      },
    },
  ],
  responsive: [
    {
      breakpoint: 1000,
      settings: {
        slidesToShow: 4,
        slidesToScroll: 1,
        infinite: false,
        // initialSlide: 2
      },
    },
  ],
  responsive: [
    {
      breakpoint: 500,
      settings: {
        slidesToShow: 2.1,
        slidesToScroll: 2,
        infinite: false,
        // initialSlide: 2
      },
    },
  ],
};

const ProductSaveLaterCard = (props) => {
  const {
    name,
    childProductId,
    parentProductId,
    product,
    images,
    modelImage,
    catName,
    finalPriceList,
    brandName,
    currencyCode,
    isAdded,
    addToCart,
    className,
    isVariantsAvailable,
    outOfStock,
    supplier,
    cartProducts,
    handleMoveToCart,
    handleDeleteProduct,
    unitId,
    locale,
    discountType,
    mouData,
    TotalStarRating,
    manufactureName,
    isMobileView,
    productLoading,
    similarView,
  } = props;

  let { mou, mouUnit, minimumPurchaseUnit } = mouData || {};
  const [notifyModel, setModel] = useState(false);
  const [bottomDrawer, setDrawer] = useState(false);
  const [similarProduct, setSimilarProduct] = useState([]);
  const [productId, setproductId] = useState([]);
  const handleModel = () => {
    setModel(!notifyModel);
  };

  // Similar Product API Call
  const handleSimilarProduct = (parentProductId) => {
    setproductId(parentProductId);

    getSimilarProduct(parentProductId)
      .then((data) => {
        setSimilarProduct(
          data && data.data && data.data.products ? data.data.products : []
        );
        setDrawer(!bottomDrawer);
        setproductId("");
      })
      .catch((err) => {
        setSimilarProduct([]);
        setDrawer(!bottomDrawer);
        setproductId("");
      });
  };

  // Close Drawer
  const closeDrawer = () => {
    setDrawer(false);
  };

  return (
    <Wrapper>
      {isMobileView ? (
        <>
          {productLoading ? (
            <div className="col-12 text-center">
              <MobileLoader />
            </div>
          ) : (
            <div className={className || "col-lg-12 col-md-12 itemProduct"}>
              <div
                className={`itemProductInnerMobileView ${
                  outOfStock ? "outOfStock" : ""
                }`}
              >
                {/* <ProductCardOfferTag
                  finalPriceList={finalPriceList}
                  currencyCode={currencyCode}
                  discountType={discountType}
                  plpCard={true}
                /> */}
                <div>
                  <div className="text-center">
                    {/* <div className="ratings__sec__container px-0 py-1">
                      <span className="ratings__sec">
                        {convertToFloat(4, 1)}
                        <img src={STARIMG} alt="STARIMG" width="10px" className="star_rating" />
                      </span>
                    </div> */}

                  <CustomLink
                      href={`/product/${name
                        .replace(/\//g, "-")
                        .replace(
                          /#/g,
                          "%23"
                        )}?pid=${childProductId}&cpid=${parentProductId}`}
                      as={
                        `/product/${name
                          .replace(/\//g, "-")
                          .replace(/#/g, "%23")}?pid=${childProductId}`
                          .replace(/%20/g, "")
                          .replace(/,/g, "")
                          .replace(/ /g, "-") + `&cpid=${parentProductId}`
                      }
                    > 
                      <img
                        src={
                          images
                            ? images.extraLarge ||
                              images.large ||
                              images.medium ||
                              PLACE_HOLDER2
                            : PLACE_HOLDER2
                        }
                        onError={(e) => {
                          e.target.onerror = null;
                          e.target.src = PLACE_HOLDER2;
                        }}
                        alt={images ? images.altText : name}
                        height="230px"
                        width="100%"
                        style={{ objectFit: "cover", objectPosition: "center top" }}
                      />
                  </CustomLink> 
                    {
                      similarView ? "" : 
                      <div
                        className="similar_product"
                        onClick={() => handleSimilarProduct(parentProductId)}
                      >
                        {productId == parentProductId ? (
                          <CircularProgress size={24} />
                        ) : (
                          <img src={Ecom_Copy} height="100%" width="100%" alt="Ecom_Copy"/>
                        )}
                      </div>
                    }

                    {outOfStock && (
                      <p className="text-center stockCheck">Out of Stock</p>
                    )}
                  </div>

                  <div className="product_info">
                    {/* Brand Name Module */}
                    {
                      <div className="brandName pt-1">
                        <p
                          className={`itemProductCategory brandStyle ${
                            props.isMobile ? "text-truncate" : ""
                          }`}
                        >
                          {brandName || 'PANTALOONS'}
                        </p>
                      </div>}

                    {/* Product Name Module */}
                    <p className="product_name">{name || 'Parrot Green Blouse In Brocade Silk With Woven Floral Motifs All Over And 3/4Th Sleeves Purple 30-32'}</p>

                    {/* Price module */}
                    <p className="m-0 pt-1 mb-2">
                      {/* {finalPriceList.discountPrice > 0} */}
                      <span className="finalPrice">
                        {currencyCode || '$'}
                        {convertToFloat(finalPriceList?.taxableAmount || 340, 2)}
                        {mou &&
                        minimumPurchaseUnit &&
                        minimumPurchaseUnit.length > 0 ? (
                          <span className="pricePerUnit">/{minimumPurchaseUnit}</span>
                        ) : (
                          ""
                        )}
                      </span>{" "}
                    </p>
                    <div>
                      {(finalPriceList?.unitPrice > finalPriceList?.finalTotal) ? (
                        <span className="basePrice pr-2">
                          {currencyCode}
                          {convertToFloat(finalPriceList?.unitPrice || 0.0, 2)}
                        </span>
                      ) : ""}
                        <span className="webdiscount_price">
                          {product?.offerDetails?.offerType == 0 ? (
                            <span>
                              {product?.offerDetails?.offerType == 0 &&
                                product?.offerDetails?.offerValue > 0 ? (
                                <span>
                                  Flat {currencyCode}{" "}
                                  {product.accounting.currencyCode}{" "}
                                  {convertToFloat(
                                    product?.offerDetails?.offerValue,
                                    2
                                  )}&nbsp;OFF
                                </span>
                              ) : (
                                ""
                              )}
                            </span>
                          ) : product?.offerDetails?.offerType > 0 &&
                            parseFloat(product?.accounting?.unitPriceWithTax) > parseFloat(product?.accounting?.subTotal) ? (
                            // product?.offerDetails?.offerValue > 0 ? (
                            <span>
                              {product.accounting.currencyCode}{" "}
                              {product?.offerDetails?.offerValue}%
                              off
                            </span>
                          ) : (
                            ""
                          )}
                      </span>
                    </div>

                    {/* {!isMobileView && DEFAULT_REVIEW_SUPPORT ? (
                      <div className="ratingSec">
                        {TotalStarRating &&
                        convertToFloat(TotalStarRating, 1) >= DEFAULT_RATING ? (
                          <Rating
                            emptySymbol="fa fa-star-o fa-2x"
                            className="demo"
                            fullSymbol="fa fa-star fa-2x"
                            initialRating={convertToFloat(TotalStarRating, 1)}
                            readonly={true}
                          />
                        ) : (
                          ""
                        )}
                      </div>
                    ) : (
                      ""
                    )} */}
                  </div>
                </div>

                {/* Product cart button Module */}
                {/* <div>
                  <CartButtons />
                </div> */}
                <div className="d-flex py-2 px-2 align-items-center">
                  <div className="col p-0 text-center">
                      <div className="addtoBag" onClick={() => handleMoveToCart(product)}>MOVE TO CART</div>
                  </div>
                  <div className="col-auto pl-2 pr-0">
                      <div className="deleteLogo" onClick={() => handleDeleteProduct(product)}>
                          <img
                              src={DeleteIcon}
                              width="15"
                              height="14"
                              alt="item image"
                          />
                      </div>
                  </div>
                </div>
              </div>
            </div>
          )}
        </>
      ) : (
        <>
          {productLoading ? (
            <div className="col-12 text-center">
              <MobileLoader />
            </div>
          ) : (
            <div className={className || "col-lg-12 col-md-12 itemProduct"}>
              <div
                className={`itemProductInnerMobile ${
                  outOfStock ? "outOfStock" : ""
                }`}
              >
                {/* <ProductCardOfferTag
                  finalPriceList={finalPriceList}
                  currencyCode={currencyCode}
                  discountType={discountType}
                  plpCard={true}
                /> */}

                <div className="text-center">
                  {/* <div className="ratings__sec__container px-0 py-1">
                    <span className="ratings__sec">
                      {convertToFloat(4, 1)}
                      <img src={STARIMG} alt="STARIMG" width="10px" className="star_rating" />
                    </span>
                  </div> */}

                <CustomLink
                    href={`/product/${name
                      .replace(/\//g, "-")
                      .replace(
                        /#/g,
                        "%23"
                      )}?pid=${childProductId}&cpid=${parentProductId}`}
                    as={
                      `/product/${name
                        .replace(/\//g, "-")
                        .replace(/#/g, "%23")}?pid=${childProductId}`
                        .replace(/%20/g, "")
                        .replace(/,/g, "")
                        .replace(/ /g, "-") + `&cpid=${parentProductId}`
                    }
                  > 
                    <img
                      src={
                        images
                          ? images.extraLarge ||
                            images.large ||
                            images.medium ||
                            PLACE_HOLDER2
                          : PLACE_HOLDER2
                      }
                      onError={(e) => {
                        e.target.onerror = null;
                        e.target.src = PLACE_HOLDER2;
                      }}
                      alt={images ? images.altText : name}
                      height="230px"
                      width="100%"
                      style={{ objectFit: "cover", objectPosition: "center top" }}
                    />
                 </CustomLink> 
                  {
                    similarView ? "" : 
                    <div
                      className="similar_product"
                      onClick={() => handleSimilarProduct(parentProductId)}
                    >
                      {productId == parentProductId ? (
                        <CircularProgress size={24} />
                      ) : (
                        <img src={Ecom_Copy} height="100%" width="100%" alt="Ecom_Copy" />
                      )}
                    </div>
                  }

                  {outOfStock && (
                    <p className="text-center stockCheck">Out of Stock</p>
                  )}
                </div>

                <div className="product_info">
                  {/* Brand Name Module */}
                  {
                    <div className="brandName pt-1">
                      <p
                        className={`itemProductCategory brandStyle ${
                          props.isMobile ? "text-truncate" : ""
                        }`}
                      >
                        {brandName || 'PANTALOONS'}
                      </p>
                    </div>}

                  {/* Product Name Module */}
                  <p className="product_name">{name || 'Parrot Green Blouse In Brocade Silk With Woven Floral Motifs All Over And 3/4Th Sleeves Purple 30-32'}</p>

                  {/* Price module */}
                  <p className="m-0 pt-1 mb-2">
                    {/* {finalPriceList.discountPrice > 0} */}
                    <span className="finalPrice">
                      {currencyCode || '$'}
                      {convertToFloat(finalPriceList?.taxableAmount || 340, 2)}
                      {mou &&
                      minimumPurchaseUnit &&
                      minimumPurchaseUnit.length > 0 ? (
                        <span className="pricePerUnit">/{minimumPurchaseUnit}</span>
                      ) : (
                        ""
                      )}
                    </span>{" "}
                  </p>
                  <div>
                    {(finalPriceList?.unitPrice > finalPriceList?.finalTotal) ? (
                      <span className="basePrice pr-2">
                        {currencyCode}
                        {convertToFloat(finalPriceList?.unitPrice || 0.0, 2)}
                      </span>
                    ) : (
                        <span className="basePrice pr-2">
                            {currencyCode || '$'}
                            {convertToFloat(finalPriceList?.unitPrice || 500, 2)}
                        </span>
                    )}
                    {finalPriceList?.discountPercentage > 0 ? (
                      <span className="discountPrice">
                        (
                        {convertToFloat(
                          finalPriceList?.discountPercentage || 0.0,
                          2
                        )}
                        %)
                      </span>
                    ) : (
                        <span className="discountPrice">
                            (
                            {convertToFloat(
                            finalPriceList?.discountPercentage || 10,
                            2
                            )}
                            % OFF)
                        </span>
                    )}
                  </div>

                {/* Product cart button Module */}
                  <div>
                    {/* <CartButtons /> */}
                  </div>
                  <div className="d-flex py-2 align-items-center">
                    <div className="col p-0 text-center">
                        <div className="addtoBag" onClick={() => handleMoveToCart(product)}>MOVE TO CART</div>
                    </div>
                    <div className="col-auto pl-2 pr-0">
                        <div className="deleteLogo" onClick={() => handleDeleteProduct(product)}>
                            <img
                                src={DeleteIcon}
                                width="15"
                                height="14"
                                alt="item image"
                            />
                        </div>
                    </div>
                  </div>

                  {/* {!isMobileView && DEFAULT_REVIEW_SUPPORT ? (
                    <div className="ratingSec">
                      {TotalStarRating &&
                      convertToFloat(TotalStarRating, 1) >= DEFAULT_RATING ? (
                        <Rating
                          emptySymbol="fa fa-star-o fa-2x"
                          className="demo"
                          fullSymbol="fa fa-star fa-2x"
                          initialRating={convertToFloat(TotalStarRating, 1)}
                          readonly={true}
                        />
                      ) : (
                        ""
                      )}
                    </div>
                  ) : (
                    ""
                  )} */}
                </div>
              </div>
            </div>
          )}
        </>
      )}

      {/* Similar Product Module */}
      <BottomDrawer open={bottomDrawer} onClose={closeDrawer}>
        <div className="similar_container">
          <div className="col-12 py-3">
            <div className="row border-bottom pb-3 align-items-center">
              <div className="col-6">
                <h5 className="m-0">Similar Items</h5>
              </div>
              <div className="col-6 text-right">
                <img src={CROSS_ICON} width="15px" onClick={closeDrawer} alt=""/>
              </div>
            </div>
          </div>

          <div className="mb-4 slider_btn">
            {similarProduct.length > 0 ? (
              <CustomSlider settings={productListSettings}>
                {similarProduct &&
                  similarProduct.map((product, pListIndex) => (
                    <ProductMobileCard
                      isMobileView={true}
                      key={"plist-" + pListIndex}
                      className="col-12 px-1"
                      {...product}
                      productLoading={productLoading}
                      product={product}
                      isApiCalling={false}
                      similarView={true}
                    />
                  ))}
              </CustomSlider>
            ) : (
              <Wrapper>
                <NoProductsFound similarItem={true} />
              </Wrapper>
            )}
          </div>
        </div>
      </BottomDrawer>

      {/* Notify Model */}
      <Model open={notifyModel} onClose={handleModel}>
        <NotifyModel
          userProfileData={props.userProfileData}
          closeModel={handleModel}
          ProductData={props.product}
        />
      </Model>

      <style jsx>
        {`
          .ratings__sec__container {
            position: absolute;
            top: 10px;
            right: 0px;
            padding: 0px 10px 0 0 !important;
          }

          .webdiscount_price {
            // font-size: 0.9vw;
            color: green;
          }


          .addtoBag{
              border: 1px solid #B6B8CE;
              border-radius: 33px;
              padding: 4px;
          }

          .deleteLogo{
            padding: 0px 3px;
            width: 27px;
            height: 27px;
            border: 1px solid #B6B8CE;
            border-radius: 33px;
            display: flex;
            justify-content: center;
            align-items: center;
          }

          :global(.emptyProduct) {
            height: 50vh !important;
          }

          .similar_container {  
            height: auto;
          }

          .similar_product {
            position: absolute;
            right: 5px;
            top: 15.5em;
            background: #fff;
            padding: 8px 10px;
            border-radius: 50%;
          }

          .itemProduct .itemProductInnerMobile {
            margin: 0px !important;
          }

          .itemProduct .itemProductInnerMobileView {
            margin: 0px !important;
          }


          .star_rating {
            margin-top: -2px;
            margin-left: 3px;
          }

          .ratings__sec {
            color: rgb(0, 0, 0);
            // font-weight: 500;
            padding: 4px 8px;
            background: white;
            border-radius: 12px;
            font-size: 10px;
            box-shadow: 1px 1px 1px rgba(0, 0, 0, 0.1);
          }

          .product_info {
            padding: ${props.similarView
              ? "10px 5px 0 5px !important"
              : "5px 5px 0 5px !important"};
            background: ${WHITE_COLOR};
          }

          .brandName p {
            margin-bottom: 0 !important;
            font-size: 10px;
          }

          .itemProduct {
            padding: 0px 0px 5px;
            // padding-bottom: 5px;
          }

          .product_name {
            font-size: 12px;
            text-transform: capitalize;
            color: ${BLACK_COLOR} !important;
            margin-bottom: 0px;
            // font-weight: 500;
            width: 100%;
            display: -webkit-box;
            -webkit-line-clamp: 1;
            -webkit-box-orient: vertical;
            overflow: hidden;
            text-overflow: ellipsis;
            // height: 37px;
            margin-top: -1px;
          }

          :global(.slider_btn > div > .slick-prev) {
            display: block;
            background: rgb(255, 255, 255);
            border-radius: 50%;
            height: 40px;
            width: 40px;
            right: 5px;
            left: 5px;
          }

          :global(.slider_btn > div > .slick-prev:before) {
            border-bottom: 3px solid;
            border-left: 3px solid;
            -webkit-transform: rotate(45deg);
            -ms-transform: rotate(45deg);
            transform: rotate(45deg);
            left: 15px;
            width: 12px;
            height: 12px;
            position: absolute;
            top: 15px;
            color: rgb(0, 0, 0) !important;
            content: "" !important;
            opacity: inherit !important;
          }

          :global(.slider_btn > div > .slick-next) {
            display: block;
            background: rgb(255, 255, 255);
            border-radius: 50%;
            height: 40px;
            width: 40px;
            right: 5px;
          }

          :global(.slider_btn > div > .slick-next:before) {
            border-bottom: 3px solid;
            border-left: 3px solid;
            -webkit-transform: rotate(-135deg);
            -ms-transform: rotate(-135deg);
            transform: rotate(-135deg);
            right: 18px;
            width: 12px;
            height: 12px;
            position: absolute;
            top: 15px;
            color: rgb(0, 0, 0) !important;
            content: "" !important;
            opacity: inherit !important;
          }

          .addBtn {
            background-color: #fff;
            border-radius: 4px !important;
            color: ${THEME_COLOR};
            padding: 4px 0px !important;
            border: 1px solid ${THEME_COLOR} !important;
            font-size: 12px !important;
            //font-weight: 600;
            display: flex;
            align-items: center;
            justify-content: space-around;
          }

          .cartRowSection {
            height: 25px;
          }

          .addBtnSec .btnContainer img {
            height: 26px;
            padding: 7px;
            margin: auto;
          }

          .itemProductInnerMobile {
            border: 1px solid #f5f3f3 !important;
            box-shadow: none !important;
            padding: 0 !important;
            margin: 0 !important;
          }

          .itemProductInnerMobileView {
            border: 1px solid #f5f3f3 !important;
            box-shadow: none !important;
            padding: 0 !important;
            margin: 0 !important;
            display: flex;
            height: 100%;
            position: relative;
            flex-direction: column;
            justify-content: space-between;
          }

          :global(.slick-slide img) {
            display: inherit;
          }

          .itemProductInnerMobile figure img, .itemProductInnerMobileView figure img {
            max-width: 65%;
          }

          .finalPrice {
            font-size: 13px !important;
            //font-weight: 700;
          }

          @media only screen and (max-width: 600px) {
            .stockCheck {
              position: absolute;
              top: 14vh;
              background: #fff;
              color: red;
              padding: 2px;
              width: 100%;
            }
          }

          @media only screen and (min-width: 600px) and (max-width: 1200px) {
            .stockCheck {
              position: absolute;
              top: 24vh;
              background: #fff;
              color: red;
              padding: 2px;
              width: 100%;
            }
          }

          @media only screen and (min-width: 600px) and (orientation: landscape) {
            .stockCheck {
              position: absolute;
              top: 31vh;
              background: #fff;
              color: red;
              padding: 2px;
              width: 100%;
            }
          }

          .basePrice {
            font-size: 11px !important;
            //font-weight: 600;
            color: #C9CBDD;
            text-decoration: line-through;
          }

          .discountPrice {
            margin-bottom: 10px;
            color: ${THEME_COLOR};
            font-size: 11px !important;
            //font-weight: 600;
          }

          .qty {
            font-size: 18px;
            //font-weight: 600;
          }

          .outOfStock {
            // background-color: rgba(0, 0, 0, 0.1) !important;
          }

          .imageOpacity {
            opacity: 0.2 !important;
          }
        `}
      </style>
    </Wrapper>
  );
};

const mapStateToProps = (state) => {
  return {
    selectedLang: state.selectedLang,
    locale: state.locale,
    menuCategories: state.menuCategories,
    cartProducts: state.cartProducts,
    userProfileData: state.userProfileData,
  };
};

export default connect(mapStateToProps)(ProductSaveLaterCard);
