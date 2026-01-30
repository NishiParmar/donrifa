// Main React COMPONENTS
import React from "react";
import Wrapper from "../../hoc/wrapper";
import _JSXStyle from "styled-jsx/style";
import { connect } from "react-redux";
import FormControl from "@material-ui/core/FormControl";
import MenuItem from "@material-ui/core/MenuItem";
import Router from "next/router";
import { withStyles } from "@material-ui/core";
import Select from "@material-ui/core/Select";
import Radio from "@material-ui/core/Radio";

// Reactstrap Component
import { Table } from "reactstrap";

// Img && Color
import {
  ADD_TO_CART_ICON,
  BLACK_COLOR,
  BebasNeue_REGULAR,
  Close_icon,
  DEFAULT_COUNTRY,
  DISTRIBUTOR_TYPE,
  DULL_RED,
  FAV_PRODUCT,
  FILL_HEART,
  FONT_FAMILY,
  HEART_BORDER,
  PLACE_HOLDER,
  STORE_CATEGORY_ID,
  THEME_COLOR,
  WHITE_COLOR,
} from "../../lib/config";

// Imported Components
import { convertToFloat } from "../../lib/math/convertToFloat";
import { isDiscountedProduct } from "../../lib/product/product";
import { parseStringToHtml } from "../../lib/parsers/html-parser";
import { manageUserCart } from "../../lib/cart/cart-operation";
import { inCartPDP } from "../../lib/cart/inCart";
import { getCartProductUnitPDP } from "../../lib/cart/getCartProductData";
import { getUserType } from "../../lib/user-actions/getUserType";
import { isUserLoggedIn } from "../../lib/user-actions/isUserLoggedIn";
import { getMyIP } from "../../lib/platform/user-platform-data";
import { getCookie } from "../../lib/session";
import { getParameterByName } from "../../lib/url/getQueryParameterValue";
import { addToFavorite, removeFromFavorite } from "../../services/products";
import Authmodals from "../../containers/authmodals/index";
import { SHOW_SNACKBAR } from "../../redux/actions/actionTypes";

const styles = (theme) => ({
  selectEmpty: {
    margin: 0,
    minWidth: 100,
  },
  formControl: {
    margin: 0,
    minWidth: 100,
    fontSize: "12px",
    // width: 70,
    "&:focus": {
      outline: "none",
    },
  },
  selectEmpty: {
    marginTop: 0,
    border: "1px solid #d7d6d6",
    // padding: "15px 20px",
    textAlign: "center",
    height: "48px",
    minWidth: "130px",
    borderRadius: "2px",
    fontSize: "12px",
    fontWeight: 500,
    fontFamily: FONT_FAMILY,
  },
  radioRoot: {
    padding: 0,
  },
});

let sizePayload = {};
class TableWithSelection extends React.Component {
  state = {
    selectedId: 1,
    selectedValue: "",
    cartOpen: false,
    currentProductQty: {},
    currentRadioValue: "",
    isFavouriteLocal: false,
  };

  componentDidMount() {
    const { SizeChartData, ProductData } = this.props;
    // const defaultSelected = 0;
    let defaultSelected = ProductData?.variants && ProductData?.variants.find((item) => item.name == "Sizes")
    let productVasriants =

      defaultSelected &&
      defaultSelected.sizeData &&
      defaultSelected.sizeData.find((unit) => unit.isPrimary == true);
    let setSize = SizeChartData && SizeChartData[0] && SizeChartData[0].size && SizeChartData[0].size.findIndex((items) =>items == productVasriants.size)
    this.radioChange(
      SizeChartData[0].size[setSize],
      setSize,
      false
    );
  }

  componentDidUpdate(prevProps) {
    // when get cart api call that time this will true
    prevProps.cartProducts != this.props.cartProducts
      ? this.checkProductQuntity()
      : "";
  }

  // Select Tabs Module
  handleSizeChange = (sizeId) => {
    this.container.parentElement.scrollTop = 50;
    this.setState({ selectedId: sizeId });
  };

  // Measure Selectr Tab Module
  handleMeasureChange = (sizeId) => {
    this.container.parentElement.scrollTop = 0;
    this.setState({ selectedId: sizeId });
  };

