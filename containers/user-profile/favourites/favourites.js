import React from "react";
import _JSXStyle from "styled-jsx/style";

// Content Components
import Context from "../../../context/context";
import Wrapper from "../../../hoc/wrapper";
import CircularProgress from "@material-ui/core/CircularProgress";
// Material-UI Components
import { withStyles } from "@material-ui/core/styles";

// Redux Components
import { connect } from "react-redux";

// Imported Components
import ProfileHeader from "../../../components/profile-header/ProfileHeader";
import InputBox from "../../../components/input-box/input-box";
import ProductGrid from "../../../containers/product-grid/product-grid";
import ConfirmationDialog from "../../../containers/dialogs/confirmation-dialogs";
import { attachListener, removeListener } from "../../../lib/eventManagement";
import { SCROLL, RESIZE, CLICK } from "../../../listeners/listener";
import { getfilterWishlist, getWishlist } from "../../../services/wishlist";
import SelectInput from "../../../components/selectInput/selectInput";
import { removeFromFavorite } from "../../../services/products";
import {
  detectBottomTouch,
  detectElementBottomTouch,
} from "../../../lib/scroll/scroll-actions";
import EmptyWishList from "../../empty-screens/empty-wishlist";
import Head from "next/head";
// Images
import {
  Search,
  YelloW_Color,
  GREY_VARIANT_5,
  BG_LightGREY_COLOR,
  GREY_VARIANT_1,
  GREY_VARIANT_2,
  NoFavroduct,
  NoFavroduct_VAR_1,
  WHITE_COLOR,
  CROSS_ICON,
  SEARCH,
  CROSS,
} from "../../../lib/config";
import { getMyIP } from "../../../lib/platform/user-platform-data";
import { getCookie } from "../../../lib/session";
import { getSimilarProduct } from "../../../services/similar-product";
import { Drawer } from "@material-ui/core";
import { SHOW_SNACKBAR } from "../../../redux/actions/actionTypes";

const styles = () => ({});

const shortingOption = [
  {
    value: 0,
    label: 'Popularity'
  },
  {
    value: 1,
    label: 'Low to High'
  },
  {
    value: 2,
    label: 'High to Low'
  }
]
let snackbarConfig = {
  vertical: "bottom",
  horizontal: "center",
  message: "Something went wrong while updating your wishlist.",
  variant: "error",
  timeout: 2000,
};

class Favourites extends React.Component {
  constructor(props) {
    super(props);
    this.state = {
      wishListPage: false,
      openfilterlist: false,
      dropdownOpen: false,
      page: 1,
      wishLoader: true
    };
  }

  componentDidMount() {
    this.setState({
      wishListPage: true,
    });

    // attach event listeners
    attachListener(window, SCROLL, this.handleScroll);
    this.handleWishList(); // Wishlist API Call
  }
  handleSimilarProduct = (parentProductId) => {
    this.setState({
      loading: true,
      SelectedparentProductId: parentProductId,
    });

  
    getSimilarProduct(parentProductId)
      .then((data) => {
        this.setState({
          productDrawer: !this.state.productDrawer,
          similarProduct:
            data && data.data && data.data.products ? data.data.products : [],
          loading: false,
        });
      })
      .catch((err) => {
        this.setState({
          productDrawer: !this.state.productDrawer,
          similarProduct: [],
          loading: false,
        });
      });
  };

  // Function for the Wishlist API Call
  handleWishList = () => {
    getWishlist(this.state.page)
      .then((data) => {
        this.setState({
          wishListProducts: data && data.data && data.data.data,
          wishLoader: false
        });
      })
      .catch(() => {
        this.setState({ wishListProducts: [], wishLoader: false });
      });
  };

  // Wishlist API Call Filter for Select Store Category
  handleFilterCategory = (value) => {
    getWishlistCategory(value)
      .then((data) => {
        this.setState({
          wishListProducts: data && data.data && data.data.data,
        });
      })
      .catch(() => {
        this.setState({ wishListProducts: [] });
      });
  };

  // remove resources in this life cycle
  componentWillUnmount = () => {
    removeListener(window, SCROLL, this.handleScroll);
  };

