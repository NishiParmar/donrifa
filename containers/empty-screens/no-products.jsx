import React from "react";
import _JSXStyle from "styled-jsx/style";
import Wrapper from "../../hoc/wrapper";
import {
  EMPTY_SCREEN,
  WHITE_COLOR,
  No_Data_Product,
  No_Similar_Product,
} from "../../lib/config";
import { connect } from "react-redux";

const NoProductsFound = (props) => {
  let { messageStyle, message, placeHolderImage, imageStyle, similarItem, locale } = props;
  messageStyle = messageStyle || {};

  return (
    <Wrapper>
      <div className={similarItem ? "emptyProduct" : "emptyScreenCont"}>
        <div
          className={similarItem ? "col-12 text-center" : "emptyScreen"}
        >
          <img
            src={
              similarItem
                ? No_Similar_Product
                : placeHolderImage || No_Data_Product || EMPTY_SCREEN
            }
            style={imageStyle ? { ...imageStyle } : { height: "245px" }}
            alt=""
          />
          <div className="d-flex justify-content-center">
            <p
              className={similarItem ? "emptyScreenText m-0" : "m-0"}
              style={{ ...messageStyle }}
            >
              <div>
                {similarItem
                  ? "No Similar Items found!"
                  : message || locale.noBuyItAgainProd}
              </div>
              {similarItem ? "" : <a href="/">{locale.clickHere}</a>}
            </p>
          </div>
        </div>
      </div>

      <style jsx>
        {`
          .emptyScreenCont {
            height: 100vh;
            width: 100%;
            background: ${WHITE_COLOR};
            display: flex;
            align-item: center;
            justify-content: center;
          }

          .emptyProduct {
            height: 78vh;
            width: 100%;
            background: rgb(255, 255, 255);
            display: flex;
            -webkit-box-pack: center;
            justify-content: center;
            align-items: center;
            justify-content: center;
          }

          .emptyScreen {
            display: flex;
            align-items: center;
            flex-direction: column;
            margin-top: 40px;
          }

          .emptyScreen p {
            font-size: 14px;
            // font-weight: 500;
            width: 70%;
            text-align: center;
            margin-top: 15px !important;
          }

          .emptyScreenText {
            font-size: 14px;
            // font-weight: 500;
            width: 70%;
            text-align: center;
            margin-top: 15px !important;
          }
        `}
      </style>
    </Wrapper>
  );
};


const mapStateToProps = (state) => {
  return {
    locale: state.locale,
  };
};

export default connect(mapStateToProps)(NoProductsFound);