  radioChange = (value, index, calling) => {
    const { SizeChartData } = this.props;

    SizeChartData &&
      SizeChartData.map((data) => {
        if (data.name == "parentProductIds") {
          sizePayload[data.name] = data.size[index];
        } else if (data.name == "childProductIds") {
          sizePayload[data.name] = data.size[index];
        } else if (data.name == "unitIds") {
          sizePayload[data.name] = data.size[index];
        } else if (data.name == "storeIds") {
          sizePayload[data.name] = data.size[index];
        } else if (data.name == "storeCategoryIds") {
          sizePayload[data.name] = data.size[index];
        } else if (data.name == "productName") {
          sizePayload[data.name] = data.size[index];
        } else if (data.name == "basePrice") {
          sizePayload[data.name] = data.size[index];
        }
      });

    this.setState(
      {
        currentRadioValue: value,
      },
      () => {
        if (calling) {
          this.props.handleSizeSelection(
            // value + "size" + index,   // this variable was use for product quick look size selection 
            sizePayload.childProductIds,
            this.props.ProductData
          );
        }
      }
    );

    this.checkProductQuntity();
  };

  // Check that Current Size is in Active cart or not
  checkProductQuntity = () => {
    let productQty = {};
    inCartPDP(sizePayload["childProductIds"], this.props.cartProducts) >= 0
      ? (productQty =
        this.props.cartProducts[
          inCartPDP(sizePayload["childProductIds"], this.props.cartProducts)
        ]?.quantity)
      : {};

    this.setState({
      currentProductQty: productQty,
    });
  };

  // ADD TO CART from button
  addSizeBtn = () => {
    let supplieObj = {
      ...this.props.ProductData.supplier,
      id: sizePayload && sizePayload.storeIds,
    };

    let pdpProdData = {
      ...this.props.ProductData,
      ...supplieObj,
      centralProductId: sizePayload && sizePayload.parentProductIds,
      childProductId: sizePayload && sizePayload.childProductIds,
      storeCategoryId: STORE_CATEGORY_ID,
      unitId: sizePayload && sizePayload.unitIds,
    };

    manageUserCart(
      event,
      0,
      pdpProdData,
      this.props.myCart,
      1,
      this.props.dispatch,
      "PDP"
    );

    if (this.props.isMobile) {
    } else {
      this.props.handlebtnText();
    }
  };

  // Change Quantity Module
  handleQtyChange = (event, product) => {
    let pdpProdData = {
      ...this.props.ProductData,
      childProductId: sizePayload && sizePayload.childProductIds,
      unitId: sizePayload && sizePayload.unitIds,
    };

    if (event.target.value == "remove") {
      manageUserCart(
        null,
        3,
        pdpProdData,
        this.props.myCart,
        0,
        this.props.dispatch
      );
    } else {
      event ? event.preventDefault() : "";
      event ? event.stopPropagation() : "";

      let newQty = event.target.value;
      if (newQty > product.availableQuantity) {
        // this.setState({ exceedQty: true });
      } else {
        manageUserCart(
          null,
          3,
          pdpProdData,
          this.props.myCart,
          newQty,
          this.props.dispatch
        ); // calling function to update the cart for the product\
      }
    }
  };

