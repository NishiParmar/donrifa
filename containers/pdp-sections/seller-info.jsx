import React from "react";
import _JSXStyle from "styled-jsx/style";

import Wrapper from "../../hoc/wrapper";
import { convertToFloat } from "../../lib/math/convertToFloat";
import { THEME_COLOR, WHITE_COLOR } from "../../lib/config";

// Redux Compoents
import { connect } from "react-redux";

const SellerInfo = props => {
  const { supplier, locale } = props;
  const { supplierName, rating } = supplier || {};

  return (
    <Wrapper>
      <div className="seller-info-container">
        <h5 className="about">{locale.AboutSeller}</h5>

        <div className="row mx-0 px-2 py-3">
          <div className="col-12">
            <p className={"seller-name"}>
              {supplierName}
              <span
                className="ml-3 seller-rating"
                style={{
                  color: "#fff",
                  padding: "3px 8px",
                  borderRadius: "30px",
                  fontSize: "8px"
                }}
              >
                {convertToFloat(rating, 1)}
                <i className="fa fa-star pl-2" style={{ fontSize: "8px" }} />
              </span>
            </p>

            <p className="seller-desc">
              Quality, Value & an assured superior shopping experience with{" "}
              {supplierName}. One of the most trusted names in electronic
              products.
            </p>
          </div>

          <div className="col-6"></div>
        </div>
      </div>

      <style jsx>{`
        .seller-info-container {
          min-width: 500px;
        }

        .about {
          padding: 20px 15px;
          padding: 16px 20px;
          border-bottom: 1px solid #f0f0f0;
          // font-weight: 500;
        }

        .seller-rating {
          background: ${THEME_COLOR};
          color: ${WHITE_COLOR};
          padding: 4px 10px;
          border-radius: 30px;
          font-size: 12px;
        }

        .seller-name {
          // font-weight: 500;
          font-size: 12px;
        }

        .seller-desc {
          font-size: 11px;
        }
      `}</style>
    </Wrapper>
  );
};

const mapStateToProps = state => {
  return {
    locale: state.locale
  };
};

export default connect(mapStateToProps, null)(SellerInfo);