  handleScroll = () => {
    const windowHeight =
      "innerHeight" in window
        ? window.innerHeight
        : document.documentElement.offsetHeight;
    const body = document.body;
    const html = document.documentElement;
    const docHeight = Math.max(
      body.scrollHeight,
      body.offsetHeight,
      html.clientHeight,
      html.scrollHeight,
      html.offsetHeight
    );
    const windowBottom = windowHeight + window.pageYOffset;
    if (windowBottom >= docHeight) {
      this.getMoreSections();
    } else {
    }
  };

  // Toggle Dropdown Module
  toggle = () => {
    this.setState({
      dropdownOpen: !this.state.dropdownOpen,
    });
  };

  // Open Filter Module
  handleFilterList = () => {
    this.setState({
      openfilterlist: !this.state.openfilterlist,
    });
  };

  // Sorting API Call
  handleSorting = (e) => {
    getfilterWishlist("", e.value).then((data) => {
      this.setState({ filteredProducts: data.data.data });
    });
  };

  // Search text API Call
  handleTextChange = (event) => {
    const usertext = event.target.value;
    this.setState({
      searchWishlistProduct:usertext
    })
    getfilterWishlist(usertext, 0).then((data) => {
      this.setState({ filteredProducts: data.data.data });
    });
  };

 handleFilterClear=()=>{
  this.setState({
    searchWishlistProduct:"",
    filteredProducts: null,
  }, () => {
    this.handleWishList(); // Wishlist API Call
  });
}

  // Function to open wishlist confirmation dialog
  handleRemoveFromWishlist = (data) => {
    this.setState({ productToRemove: data }, () => {
      this.wishListRef.openmodal();
    });
  };

  closeConfirmationDialog = () => {
    this.wishListRef.closemodal();
  };

  

