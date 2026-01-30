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

const Empty = (props) => {
  let {image,message,pageprop,messageStyle,imageStyle,similarItem,locale} = props;

  return (
    <Wrapper>
      <div className={similarItem ? "emptyProduct" : "emptyScreenCont"}>
        <div
          className={similarItem ? "col-12 text-center" : "emptyScreen"}
        >
          <img
            src={image || No_Data_Product || EMPTY_SCREEN}
            style={imageStyle ? { ...imageStyle } : { height: "245px" }}
            alt=""
          />
          <div className="d-flex justify-content-center">
            <p
              className="m-0"
              style={{ ...messageStyle }}
            >
                <div>
                  { message || locale.noBuyItAgainProd}
                </div>
                <div className="subText">
                 {similarItem ? "" : <a href="/">{locale.clickHere}</a>}
                </div>
            </p>
          </div>
        </div>
      </div>

      <style jsx>
        {`
          .emptyScreenCont {
            height: 60vh;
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
            // width: 70%;
            text-align: center;
            margin-top: 15px !important;
          }

          .subText{
            font-size: 12px;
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

export default connect(mapStateToProps)(Empty);
