import React from "react";
import _JSXStyle from "styled-jsx/style";
import Router from "next/router";
import { connect } from "react-redux";

// Content Components
import Context from "../../../../context/context";
import Wrapper from "../../../../hoc/wrapper";

// Material-UI Components
import { withStyles } from "@material-ui/core/styles";
import {
  RadioGroup,
  FormControl,
  FormControlLabel,
  Radio,
  Box,
} from "@material-ui/core";
import CircularProgress from "@material-ui/core/CircularProgress";

// Imported Components
import BottomDrawer from "../../../../components/Drawer/bottom-drawer";
import ConfirmationDialog from "../../../../containers/dialogs/confirmation-dialogs";
import EmptyWishListMobile from "../../../../containers/empty-screens/empty-wishlist-mobile";
import StaticMobileHeader from "../../../../containers/header/static-mobile-header";

// Assect && Color
import {
  THEME_COLOR,
  WHITE_COLOR,
  CROSS,
  Delete,
  FILTER_WISHLIST,
  RIGHTARROW,
  PLACE_HOLDER2,
} from "../../../../lib/config";

// Services Components
import { convertToFloat } from "../../../../lib/math/convertToFloat";
import { getMyIP } from "../../../../lib/platform/user-platform-data";
import { getCookie } from "../../../../lib/session";
import { removeFromFavorite } from "../../../../services/products";
import { getfilterWishlist, getWishlist } from "../../../../services/wishlist";

const styles = (theme) => ({
  radioRoot: {
    width: "2px !important",
    height: "2px !important",
    margin: "10px",
  },
  checked: {
    color: `${THEME_COLOR} !important`,
  },
  label: {
    fontSize: "10px",
    width: "100%",
  },
  formControl: {
    width: "100%",
  },
  labelRoot: {
    padding: "5px 0",
    borderBottom: `2px dotted #f8f8f8`,
    margin: 0,
  },
});

class WishlistMobile extends React.Component {
  state = {
    Filter: false,
    page: 1,
    loading: true,
  };

  componentDidMount() {
    this.handleWishList(); // Wishlist API Call
  }

  handleWishList = () => {
    getWishlist(1)
      .then((data) => {
        this.setState({
          wishListProducts: data && data.data && data.data.data,
          loading: false,
        });
      })
      .catch(() => {
        this.setState({ wishListProducts: [], loading: false });
      });
  };

  // to go back Drawer
  handleGoBack = () => {
    this.props.onClose("Wishlist");
  };

  // Drawer Open Function
  handleFilter = () => {
    this.setState({ Filter: !this.state.Filter });
  };

  closeConfirmationDialog = () => {
    this.wishListRef.closemodal();
  };

  // Search text API Call
  handleTextChange = (event) => {
    const usertext = event.target.value;
    getfilterWishlist(usertext, 0)
      .then((data) => {
        this.setState({ filteredProducts: data.data.data });
      })
      .catch((err) => {
        this.setState({ filteredProducts: [] });
      });
  };

  // Radio Buton Click API Call
  handleChange = (event) => {
    this.setState({ selectedvalue: event.target.value });
    getfilterWishlist("", event.target.value).then((data) => {
      this.setState({ filteredProducts: data.data.data }, () => {
        this.handleFilter();
      });
    });
  };

  // Function to open wishlist confirmation dialog
  handleRemoveFromWishlist = (data) => {
    this.setState({ productToRemove: data }, () => {
      this.wishListRef.openmodal();
    });
  };

  // remove Product API Call
  removeFromWishlist = async () => {
    let { productToRemove } = this.state;
    let myIp = await getMyIP();

    let favoritePayload = {
      userid: getCookie("uid") || "5d3018c52121e9c0537bb9b5",
      productid: productToRemove.childProductId || "",
      ipaddress: myIp,
      latitude: getCookie("lat") ? parseFloat(getCookie("lat")) : "",
      longitude: getCookie("long") ? parseFloat(getCookie("long")) : "",
      cityid: "",
      countryid: "",
    };

    removeFromFavorite(favoritePayload)
      .then((data) => {
        this.handleWishList();
        this.closeConfirmationDialog();
      })
      .catch((err) => {
        this.closeConfirmationDialog();
      });
  };