  // Remove from Wishlist API Call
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
        this.handleWishList(); // get the updated wishlist from API
        this.closeConfirmationDialog();
        this.props.dispatch({
          type:SHOW_SNACKBAR,
          data:{
            message: "Wishlist updated successfully",
            variant: "success",
            timeout: 3000,
            horizontal: "left",
            vertical: "bottom",
            open:true,
          }
          
        });
      })
      .catch((err) => {
        this.closeConfirmationDialog();
      });
  };
  closeDrawer = () => {
    this.setState({
      productDrawer: false,
    });
  };

  // Filter for Select Category Module
  handleCategory = (e) => {
    this.setState(
      {
        selectedCategory: e.target.value,
      },
      () => {
        this.state.selectedCategory == "nodata"
          ? this.handleWishList()
          : this.handleFilterCategory(this.state.selectedCategory);
      }
    );
  };

  // On Scroll Wishlist API Call
  getMoreSections = () => {
    this.setState(
      {
        page: this.state.page + 1,
      },
      () => {
        getWishlist(this.state.page)
          .then((data) => {
            this.setState({
              wishListProducts: [
                ...this.state.wishListProducts,
                ...(data && data.data && data.data.data),
              ],
              wishLoader: false
            });
          })
          .catch((err) => { this.setState({ wishLoader: false }) });
      }
    );
  };

  render() {
    const { filteredProducts, wishListProducts } = this.state;

    let productData = filteredProducts || wishListProducts;
    let isProductAvailable =
      productData && productData.data && productData.data.length > 0;

    return (
      <Context.Consumer>
        {(context) => {
          return (

            <Wrapper>
              <Head>
                <link
                  rel="stylesheet"
                  type="text/css"
                  charSet="UTF-8"
                  href="https://cdnjs.cloudflare.com/ajax/libs/slick-carousel/1.6.0/slick.min.css"
                />

                <link
                  rel="stylesheet"
                  type="text/css"
                  href="https://cdnjs.cloudflare.com/ajax/libs/slick-carousel/1.6.0/slick-theme.min.css"
                />
              </Head>
              {this.state.wishListPage && !this.state.wishLoader ? (
                <div className="WishlistDetails">
                  <div className="row px-3 py-3">
                    <div className="col-6">
                      {/* <ProfileHeader name={context.locale.WishList} /> */}
                    </div>

                    <div className="col-6 d-flex justify-content-end">
                      {/* Search Filter Module */}
                      <div className="mx-4 col-8 px-0 d-flex position-relative  w-100">
                        <div className="pl-2 pr-1 crossImageSection">
                          <img src={SEARCH} className="search_icon" alt=""/>
                        </div>
                        <input
                          value={this.state.searchWishlistProduct}
                          type="text"
                          placeholder="Search Product"
                          className="search_webproduct w-100 "
                          onChange={(event) =>this.handleTextChange(event)}
                        />
                        {
                          this.state.searchWishlistProduct ? (

                            <img
                              alt="CROSS_icon"
                               src={CROSS} className="crossImg px-3"
                               onClick={() => this.handleFilterClear()}
                               style={{ cursor: "pointer" }}
                             />
                          ) : ""
                        }

                      </div>
                      {/* Populat Filter Module */}
                      <div className="searchBar  col-4 px-0 ">
                        <div className="filterList">
                          <SelectInput
                            // confirmInput={true}
                            placeholder="Select Filter"
                            options={shortingOption}
                            className="w-100"
                            // value={this.state.nationality}
                            onChange={this.handleSorting}
                            name="country"
                          />
                          {/* <select
                            className="filter_wishlist"
                            onChange={(event) => this.handleSorting(event)}
                          >
                            <option value="0">Popularity</option>
                            <option value="1">Low to High</option>
                            <option value="2">High to Low</option>
                          </select> */}
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="col-12 pb-4 px-0">
                    <div className="m-0 row ProductList">
                      {isProductAvailable ? (
                        productData.data.map((data, plIndex) => (
                          <ProductGrid
                            {...data}
                            product={data}
                            key={plIndex}
                            arrowView={false}
                            handleSimilarProduct={this.handleSimilarProduct}

                            loading={this.state.loading}
                            SelectedparentProductId={this.state.SelectedparentProductId}
                            showRemoveIcon={true}
                            onRemove={this.handleRemoveFromWishlist}
                            handleWishList={this.handleWishList}
                          />
                        ))
                      ) : (
                        <EmptyWishList
                          productData={productData}
                          wishlist={"true"}
                        />
                      )}
                    </div>
                  </div>
                </div>
              ) : (
                <div
                  className="position-absolute col-12 d-flex justify-content-center align-items-center"
                  style={{ height: "100vh" }}
                >
                  <CircularProgress />
                </div>
              )}
              <Drawer
                anchor="right"
                open={this.state.productDrawer}
                onClose={this.closeDrawer}
              >
                <div className="col-12">
                  <div className="row d-flex mx-0 mb-3 pb-3 align-items-center drawer_header border-bottom mt-3">
                    <img
                      src={CROSS_ICON}
                      width="15px"
                      onClick={this.closeDrawer}
                      alt=""
                    />
                    <h5 className="m-0 ml-3">Similar Items</h5>
                  </div>

                  <div className="similar_container row">
                    {this.state.similarProduct &&
                      this.state.similarProduct.length > 0 ? (
                      this.state.similarProduct.map((product, plIndex) => (
                        <ProductGrid
                          key={plIndex}
                          {...product}
                          product={product}
                          similarItem={true}

                        />
                      ))
                    ) : (
                      ""
                      // <NoProductsFound similarItem={true} />
                    )}
                  </div>
                </div>
              </Drawer>
              {/* Remove from wishlist confirmation dialog */}
              <ConfirmationDialog
                onRef={(ref) => (this.wishListRef = ref)}
                title={"Remove product from Wishlist"}
                message={
                  "Are you sure you want to remove this product from your wishlist ?"
                }
                onConfirmation={this.removeFromWishlist}
                onCancellation={this.closeConfirmationDialog}
                confirmButtonText={"Remove"}
              />

              <style jsx>{`

               .search_webproduct {
                  height: 100%;
                  border: 1px solid #C9CBDD;
                  border-radius: 33px;
                  padding: 2px 34px;
                  width: 250px;
                }
                .crossImg {
                  height:11px;
                  right:20px;
                  cursor: pointer;
                  position: absolute;
                  right: 0;
                  top: 14px;
                }
                .search_icon {
                  width: 20px;
                  height: 15px;
                  opacity: 0.7;
                }

                .crossImageSection{
                  position: absolute;
                  left: 0;
                  top: 11px;
                }

                .searchInputContainer{
                  align-items: center;
                  border: 1px solid #C9CBDD;
                  border-radius: 33px;
                }
      
                .no_fav {
                  padding-top: 8em;
                }

                .WishlistDetails {
                  padding: 15px 20px;
                }

                .filter_wishlist {
                  font-size: 13px;
                  border: none;
                  height: 30px;
                  border-radius: 7px;
                  width: 118px;
                  padding: 0 10px;
                }

                .filter_wishlist > option {
                  padding: 0 10px !important;
                  font-size: 13px !important;
                }

                .nodata_found {
                  position: absolute;
                  top: 30%;
                  left: 40%;
                }

                .nodata_found p {
                  font-size: 16px;
                  // font-weight: 500;
                }
                .searchInput {
                  position: relative;
                  right: 40px;
                }
                .searchInput img {
                  width: 13px;
                  position: absolute;
                  top: 12px;
                  left: 10px;
                }
                .drawer_header {
                  position: sticky;
                  top: 0;
                  background: ${WHITE_COLOR};
                  z-index: 99;
                  padding-top: 10px;
                }
                .similar_container {
                  width: 500px;
                }
                .drawer_header img {
                  width: 13px;
                  cursor: pointer;
                }
    
                .drawer_header h5 {
                  font-size: 19px;
                  //font-weight: 700;
                }
                .searchInput :global(input) {
                  padding: 5px 30px;
                  font-size: 12px;
                  opacity: 0.8;
                  font-color: black;
                  height: 100%;
                  width: 250px;
                  border: 1.5px solid rgb(187, 187, 187);
                }

                .filterList :global(div > button) {
                  width: 150px;
                  height: 38px;
                  background: none;
                  color: black;
                  font-size: 13px;
                }
               
                .filterList :global(div > button:focus) {
                  outline: none;
                  background: none;
                  border: red;
                }
                .filterList :global(div > button:active) {
                  outline: none;
                  border: none;
                  background: none;
                }
                .filterList :global(div > div button) {
                  font-size: 12px;
                  border-top: 1px solid ${GREY_VARIANT_2};
                }
                .ChevronIcon {
                  padding: 0 10px;
                }
                .ProductList {
                  // min-height: 100vh;
                }
                .ProductCard {
                  // box-shadow: rgba(0, 0, 0, 0.1) 0px 2px 9px 0px;
                  height: 360px;
                  margin: 2px;
                  position: relative;
                  padding: 10px;
                  cursor: pointer;
                  background: white;
                }
                .ProductCard > :nth-child(1) {
                  position: absolute;
                  right: 10px;
                  top: 10px;
                  width: 14px;
                }
                .ProductCard > :nth-child(2) {
                  width: 100%;
                  margin: 20px auto;
                  min-height: 150px;
                  position: relative;
                }
                .ProductCard > :nth-child(2) img {
                  width: 150px;
                  margin: 0 auto;
                  transform: scale(1);
                  position: absolute;
                  top: 50%;
                  left: 50%;
                  transform: translate(-50%, -50%);
                }
                .ProductCard > :nth-child(2):hover {
                  transform: scale(0.9);
                  transition: all 0.4s ease-in-out;
                }
                .ProductCard :global(.addBtnSec) {
                  position: absolute;
                  top: 180px;
                  cursor: pointer;
                }
                .ProductCard .itemName {
                  width: 100%;
                  overflow: hidden;
                  text-overflow: ellipsis;
                  white-space: nowrap;
                  font-size: 14px;
                  margin-bottom: 1px;
                }
                .ProductCard #product-price {
                  margin: 3px 0px;
                  //font-weight: 600;
                  font-size: 15px;
                }
                .ProductCard #product-price-before {
                  margin: 3px 0px;
                  // font-weight: 500;
                  font-size: 12px;
                  text-decoration: line-through;
                  color: ${GREY_VARIANT_1};
                }

                .productRating :global(.fa.fa-star-o, .fa.fa-star) {
                  font-size: 12px !important;
                }
                .productRating :global(.fa.fa-star, .fa.fa-star-o) {
                  font-size: 12px !important;
                  color: ${GREY_VARIANT_5};
                }
                .productRating :global(.fa.fa-star-o, .fa.fa-star::before) {
                  color: ${YelloW_Color} !important;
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

export default connect(mapStateToProps)(withStyles(styles)(Favourites));
