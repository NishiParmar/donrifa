import React from "react";
import _JSXStyle from "styled-jsx/style";

// Material-UI Component
import { withStyles } from "@material-ui/core/styles";

// Wrapper Components
import Wrapper from "../../../hoc/wrapper";

// Assets && Color
import { CROSS, THEME_COLOR, BLACK_COLOR } from "../../../lib/config";

// Circle Module
import { CircularProgressbar, buildStyles } from "react-circular-progressbar";

//Imported Components
import { getPercentageRatio } from "../../../lib/math/getPercentageRatio";
import { convertToFloat } from "../../../lib/math/convertToFloat";

function SellerAbout(props) {
  const { ProductData } = props;

  return (
    <Wrapper>
      <div className="pt-4 pb-3 seller_about">
        {/* Header Module */}
        <div className="col-12 border_bottom">
          <div className="row align-items-center">
            <div className="col-7">
              <p className="m-0">About the Seller</p>
            </div>
            <div className="col-5 text-right">
              <img src={CROSS} onClick={props.onClose} alt=""/>
            </div>
          </div>
        </div>

        {/* Seller Info Module */}
        <div className="pt-1 col-12">
          <p className="m-0 py-2 seller_name" onClick={() => props.showSellerInfo(ProductData && ProductData.supplier)}>
            {ProductData && ProductData.supplier
              ? ProductData.supplier.supplierName
              : ""}
          </p>
          <p className="m-0 pb-2 seller_count">
            <span>Seller since :</span>{" "}
            {ProductData && ProductData.supplier
              ? ProductData.supplier.sellerSince
              : ""}
          </p>
        </div>

        {/* Rating Module */}
        <div className="m-0 my-3 row">
          <div className="col-4 text-center">
            <CircularProgressbar
              value={getPercentageRatio(
                5,
                ProductData && ProductData.supplier
                  ? ProductData.supplier.totalRating
                  : ""
              )}
              text={`${convertToFloat(
                ProductData && ProductData.supplier
                  ? ProductData.supplier.rating
                  : "",
                2
              )}`}
              styles={buildStyles({
                // pathColor: `rgba(62, 152, 199, ${30 / 100})`
              })}
              strokeWidth={7}
            ></CircularProgressbar>

            <p className="m-0 rating_name text-center attrRatingName">
              Overall
            </p>
          </div>
          {ProductData &&
            ProductData.supplier &&
            ProductData.supplier.reviewParameter.length > 0
            ? ProductData.supplier.reviewParameter.map((attrb, ettrbIndex) => (
              <div
                className="col-4 text-center"
                key={"attr-rating-" + ettrbIndex}
              >
                <CircularProgressbar
                  value={getPercentageRatio(5, attrb.TotalStarRating)}
                  text={`${convertToFloat(attrb.rating, 2)}`}
                  styles={buildStyles({
                    // pathColor: `rgba(62, 152, 199, ${30 / 100})`
                  })}
                  strokeWidth={7}
                ></CircularProgressbar>

                <p className="m-0 rating_name text-center attrRatingName">
                  {attrb.name}
                </p>
              </div>
            ))
            : ""}
        </div>
        <div className="col-12">
          <p className="m-0 seller_info">
            Seller score is calculated based on customer feedback and seller
            performance
          </p>
        </div>
      </div>

      <style jsx>{`
        .seller_about {
          height: auto;
        }

        .border_bottom {
          border-bottom: 1px dotted #e1e1e1;
          padding-bottom: 15px;
        }

        .seller_info {
          color: #707070;
          font-size: 12px;
        }

        .seller_name {
          font-size: 13px;
          color: ${THEME_COLOR};
        }

        .seller_count {
          font-size: 13px;
          color: ${BLACK_COLOR};
        }

        .seller_count span {
          color: #707070;
        }

        :global(.CircularProgressbar) {
          vertical-align: middle;
          width: 65px !important;
        }

        :global(.CircularProgressbar:hover) {
          cursor: pointer;
        }

        :global(.attrRatingName) {
          padding-top: 5px;
          padding-bottom: 0;
          margin-bottom: 0 !important;
        }

        :global(.CircularProgressbar-text) {
          transform: scaleY(1.01) !important;
        }

        :global(.dede > svg text) {
          transform: scaleY(1.01) !important;
        }

        .dede > svg text {
          transform: scaleY(1.01) !important;
        }

        .CircularProgressbar-text {
          transform: scaleY(1.01) !important;
        }
      `}</style>
    </Wrapper>
  );
}

export default SellerAbout;
