import React from "react";
import _JSXStyle from "styled-jsx/style";
import Wrapper from "../../hoc/wrapper";
import { FONT_FAMILY, THEME_COLOR } from "../../lib/config";

class ExceedQuantity extends React.Component {
    //Function to close exceedquantity model and open replacement model
  handleClick = () => {
    this.props.handleCloseExceedQty();
    this.props.handleOpensubstituteProduct();
  };
  
  render() {
    const { ProductData, Cross } = this.props;
    return (
      <Wrapper>
        <div className="row mx-0">
          <div className="col-12 my-2">
            <div className="row align-items-center justify-content-center">
              <div className="col-auto">
                <img
                  src={
                    ProductData &&
                    ProductData.images &&
                    ProductData.images[0] &&
                    ProductData.images[0].large
                  }
                  alt={
                    ProductData &&
                    ProductData.images &&
                    ProductData.images[0] &&
                    ProductData.images[0].altText
                  }
                  height="70px"
                />
              </div>
              <div className="col pl-0">
                <p className="mb-0 font-weight-bold">
                  {ProductData && ProductData.productName}
                </p>
                <span className="mb-0 " style={{ color: "#888888" }}>
                  {ProductData && ProductData.mouDataUnit}
                </span>
                <span className="mb-0 pl-3 " style={{ color: "#888888" }}>
                  {ProductData && ProductData.currencySymbol}
                  {ProductData &&
                    ProductData.finalPriceList &&
                    ProductData.finalPriceList.finalPrice}
                </span>
              </div>
              {Cross && Cross}
            </div>
          </div>
          <div className="col-12">
            <p className="font-weight-bold mb-1" style={{ color: "red" }}>
              The Item is running low !
            </p>
            <p className="mb-2" style={{ color: "#888888" }}>
              Choose a replacement in case
            </p>
          </div>
        </div>
        {/* card Footer */}
        <div className="row mx-0 mb-3">
          <div className="col-6  " onClick={this.props.handleExceedQty}>
            <div className="btn closeBtn d-flex align-items-center justify-content-center closeBtn h-100 w-100">Don't Replace </div>
          </div>
          <div className="col-6 " onClick={this.handleClick}>
            <div className="btn replacementBtn w-100 ">Choose Replacement</div>
          </div>
        </div>
        <style jsx>{`
          .closeBtn {
            color: ${THEME_COLOR} !important;
            font-size: 12px !important;
            border-radius: 0px !important;
            border: 1px solid ${THEME_COLOR};
            cursor: pointer;
            font-family: ${FONT_FAMILY};
          }
          .replacementBtn {
            color: ${THEME_COLOR} !important;
            font-size: 12px !important;
            border-radius: 0px !important;
            background: #ffcd00 !important;
            cursor: pointer;
            font-family: ${FONT_FAMILY};
          }
        `}</style>
      </Wrapper>
    );
  }
}

export default ExceedQuantity;
