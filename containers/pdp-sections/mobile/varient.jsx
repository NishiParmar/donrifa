import React from "react";
import _JSXStyle from "styled-jsx/style";

// Wrapper Components
import Wrapper from "../../../hoc/wrapper";

// Imported Components
import Image from "../../../components/image/image";
import { convertToFloat } from "../../../lib/math/convertToFloat";
import Drawer from "@material-ui/core/Drawer";
import { withStyles } from "@material-ui/core/styles";
import TableWithSelection from "../../../components/table/table";

// Assets && Color
import {
  CROSS,
  FONT_FAMILY,
  DISTRIBUTOR_TYPE,
  DULL_RED,
  WHITE_COLOR,
  THEME_COLOR,
  DEFAULT_CURRENCY,
  COLORS_KEY,
  SIZES_KEY,
  GREEN_COLOR,
  BLACK_VARIANT_1,
  PLACE_HOLDER2,
  PLACE_HOLDER,
  BLACK_COLOR,
  DEFAULT_CURRENCY_SYMBOL,
} from "../../../lib/config";
import { getSizeChart } from "../../../services/products";

const styles = (theme) => ({
  selectEmpty: {
    margin: 0,
    minWidth: 100,
  },
  root: {
    display: "flex",
    flexWrap: "wrap",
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
});

class Varients extends React.Component {
  state = {
    activeLink: null,
    imges: [],
    activeimgLink: null,
    // SizeChartData: this.props.ProductData && this.props.ProductData.sizeChart,
  };

  // returns true of the object passed is having the keyname of colors
  isColorObject = (data) => {
    return data.keyName == COLORS_KEY;
  };

  // returns true of the object passed is having the index of color in it
  isColorVariant = (data) => {
    return data.keyName.indexOf("Color") > -1;
  };

  handleClick = (id) => {
    this.setState({ activesize: id });
  };

  handleImgClick = (id) => {
    this.setState({ activeimgLink: id });
  };

  // Close Size Chart
  closeChart = () => {
    this.setState(
      {
        chartDrawer: false,
      },
      () => {
        this.props.handleSizeChart(this.state.chartDrawer);
      }
    );
  };

  // Open/Close Size Chart Drawer
  handleChartDrawer = () => {
    getSizeChart(this.props.pid)
      .then((data) => {
        this.setState(
          {
            SizeChartData:
              data && data.data && data.data.data ? data.data.data : [],
            chartDrawer: true,
          },
          () => {
            this.props.handleSizeChart(this.state.chartDrawer);
          }
        );
      })
      .catch((err) => {
        this.setState(
          {
            SizeChartData: [],
            chartDrawer: false,
          },
          () => {
            this.props.handleSizeChart(this.state.chartDrawer);
          }
        );
      });
  };

  render() {
    const { activesize, imges, activeimgLink } = this.state;
    const { ProductData, onClose, variants, handleSizeSelection } = this.props;

    let currency = ProductData
      ? ProductData.currencySymbol
      : DEFAULT_CURRENCY_SYMBOL;


    return (
      <Wrapper>
        <div className="pb-4 pt-3 varient_content">
          <div className="col-12 px-0">
            {/* Product Name Module */}
            <div className="pname-section col-12">
              <div className="close_btn text-right">
                <img src={CROSS} className="pb-3" onClick={this.props.onClose} alt=""/>
              </div>
              <div className="row pb-3">
                <div className="col-4 pr-1 ">
                  <img
                    onClick={onClose}
                    className="pro_img"
                    src={
                      ProductData && ProductData.images
                        ? ProductData.images[0].extraLarge ||
                        ProductData.images[0].image
                        : ""
                    }
                    onError={(e) => {
                      e.target.error = null;
                      e.target.src = PLACE_HOLDER;
                    }}
                    alt=""
                  />
                </div>
                <div className="col-8 pl-0">
                  <p className="m-0 pro_name">
                    {" "}
                    {ProductData && ProductData ? ProductData.productName : ""}
                  </p>
                  <div className="">
                    {variants && variants.length > 0
                      ? variants.map((variant) =>
                        !this.isColorObject(variant) ? (
                          <div className="">
                            <div className="">
                              <p className="pro_qun_ mb-0">
                                {variant.keyName}:{" "}
                                {this.props.getValueOfPrimaryUnit(variant)}
                              </p>
                            </div>

                          </div>
                        ) : this.isColorObject(variant) ? (
                          <div className="">

                            <div className="">
                              <div className="">
                                <p className="pro_qun_ mb-0">
                                  {variant.keyName} : {variant.unitData}
                                </p>
                              </div>

                            </div>
                          </div>
                        ) : (
                          ""
                        )
                      )
                      : ""}
                  </div>

                  <span className="pro_price">
                    {currency}
                    {' '}
                    {convertToFloat(
                      ProductData && ProductData.finalPriceList
                        ? ProductData.finalPriceList.finalPrice
                        : 0.0,
                      2
                    )}
                  </span>

                  {ProductData.finalPriceList.basePrice >
                    ProductData.finalPriceList.finalPrice ? (
                    <span className="mx-2 base_price">
                      {currency}
                    {' '}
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

                  {ProductData &&
                    ProductData.finalPriceList &&
                    ProductData.finalPriceList.discountPercentage ? (
                    <span
                      className=" "
                      style={{ fontSize: "13px", color: GREEN_COLOR }}
                    >
                      ( {" "}
                      {ProductData &&
                        ProductData.finalPriceList &&
                        ProductData.finalPriceList.discountPercentage}
                      % off )
                    </span>
                  ) : (
                    ""
                  )}
                </div>
              </div>
            </div>


            <div className="position-relative">
              {/* Size Chart Module */}
              {ProductData?.sizeChart && ProductData?.sizeChart.length > 0 ? (
                <div className="size_btn" onClick={this.handleChartDrawer}>
                  <h6>Size Chart</h6>
                </div>
              ) : (
                ""
              )}
              {/* Varient Module */}
              {variants && variants.length > 0
                ? variants.map((variant) =>
                  !this.isColorObject(variant) ? (
                    <div className="ProductColor col-12 mt-2 px-0">
                      <div className="col-12 px-0 d-flex justify-content-between align-items-center px-3">
                        <p className="pro_qun mb-0">
                          {variant.keyName}:{" "}
                          {this.props.getValueOfPrimaryUnit(variant)}
                        </p>
                      </div>
                      <div className="row mx-0 d-inline-flex px-2 w-100">
                        {variant.sizeData &&
                          variant.sizeData.length > 0 &&
                          variant.sizeData.map((data, dataIndex) => (
                            <div
                              className="col-3 px-0"
                              style={{ display: "inline-block" }}
                              key={data.childProductId}
                            >
                              <ul
                                className={
                                  this.isColorVariant(variant)
                                    ? "colors-variants"
                                    : "sizes"
                                }
                              >
                                <li
                                  onClick={() =>
                                    handleSizeSelection(
                                      data.size + "size" + dataIndex,
                                      data.childProductId,
                                      ProductData
                                    )
                                  }
                                  className={
                                    data.isPrimary &&
                                      this.isColorVariant(variant)
                                      ? "active_color"
                                      : data.isPrimary
                                        ? "active_capacity"
                                        : data.outOfStock
                                          ? "blur_Image"
                                          : ""
                                  }
                                >
                                  {this.isColorVariant(variant) ? (
                                    <Image
                                      src={data.image}
                                      style={{ maxWidth: "70px" }}
                                      height="60px"
                                      priority
                                    />
                                  ) : (
                                    data.size
                                  )}
                                </li>
                              </ul>
                            </div>
                          ))}
                      </div>
                    </div>
                  ) : this.isColorObject(variant) ? (
                    <div className="ProductColor col-12 py-2">
                      <div className="pt-2 row mx-0">
                        <div className="col-12 px-0">
                          <p className="pro_qun mb-0">
                            {variant.keyName} : {variant.unitData}
                          </p>
                        </div>
                        <div className="col-12 px-0 d-inline-flex">
                          {variant.sizeData &&
                            variant.sizeData.length > 0 &&
                            variant.sizeData.map((data, dataIndex) => (
                              <div
                                style={{ display: "inline-block" }}
                                key={data.childProductId}
                              >
                                <ul
                                  className={
                                    this.isColorVariant(variant)
                                      ? "colors-variants"
                                      : "sizes"
                                  }
                                >
                                  <li
                                    onClick={() =>
                                      handleSizeSelection(
                                        data.size + "size" + dataIndex,
                                        data.childProductId,
                                        ProductData
                                      )
                                    }
                                    className={
                                      data.isPrimary &&
                                        this.isColorVariant(variant)
                                        ? "active_color"
                                        : data.isPrimary
                                          ? "active_capacity"
                                          : data.outOfStock
                                            ? "blur_Image"
                                            : ""
                                    }
                                  >
                                    <Image
                                      src={data.image}
                                      style={{ maxWidth: "70px" }}
                                      height="60px" priority
                                    />
                                  </li>
                                </ul>
                              </div>
                            ))}
                        </div>
                      </div>
                    </div>
                  ) : (
                    ""
                  )
                )
                : ""}
            </div>
          </div>
        </div>

        {/* Size Chart Drawer */}
        <Drawer
          anchor="right"
          open={this.state.chartDrawer}
          onClose={this.closeChart}
        >
          <div className="SizeTable">
            <TableWithSelection
              ProductData={ProductData}
              SizeChartData={this.state.SizeChartData}
              isMobile={true}
              onCloseChart={this.closeChart}
              handleSizeSelection={this.props.handleSizeSelection}
            ></TableWithSelection>
          </div>
        </Drawer>

        <style jsx>{`
          .pname-section {
            border-bottom: 2px dashed #dcdcdc !important;
          }

          .varient_content {
            height: auto;
            margin-bottom: 70px !important;
          }

          :global(li.active_color) {
            border: 1.5px solid ${THEME_COLOR} !important;
          }

          :global(.blur_Image) {
            opacity: 0.4;
            border: 2px dashed #c7c2c2 !important;
            color: #c7c2c2;
          }
           .pro_qun_{
            font-size: 13px;
            // font-weight: 500;
            text-transform: capitalize;
            color: #999;
            padding-right:10px;
           }
          .sizes {
            padding-left: 0px;
            list-style: none;
            margin: 0;
            margin-top: 0px;
            padding: 8px;
          }
          
          .sizes > li {
            border: 1.5px solid ${THEME_COLOR};
            padding: 5px 15px;
            border-radius: 2px;
            text-align: center;
            border-radius: 20px
          }

          .close_btn {
            // position: absolute;
            right: 15px;
            top: -18px;
          }

          .colors-variants {
            padding-left: 0px;
            list-style: none;
            margin: 0;
            margin-top: 10px;
          }

          .colors-variants > li {
            padding: 5px 15px;
            border-radius: 2px;
            margin-right: 5px;
          }

          .active_item {
            background: #393d7f !important;
            color: #fff;
          }

          .img_varient {
            padding-left: 0px;
            list-style: none;
            margin: 0;
            margin-top: 15px;
          }

          .img_varient > li {
            height: 70px;
            width: 70px;
            padding: 10px 5px;
            // border: 1.5px solid rgb(0, 0, 0);
            margin-right: 5px;
          }

          .img_varient > li img {
            width: 45px;
            height: 50px;
            object-fit: contain;
            display: block;
            margin: auto;
          }

          .active_img {
            border: 1.5px solid #393d7f !important;
          }

          .pro_img {
            width: 100%;
            height: 100px;
            object-fit: contain;
          }

          .pro_name {
            font-size: 16px;
            //font-weight: 600;
            overflow: hidden;
            width: 100%;
            display: -webkit-box;
            -webkit-line-clamp: 2;
            -webkit-box-orient: vertical;
        
          }

          .pro_data {
            font-size: 12px;
            // font-weight: 500;
          }

          .pro_price {
            font-size: 16px;
            //font-weight: 600;
          }

          .base_price {
            font-size: 13px;
            color: rgb(68, 68, 68);
            text-decoration: line-through;
          }

          .pro_qun {
            font-size: 16px;
            //font-weight: 600;
            text-transform: capitalize;
          }

          .size_chart {
            text-align: right;
          }

          .size_chart span {
            font-size: 12px;
            color: ${THEME_COLOR};
          }

          .active_capacity {
            background: ${THEME_COLOR};
            color: ${BLACK_COLOR};
            transition: all 0.6s ease 0s;
          }

          .size_btn {
            position: absolute;
            right: 15px;
            // border: 1px solid ${THEME_COLOR};
            // top: 16px;
            padding: 5px;
            z-index: 9999;
            color: ${THEME_COLOR};
          }

          .size_btn h6 {
            margin: 0;
            font-size: 14px;
          }
        `}</style>
      </Wrapper>
    );
  }
}

export default withStyles(styles)(Varients);
