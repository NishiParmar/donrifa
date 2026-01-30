import React from "react";
import _JSXStyle from "styled-jsx/style";

import Wrapper from "../../hoc/wrapper";
import { GREY_VARIANT_1, BLACK_COLOR } from "../../lib/config";

// Redux Compoents
import { connect } from "react-redux";

const OverViewIndex = (props) => {
  const { overviewData, locale } = props;

  return (
    <Wrapper>
      <div className="ProductHighlights">
        <div className="py-3 row">
          <div className="col-3">
            <p className="unitName m-0">OverView :</p>
          </div>

          {/* HightLites Module */}
          <div className="row hightlight_product">
            {overviewData && overviewData.length > 0
              ? overviewData.map((data, index) => (
                  <div className="col-4 d-flex align-items-center" key={index}>
                    <img src={data.image} className="hightlight_img" alt=""/>{" "}
                    <span className="hightlight_name">{data.name} : </span>{" "}
                    <span className="hightlight_value">{data.value}</span>
                  </div>
                ))
              : ""}
          </div>
        </div>
      </div>

      <style jsx>{`
        .fieldName {
          font-size: 14px;
          // font-weight: 500;
          color: ${BLACK_COLOR};
        }

        .hightlight_product {
          width: 100%;
          margin: 0;
          margin-top: 10px;
          align-items: center;
        }

        .hightlight_img {
          width: 30px;
        }

        .hightlight_name {
          color: #888888;
          padding-left: 10px !important;
          font-size: 15px;
        }

        .hightlight_value {
          color: ${BLACK_COLOR};
          font-size: 14px;
          // font-weight: 500;
          padding-left: 5px;
        }
      `}</style>
    </Wrapper>
  );
};

const mapStateToProps = (state) => {
  return {
    locale: state.locale,
  };
};

export default connect(mapStateToProps, null)(OverViewIndex);
