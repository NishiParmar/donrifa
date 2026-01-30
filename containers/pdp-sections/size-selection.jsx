import React from "react";
import _JSXStyle from "styled-jsx/style";
import dynamic from "next/dynamic";
import { connect } from "react-redux";
const TableWithSelection = dynamic(() => import("../../components/table/table"))
import Wrapper from "../../hoc/wrapper";
import CustomSlider from "../../components/slider/slider";


import {
  THEME_COLOR,
  GREY_VARIANT_1,
  FONT_FAMILY,
  left,
  right,
  FONT_FAMILY_LIGHT,
  FONT_FAMILY_IM,
  WHITE_COLOR
} from "../../lib/config";
import Router from "next/router";
import { getCartProductQtyPDP } from "../../lib/cart/getCartProductData";
const CartIndex = dynamic(() => import("../../containers/cart/Cart-Drawer"),{ ssr: false });
const CartDrawer = dynamic(() => import("../../components/Drawer/Drawer"),{ ssr: false });

// Material-UI Components
const Drawer = dynamic(()=>import("@material-ui/core/Drawer"),{ ssr: false });
import { CircularProgress } from "@material-ui/core";

let webSettings = {
  dots: false,
  infinite: false,
  speed: 300,
  slidesToShow: 6,
  slidesToScroll: 1,
  nextArrow: <SampleNextArrow />,
  prevArrow: <SamplePrevArrow />,
  responsive: [
    {
      breakpoint: 1440,
      settings: {
        slidesToShow: 6,
        slidesToScroll: 1,
        dots: false,
        infinite: false,
      },
    },
    {
      breakpoint: 1024,
      settings: {
        slidesToShow: 5,
        slidesToScroll: 1,
        dots: false,
        infinite: false,
      },
    },
    {
      breakpoint: 992,
      settings: {
        slidesToShow: 6,
        slidesToScroll: 1,
        dots: false,
        infinite: false,
      },
    },
    {
      breakpoint: 768,
      settings: {
        slidesToShow: 5,
        slidesToScroll: 1,
        dots: false,
        infinite: false,
      },
    },
    {
      breakpoint: 512,
      settings: {
        slidesToShow: 5,
        slidesToScroll: 1,
        dots: false,
        infinite: false,
      },
    },
  ],
};
function SampleNextArrow(props) {
  const {onClick } = props;
  return (
    <div
      className="className"
      onClick={onClick}
    >
    <img src={left} style={{width:"20px",height:'11px',position:"absolute",left:"100%",bottom:"50%",transform:"Translate(-0%,50%)",cursor:"pointer"}} alt=""/>

    </div>
  );
}
function SamplePrevArrow(props) {
  const { onClick } = props;
  return (
    <div
      className="className"
      onClick={onClick}

    >
    <img src={right}  style={{width:"20px",height:'11px',position:"absolute",right:"100%",bottom:"50%",transform:"Translate(-0%,50%)",cursor:"pointer",paddingLeft:"10px"}} alt=""/>
    </div>
  );
}
class SizeSelection extends React.Component {
  state = {
    SizeChart: false,
    cartOpen: false,
    btnText: "ADD TO CART",
  };

  componentDidMount = async () => {
    const { pid, cpid } = Router.query || {};
    this.setState({
      pid: pid,
      cpid: cpid,
    });

    this.setupDefaultVariants();
  };

  setupDefaultVariants = () => {
    const { ProductData } = this.props;

    let selectedColorVariant;
    let selectedSizeVariant;

    let finalUnitsArray = ProductData
      ? ProductData.variants && ProductData.variants.length > 0
        ? ProductData.variants
        : ProductData.linkToUnit || []
      : null;

    finalUnitsArray &&
      finalUnitsArray.map((variant, variantIndex) => {
        if (variant.isPrimary) {
          selectedColorVariant = variant;

          if (variant.sizeData && variant.sizeData.length > 0) {
            variant.sizeData.map((size, sizeIndex) => {
              if (size.isPrimary) {
                selectedSizeVariant = size;
              }
            });
          }
        }
      });

    this.setState(
      {
        selectedColorVariant: selectedColorVariant,
        selectedSizeVariant: selectedSizeVariant,
      },
      () => { }
    );
  };

  handlebtnText = () => {
    // get attributes from cart products
    let currentProductQty = getCartProductQtyPDP(
      this.props.cartProducts,
      this.props.ProductData,
      this.state.selectedColorVariant,
      this.state.selectedSizeVariant
    );

    this.setState({
      btnText: currentProductQty?.value <= 0 ? "ADD TO CART" : "Go To Cart",
    });
  };

  // Open / Close Chart Module
  handleChartDrawer = () => {
    this.setState({ SizeChart: !this.state.SizeChart });
  };

  handleOpenChart = async () => {
    const getSizeChartServices = await import("../../services/products")
    getSizeChartServices.getSizeChart(this.state.pid || this.props.ProductData?.childProductId)
      .then((data) => {
        this.setState({
          SizeChartData:
            data && data.data && data.data.data ? data.data.data : [],
          SizeChart: true,
        });
      })
      .catch((err) => {
        this.setState({
          SizeChartData: [],
          SizeChart: false,
        });
      });
  };

  // Open / Close Cart Drawer Module
  handleCart = () => {
    Router.push("/cart")
  };

  handleCloseChart = () => {
    this.setState({ SizeChart: false });
  };

  // used to Close Cart Drawer
  handleCloseCart = () => {
    this.setState({ cartOpen: false });
  };