  // Add to Favourite Module
  handleAddToFavourite = (product) => {
    let { isFavouriteLocal, isFavouriteTouched } = this.state;

    isFavouriteLocal = isFavouriteTouched
      ? isFavouriteLocal
      : product && product.isFavourite;

    if (isUserLoggedIn()) {
      this.setState(
        {
          isFavouriteLocal: !isFavouriteLocal,
          isFavouriteTouched: true,
        },
        async () => {
          let myIp = await getMyIP();

          let favoritePayload = {
            userid: getCookie("uid") || "5d3018c52121e9c0537bb9b5",
            productid: product.childProductId || "",
            ipaddress: myIp,
            latitude: getCookie("lat") ? parseFloat(getCookie("lat")) : "",
            longitude: getCookie("long") ? parseFloat(getCookie("long")) : "",
            cityid: getCookie("ucity"),
            countryid: getCookie("country") || DEFAULT_COUNTRY,
          };

          if (isFavouriteLocal) {
            removeFromFavorite(favoritePayload)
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
            addToFavorite(favoritePayload)
              .then((data) => {
                this.handleWishlistDataLayer();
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

  // Function to open a Model
  handleAuthOpen = () => {
    this.AuthRef.openAuthmodal();
  };

  // Function to close a Model
  handleAuthClose = () => {
    this.AuthRef.closeAuthmodal();
  };

  // manage out of stock
  handleoutStock = (index) => {
    const { SizeChartData } = this.props;
    let outofstock = false;

    SizeChartData && SizeChartData.length > 0
      ? SizeChartData.map((data, dataIndex) => {
        data.name == "outOfStock" ? (outofstock = data.size[index]) : "";
      })
      : "";

    return outofstock;
  };

  render() {
    const {
      classes,
      SizeChartData,
      ProductData,
      isMobile,
      onCloseChart,
      handleCart,
      cartProducts,
      userProfileData,
      isFavouriteFromPdp,
      isFavourite
    } = this.props;
    const { selectedId, currentProductQty, currentRadioValue } = this.state;

    let { isFavouriteLocal, isFavouriteTouched } = this.state;

    // isFavouriteLocal = isFavourite;
    isFavouriteLocal = isFavouriteTouched
      ? isFavouriteLocal
      : ProductData && ProductData.isFavourite;

    let isDistributor = getUserType(userProfileData) == DISTRIBUTOR_TYPE;

    let currentProductQtyUnit = getCartProductUnitPDP(
      cartProducts,
      isDistributor,
      ProductData
    );

    let minQty =
      ProductData && ProductData.mouData && ProductData.mouData.mouQty
        ? ProductData.mouData.mouQty
        : 1;

    const cartQtyDropDown = (
      <FormControl className={classes.formControl}>
        <Select
          value={currentProductQty.value}
          onChange={(event) => this.handleQtyChange(event, ProductData)}
          displayEmpty
          name="Product"
          className={classes.selectEmpty}
        >
          {ProductData && ProductData.maxQuantity
            ? ProductData.maxQuantity.map((cartQty, cartIndex) =>
              cartIndex + 1 >= minQty ? (
                <MenuItem value={cartQty}>
                  {cartQty} {currentProductQtyUnit}
                </MenuItem>
              ) : (
                ""
              )
            )
            : ""}
          <MenuItem
            value="remove"
            style={{ background: DULL_RED, color: WHITE_COLOR }}
            key={"cart-qty-desk-remove"}
          >
            Remove
          </MenuItem>{" "}
          : ''
        </Select>
      </FormControl>
    );

    return (
      <Wrapper>
        {/* Header Module */}
        <div
          className="sizechart_container"
          ref={(el) => (this.container = el)}
        >
          {/* Header Module */}
          {isMobile ? (
            <div className="col-12 py-3 chart_header">
              <div className="row">
                <div className="col-2 align-self-center">
                  <img
                    src={Close_icon}
                    onClick={onCloseChart}
                    width="15px"
                    style={{ cursor: "pointer" }}
                    alt=""
                  />
                </div>

                <div className="col-8 text-center">
                  <p className="mobileCommaneaderText">Size guide</p>
                </div>
              </div>
            </div>
          ) : (
            <div className="col-12 py-3 chart_header d-flex align-items-center">
              <img
                src={Close_icon}
                onClick={onCloseChart}
                width="15px"
                style={{ cursor: "pointer" }}
                alt=""
              />
              <p>Size guide</p>
            </div>
          )}

          {/* Product Details Module */}
          {/* <div className="sticky_drawer"> */}
          <div className="col-12">
            <div className="row m-0 pb-3 my-3 border-bottom">
              <div className={isMobile ? "col-4 pl-0" : "productImg"}>
                <img
                  src={
                    ProductData && ProductData.images && ProductData.images[0]
                      ? ProductData.images[0].extraLarge ||
                      ProductData.images[0].large ||
                      ProductData.images[0].medium ||
                      ProductData.images[0].small
                      : ""
                  }
                  onError={(e) => {
                    e.target.onerror = null;
                    e.target.src = PLACE_HOLDER;
                  }}
                  style={{
                    objectFit: "contain",
                    height: "130px",
                    width: "100%",
                  }}
                  alt=""
                />
              </div>
              <div className={isMobile ? "col-8 p-0" : "col-9 productDesc"}>
                <p className="m-0 product_name">
                  {sizePayload && sizePayload.productName
                    ? sizePayload.productName
                    : ProductData && ProductData.productName}
                </p>
                <div className="col-auto pl-0">
                  <p className="m-0 storename">Sold By:
                      <span> {ProductData.supplier.supplierName} </span>
                  </p>
                </div>

                {ProductData &&
                  ProductData.linkedVariant &&
                  ProductData.linkedVariant.length > 0
                  ? ProductData.linkedVariant.map(
                    (attribute, attributeIndex) => (
                      <div
                        className="row py-1"
                        key={"inner-attr-" + attributeIndex}
                      >
                        
                        <div className="col-auto pr-0">
                          <p className="m-0 att_name">
                            {attribute.keyName} : {attribute.name}
                          </p>
                        </div>
                        {/* <div className="col-auto pl-1">
                          <p className="m-0 att_name">{attribute.name}</p>
                        </div> */}
                      </div>
                    )
                  )
                  : " "}

                <p className="m-0">
                  {/* Product Main Price */}
                  <span className="product_price">
                    {ProductData && ProductData.currency}{" "}
                    {sizePayload && sizePayload.basePrice
                      ? convertToFloat(
                        sizePayload && sizePayload.basePrice
                          ? ProductData.finalPriceList.finalPrice
                          : 0.0,
                        2
                      )
                      : convertToFloat(
                        ProductData && ProductData.finalPriceList
                          ? ProductData.finalPriceList.finalPrice
                          : 0.0,
                        2
                      )}
                  </span>

                  {/* Product Base Price */}
                  {isDiscountedProduct(ProductData, "PDP") ? (
                    <span className="mx-2 productbase_price">
                      {ProductData && ProductData.currency}{" "}
                      {convertToFloat(
                        ProductData && ProductData.finalPriceList
                          ? ProductData.finalPriceList.basePrice
                          : 0.0,
                        2
                      )}
                    </span>
                  ) : (
                    ""
                  )}

                  {/* Product Discount Price */}
                  {ProductData &&
                    ProductData.finalPriceList &&
                    ProductData.finalPriceList.discountPercentage ? (
                    <span className="productdisc_price">
                      (
                      {ProductData &&
                        ProductData.finalPriceList &&
                        ProductData.finalPriceList
                        ? ProductData.finalPriceList.discountPercentage
                        : ""}
                      {"% Off"})
                    </span>
                  ) : isDiscountedProduct(ProductData, "PDP") ? (
                    <span className="productdisc_price">
                      ({ProductData && ProductData.currency}{" "}
                      {convertToFloat(
                        ProductData && ProductData.finalPriceList
                          ? ProductData.finalPriceList.discountPrice
                          : 0.0,
                        2
                      )}{" "} OFF
                      )
                    </span>
                  ) : (
                    ""
                  )}
                </p>
              </div>
            </div>
          </div>

          {/* Chart Tabs Module */}
          <div className="col-12 mb-4 px-0 sticky_drawer">
            <div className="row m-0 chart_tab">
              <div
                className="col-6 text-center"
                onClick={this.handleMeasureChange.bind(this, 1)}
              >
                <div
                  className={
                    selectedId == 1 ? "active_chart" : "Inactive_chart"
                  }
                >
                  <a
                    href="#sizechart"
                    className={
                      selectedId == 1 ? "measure_active" : "measure_inactive"
                    }
                  >
                    Size Chart
                  </a>
                </div>
              </div>

              <div className="col-6 text-center border-left">
                <div
                  className={
                    selectedId == 2 ? "active_chart" : "Inactive_chart"
                  }
                  onClick={this.handleSizeChange.bind(this, 2)}
                >
                  <a
                    href="#measure"
                    className={
                      selectedId == 2 ? "measure_active" : "measure_inactive"
                    }
                  >
                    How to Measure
                  </a>
                </div>
              </div>
            </div>
          </div>
          {/* </div> */}

          {/* Table Module */}
          <div className="col-12" id="sizechart">
            <div className="table-responsive">
              <Table bordered className="table-striped">
                <thead>
                  <tr className="align-items-center">
                    <th className="ProductName">{/* Select Size */}</th>
                    {SizeChartData && SizeChartData.length > 0
                      ? SizeChartData.map((data, index) => (
                        <Wrapper key={index}>
                          {data.name == "parentProductIds" ||
                            data.name == "childProductIds" ||
                            data.name == "unitIds" ||
                            data.name == "storeIds" ||
                            data.name == "outOfStock" ||
                            data.name == "selectedSizes" ||
                            data.name == "storeCategoryIds" ||
                            data.name == "finalPrice" ||
                            data.name == "basePrice" ||
                            data.name == "discountPrice" ||
                            data.name == "isFavourite" ||
                            data.name == "productName" ||
                            data.name == "discountValue" ? (
                            ""
                          ) : (
                            <th className="ProductName">{data.name}</th>
                          )}
                        </Wrapper>
                      ))
                      : ""}
                  </tr>
                </thead>

                {SizeChartData &&
                  SizeChartData.length &&
                  SizeChartData[0].size.map((res, resIndex) => (
                    <tr className="align-items-center">
                      <td className="text-cente sizeOption">
                        {/* <input
                          onChange={(event) =>
                            this.radioChange(event.target.value, resIndex)
                          }
                          value={res}
                          checked={
                            res == this.state.currentRadioValue ? true : false
                          }
                          disabled={this.handleoutStock(resIndex) ? true : ""}
                          className="sizeRadioBtn"
                        /> */}
                        <Radio
                          onChange={(event) =>
                            this.radioChange(event.target.value, resIndex, true)
                          }
                          value={res}
                          checked={
                            res == this.state.currentRadioValue ? true : false
                          }
                          disabled={this.handleoutStock(resIndex) ? true : ""}
                          classes={{
                            root: classes.radioRoot,
                          }}
                        />
                      </td>
                      {SizeChartData && SizeChartData.length > 0
                        ? SizeChartData.map((data, dataIndex) =>
                          data.name == "parentProductIds" ||
                            data.name == "childProductIds" ||
                            data.name == "unitIds" ||
                            data.name == "storeIds" ||
                            data.name == "outOfStock" ||
                            data.name == "selectedSizes" ||
                            data.name == "storeCategoryIds" ||
                            data.name == "finalPrice" ||
                            data.name == "basePrice" ||
                            data.name == "discountPrice" ||
                            data.name == "isFavourite" ||
                            data.name == "productName" ||
                            data.name == "discountValue" ? (
                            ""
                          ) : (
                            <td
                              className={
                                this.handleoutStock(resIndex)
                                  ? "out_stockproduct"
                                  : "selected_size"
                              }
                            >
                              {data.size[resIndex]}
                            </td>
                          )
                        )
                        : ""}
                    </tr>
                  ))}
              </Table>
            </div>
          </div>

          <div className="empty_space" />

          <div className="mt-4" id="measure">
            {ProductData && ProductData.sizeChartDescription == "" ? (
              ""
            ) : (
              <div className="text-center py-3 measure_container px-3">
                {parseStringToHtml(
                  ProductData && ProductData.sizeChartDescription
                )}
              </div>
            )}
          </div>
        </div>

        {/* btn Module */}
        <div className="add_cart row">
          {this.props.isMobile
            ? ""
            : currentProductQty &&
            currentProductQty?.value > 0 && (
              <div className="col-auto pr-0 dropDown">{cartQtyDropDown}</div>
            )}
          <div
            className={
              this.props.isMobile ? "col-6 text-center" : "col pr-2 text-center"
            }
          >
            <button
              className="size_btn"
              onClick={
                currentProductQty?.value > 0
                  ? () => Router.push("/cart")
                  : this.addSizeBtn // item ADD TO CART
              }
            >
              <img src={ADD_TO_CART_ICON} height="16px" className="mr-2" alt=""/>
              {currentProductQty?.value > 0 ? "Go To Cart" : "ADD TO CART"}
            </button>
          </div>
          <div className="col-6 pl-2">
            {isFavouriteFromPdp ? (
              <button
                onClick={() => this.props.addToFavorite(this.props.ProductData)}
                className={`${this.props.isFavourite ? "wishListBtnActive" : "wishListBtn"
                  }`}
              >
                  {this.props.isFavourite ? (
                    <img
                      src={FILL_HEART}
                      className="mr-2"
                      alt=""
                    />
                  ) : (
                    <img
                      src={FAV_PRODUCT}
                      className="mr-2"
                      alt=""
                    />
                  )}
                WishList
              </button>
            ) : (
              <button
                onClick={() => this.handleAddToFavourite(this.props.ProductData)}
                className={`${isFavouriteLocal ? "wishListBtnActive" : "wishListBtn"
                  }`}
              >
                  {isFavouriteLocal ? (
                    <img
                      src={FILL_HEART}
                      className="mr-2"
                      alt=""
                    />
                  ) : (
                    <img
                      src={FAV_PRODUCT}
                      className="mr-2"
                      alt=""
                    />
                  )}
                WishList
              </button>
            )}
          </div>
        </div>
        <Authmodals onRef={(ref) => (this.AuthRef = ref)} />

        <style jsx>{`
        .productImg{
          width: 20%;
        }
        .productDesc{
          width: 80%;
        }
          #sizechart td,
          #sizechart th {
            text-align: center;
          }
          .sizechart_container {
            width: ${this.props.isMobile ? "100vw" : "650px"};
            height: 150vh;
          }
          .sizeRadioBtn:checked:after {
            color: ${THEME_COLOR};
            background-color: red;
          }
          :global(.MuiRadio-colorSecondary.Mui-checked) {
            color: ${THEME_COLOR} !important;
          }
          .wishListBtnActive {
            background: #fff;
            color: ${THEME_COLOR};
            border: 1px solid ${THEME_COLOR};
            box-shadow: none;
            border-radius: 4px;
            font-size: 14px;
            width: 100%;
            height: 45px;
          }
          .wishListBtn {
            background: #fff;
            color: #242a4b;
            border: 1px solid #242a4b;
            box-shadow: none;
            border-radius: 4px;
            font-size: 14px;
            width: 100%;
            height: 45px;
          }

          .sizeOption {
            min-width: 45px;
            max-width: 28px;
          }
          :global(.dropDown .MuiInputBase-root:after, .dropDown
              .MuiInputBase-root:before, .dropDown
              .MuiInputBase-root:hover:before) {
            border-bottom: none !important;
          }
          :global(.dropDown .MuiInputBase-root) {
            border-radius: 30px;
          }
          .add_cart {
            position: fixed;
            bottom: 0;
            background: #fff;
            padding: 10px 0;
            width: ${this.props.isMobile ? "100%" : "650px"};
            margin: 0;
            box-shadow: 0 0 20px 0 #ebebf1;
          }

          :global(.measure_container > p) {
            margin-bottom: 2rem !important;
          }

          .out_stockproduct {
            text-decoration: line-through;
            color: #c2c2c2;
          }

          .att_name {
            font-size: 12px;
            text-transform: capitalize;
            color: #b6b8ce;
          }

          .size_btn {
            background: ${THEME_COLOR};
            color: ${BLACK_COLOR};
            height: 45px;
            border: none;
            padding: 0 10px;
            width: 100%;
            font-size: 14px;
            border-radius: 4px;
          }

          .empty_space {
            padding: 5px 0;
            width: 100%;
            background-color: #f5f5f6;
          }

          .sticky_drawer {
            position: sticky;
            top: 50px;
            background: ${WHITE_COLOR};
            z-index: 99;
          }

          .active_chart {
            font-size: 16px;
            color: ${THEME_COLOR};
            border-bottom: 1px solid ${THEME_COLOR};
            padding-bottom: 10px;
            cursor: pointer;
            padding-top: 10px;
          }

          .measure_active {
            font-size: 16px;
            color: ${THEME_COLOR};
            padding-bottom: 10px;
            cursor: pointer;
            text-decoration: none;
          }

          .measure_inactive {
            font-size: 16px;
            color: ${BLACK_COLOR};
            padding-bottom: 10px;
            cursor: pointer;
            text-decoration: none;
          }

          .Inactive_chart {
            font-size: 16px;
            color: ${BLACK_COLOR};
            border-bottom: 1px solid rgb(227 226 226);
            padding-bottom: 10px;
            cursor: pointer;
            padding-top: 10px;
          }

          :global(.product_price) {
            color: ${BLACK_COLOR};
            font-size: 16px;
            //font-weight: 600;
          }

          :global(.productbase_price) {
            color: #777;
            font-size: 16px;
            text-decoration: line-through;
            // font-weight: 500;
          }

          .chart_header {
            position: sticky;
            top: 0;
            z-index: 9999;
            background: ${WHITE_COLOR};
          }

          .chart_header p {
            font-size: 18px;
            //font-weight: 600;
            padding: 0 10px;
            margin: 0;
          }

          :global(.product_name) {
            font-size: 14px;
          }

          :global(.productdisc_price) {
            color: green;
            font-size: 13px;
            // font-weight: 500;
          }
          .storename {
            font-size: 11px !important;
            text-transform: capitalize;
            color:#B6B8CE !important;
          }
          .storename span{
            color:${THEME_COLOR};
            font-size: 11px !important;
          }
        `}</style>
      </Wrapper>
    );
  }
}

const mapStateToProps = (state) => {
  return {
    myCart: state.myCart,
    cartProducts: state.cartProducts,
    userProfileData: state.userProfileData,
  };
};

export default connect(
  mapStateToProps,
  null
)(withStyles(styles)(TableWithSelection));