  handleRoutetoPdp = (item) => {
    let productName = item.productName.replace(/[, /]+/g, "-").trim();

    Router.push(
      `/product/${productName}?pid=${item.childProductId}&cpid=${item.childProductId}`
    );
  };

  render() {
    const { classes , locale} = this.props;
    const { filteredProducts, loading, wishListProducts } = this.state;

    let productData = filteredProducts || wishListProducts;

    return (
      <Context.Consumer>
        {(context) => {
          return (
            <Wrapper>
              <div className="card_content" style={{ marginTop: "70px" }}>
                {/* Header Module */}
                <StaticMobileHeader
                  HeaderName={locale?.WishList}
                  onClose={this.handleGoBack}
                  img={RIGHTARROW}
                />

                {/* Filter Module */}
                <div className="py-3 col-12 text-right">
                  <div className="row">
                    <div className="col-10 pr-0 input_wishlist">
                      <input
                        type="search"
                        placeholder={locale?.SearchProduct}
                        onChange={(event) => this.handleTextChange(event)}
                      />
                    </div>
                    <div className="col-2 pl-0">
                      <img
                        src={FILTER_WISHLIST}
                        onClick={this.handleFilter}
                        className="filter_wishlist"
                        alt=""
                      />
                    </div>
                  </div>
                </div>

                {/* Body Module */}
                {loading ? (
                  <div
                    className="col-12 d-flex justify-content-center align-items-center bg"
                    style={{ height: "80vh", zIndex: "998" }}
                  >
                    <CircularProgress />
                  </div>
                ) : productData &&
                  productData.data &&
                  productData.data.length > 0 ? (
                  productData.data.map((data, index) => (
                    <div key={index} className="py-3 m-0 row border-bottom">
                      <div
                        className="col-auto text-center"
                        onClick={() => this.handleRoutetoPdp(data)}
                      >
                        <img
                          src={
                            data && data.images && data.images[0]
                              ? data.images[0].extraLarge ||
                                data.images[0].large ||
                                data.images[0].medium ||
                                data.images[0].small
                              : ""
                          }
                          onError={(e) => {
                            e.target.onerror = null;
                            e.target.src = PLACE_HOLDER2;
                          }}
                          width="75px"
                          height="75px"
                          style={{ objectFit: "contain" }}
                          alt=""
                        />
                      </div>
                      <div
                        className="col-7 p-0"
                        onClick={() => this.handleRoutetoPdp(data)}
                      >
                        <p className="m-0 pro_name">{data.productName}</p>
                        {convertToFloat(data.finalPriceList.discountPrice, 2) >
                        0 ? (
                          <p className="m-0 old_price">
                            {data.currencySymbol}{" "}
                            {convertToFloat(data.finalPriceList.basePrice, 2)}
                          </p>
                        ) : (
                          ""
                        )}
                        <p className="m-0 new_price">
                          {data.currencySymbol}{" "}
                          {convertToFloat(data.finalPriceList.finalPrice, 2)}
                        </p>
                      </div>

                      <div
                        className="col-1 text-center p-0"
                        onClick={this.handleRemoveFromWishlist.bind(this, data)}
                      >
                        <img src={Delete} className="delete_pro" alt=""/>
                      </div>
                    </div>
                  ))
                ) : (
                  <div className="no_wishlist">
                    <EmptyWishListMobile productData={productData} locale={locale}/>
                  </div>
                )}
              </div>

              {/* Filter Bottom Drawer */}
              <BottomDrawer
                onClose={this.handleFilter}
                onOpen={this.handleFilter}
                open={this.state.Filter}
              >
                <div className="col-12 filter_wishlist">
                  <div className="m-0 py-3 row border-bottom">
                    <div className="p-0 col-10">
                      <p className="m-0 sort_title">{locale?.Sortby}</p>
                    </div>
                    <div
                      className="pr-2 col-2 text-right"
                      onClick={this.handleFilter}
                    >
                      <img src={CROSS} alt=""/>
                    </div>
                  </div>
                  <FormControl
                    classes={{ root: classes.formControl }}
                    component="fieldset"
                  >
                    <RadioGroup
                      name="Cards"
                      value={this.state.selectedvalue}
                      onChange={this.handleChange}
                    >
                      <FormControlLabel
                        labelPlacement="start"
                        classes={{
                          root: classes.labelRoot,
                          label: classes.label,
                        }}
                        value="0"
                        control={
                          <Radio
                            classes={{
                              root: classes.radioRoot,
                              checked: classes.checked,
                            }}
                          />
                        }
                        label={<p className="m-0 filter_title">{locale?.popularFilter}</p>}
                      />

                      <FormControlLabel
                        labelPlacement="start"
                        classes={{
                          root: classes.labelRoot,
                          label: classes.label,
                        }}
                        value="1"
                        control={
                          <Radio
                            classes={{
                              root: classes.radioRoot,
                              checked: classes.checked,
                            }}
                          />
                        }
                        label={
                          <p className="m-0 filter_title">
                            {locale?.priceLowToHigh}
                          </p>
                        }
                      />

                      <FormControlLabel
                        labelPlacement="start"
                        classes={{
                          root: classes.labelRoot,
                          label: classes.label,
                        }}
                        value="2"
                        control={
                          <Radio
                            classes={{
                              root: classes.radioRoot,
                              checked: classes.checked,
                            }}
                          />
                        }
                        label={
                          <p className="m-0 filter_title">
                            {locale?.priceHighToLow}
                          </p>
                        }
                      />
                    </RadioGroup>
                  </FormControl>
                </div>
              </BottomDrawer>

              {/* Remove from wishlist confirmation dialog */}
              <ConfirmationDialog
                onRef={(ref) => (this.wishListRef = ref)}
                title={locale?.RemoveProductMsg}
                message={
                  locale?.RemoveProfuctConfirmation
                }
                onConfirmation={this.removeFromWishlist}
                onCancellation={this.closeConfirmationDialog}
                confirmButtonText={locale?.Remove}
              />

              <style jsx>{`
                .card_content {
                  width: 100vw;
                  height: 100vh;
                }

                .filter_wishlist {
                  padding: 10px;
                  border-radius: 7px;
                  border: 1px solid rgb(209, 209, 209);
                  background: #f5f5f5;
                }

                :global(.Continue_btn > div > div > button) {
                  background: ${THEME_COLOR};
                  color: #2F2F2F;
                  width: 92%;
                  position: fixed;
                  bottom: 15px;
                }

                .sort_title {
                  font-size: 18px;
                  // font-weight: 500;
                }

                :global(.Product_detailheader > div) {
                  padding-left: 5px;
                }

                .no_wishlist {
                  display: flex;
                  align-items: center;
                  justify-content: center;
                  height: 80vh;
                }

                .input_wishlist input {
                  background: #f5f5f5;
                  border: 1px solid #d1d1d1;
                  height: 42px;
                  width: 100%;
                  border-radius: 7px;
                  padding: 0 10px;
                }

                .input_wishlist input:focus {
                  outline: none;
                }

                .filter {
                  font-size: 24px;
                  border: 1px solid #919191;
                  padding: 7px 12px;
                  border-radius: 4px;
                }

                :global(.filter_title) {
                  font-size: 15px;
                }

                .pro_name {
                  font-size: 14px;
                  // font-weight: 500;
                  overflow: hidden;
                  display: -webkit-box;
                  -webkit-line-clamp: 2;
                  -webkit-box-orient: vertical;
                  margin-bottom: 5px !important;
                }

                .old_price {
                  font-size: 11px;
                  color: #7a7a7a;
                  text-decoration: line-through;
                }

                .new_price {
                  font-size: 15px;
                  //font-weight: 600;
                }

                .delete_pro {
                  position: absolute;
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
  };
};

export default connect(mapStateToProps)(withStyles(styles)(WishlistMobile));