  render() {
    const {
      sizes,
      handleSizeSelection,
      ProductData,
      locale,
      addToCartBtn,
      IsSizeAvaiable,
      apiCalling,
    } = this.props;
    const { SizeChartData } = this.state;
    return (
      <Wrapper>
        <div className="ProductCapacity">
          <div className="row">
            <div className="col-12 d-flex justify-content-between">
              <p className="unitName mb-2">Select Size</p>
              {IsSizeAvaiable && IsSizeAvaiable.length > 0 ? (
                <div
                  className="size_chart pt-3 pb-2"
                  style={{ fontSize: "1.053vw", lineHeight: "26px", fontWeight: '800' }}
                  onClick={this.handleOpenChart}
                >
                  <span>{locale.sizeChart}</span>
                  <span>
                    <i className="ml-2 fas fa-ruler-horizontal" />
                  </span>
                </div>
              ) : (
                ""
              )}
            </div>
            <div className="col-11 pb-2 Size">
            <CustomSlider settings={webSettings }>
                {!apiCalling ? sizes.map((size, sizeIndex) => {
                  return size && size.size.length > 0 ? (
                    <div key={"size-data-" + sizeIndex}>
                      <ul className="ProductCapacitybox">
                        <li
                          onClick={() =>
                            handleSizeSelection(
                              size.childProductId,
                              ProductData
                            )
                          }
                          className={
                            size.isPrimary
                              ? "active_selectedsize"
                              : size.visible
                                ? ""
                                : "sizeBlur"
                          }
                        >
                          {size.size}
                        </li>
                      </ul>
                    </div>
                  ) : (
                    ""
                  );
              }): (
                <div>
                  <CircularProgress size={30} className="m-auto" />
                </div>
              )}
              </CustomSlider>
            </div>
          </div>
        </div>

        {/* SizeChart Module */}
        {
          this.state.SizeChart &&
          <Drawer
            anchor="right"
            open={this.state.SizeChart}
            onClose={this.handleChartDrawer}
          >
            <TableWithSelection
              onCloseChart={this.handleChartDrawer}
              SizeChartData={this.state.SizeChartData}
              ProductData={ProductData}
              isFavouriteFromPdp={this.props.isFavouriteFromPdp}
              isFavourite={this.props.isFavouriteLocal}
              addToFavorite={this.props.addToFavorite}
              btnText={this.state.btnText}
              handlebtnText={this.handlebtnText}
              handleCart={this.handleCart}
              handleSizeSelection={this.props.handleSizeSelection}
            />
          </Drawer>}

        {/* Cart Drawer Module */}
        {this.state.cartOpen &&
          <CartDrawer open={this.state.cartOpen} onClose={this.handleCloseCart}>
            <CartIndex
              myCart={this.props.myCart}
              onClose={this.handleCloseCart}
              cartProducts={this.props.cartProducts}
            />
          </CartDrawer>}

        <style jsx>
          {`
            .unitName {
              color: #000000!important;
              text-transform: uppercase !important;
              font-family: ${FONT_FAMILY_IM} !important;
              font-size:16px !important;
            }

            .sizeBlur {
              border: 2px dashed #c7c2c2 !important;
              color: #c7c2c2;
            }

            .ProductCapacity > div > div:nth-child(1) p {
              color: #6c6c6c;
              font-size: 14px;
              padding-top: 15px;
            }
           :global(.Size .slick-track){
            float:left;
           }
            .ProductCapacitybox {
              padding-left: 0;
              margin-right: 1rem;
              margin-right: .5rem;
              margin-bottom:0 !important;
              margin-left:.6rem;

            }

            .ProductCapacitybox > li {
              border: 1px solid #C9CBDD;
              color:#9599B9;
              padding: 10px 0px;
              list-style: none;
              cursor: pointer;
              border-radius: 3px;
              text-align:center;
              width:90px;
              background: ${WHITE_COLOR};
            }

            .active_selectedsize {
              background: ${WHITE_COLOR};
              color: ${THEME_COLOR};  
              color: #000!important;
              font-weight: bold;
              transition: all 0.6s ease 0s;
              border: 1px solid ${THEME_COLOR} !important;
            }

            .size_chart {
              color: ${THEME_COLOR};
              cursor: pointer;
            }

            .Chart_cotainer {
              padding: 15px 17px;
              min-width: 500px;
              // max-width: 550px;
              min-height: 340px;
            }

            .Chart_cotainer img {
              position: absolute;
              right: 15px;
              top: 22px;
              cursor: pointer;
            }

            .chart_header {
              font-size: 24px;
              // font-weight: 500;
            }

            table {
              border-collapse: collapse;
              width: 100%;
            }

            th {
              text-align: center;
              padding: 8px;
              //font-weight: 600;
              font-size: 15px;
              background-color: #f2f2f2;
              min-width: 169px;
            }

            td {
              text-align: center;
              padding: 8px;
              // font-weight: 500;
              font-size: 14px;
              min-width: 169px;
            }

            tr {
              border-bottom: 1px solid #f1f0f0;
              height: 50px;
            }

            :global(.sizeTitle) {
              font-family: ${FONT_FAMILY};
              font-size: 16px;
            }

            .bottom-section {
              position: sticky;
              bottom: 0;
              background: #ececec;
              width: 100%;
              padding: 20px 15px;
            }
          `}
        </style>
      </Wrapper>
    );
  }
}

const mapStateToProps = (state) => {
  return {
    myCart: state.myCart,
    cartProducts: state.cartProducts,
  };
};

export default connect(mapStateToProps, null)(SizeSelection);
