import React from "react";
import _JSXStyle from "styled-jsx/style";
import { connect } from "react-redux";
import Wrapper from "../../hoc/wrapper";
import {
  WHITE_COLOR,
  OFFER_BG_COLOR,
  FONT_FAMILY,
  OFFER_BANNER_COLOR,
  FLOW_TYPE,
} from "../../lib/config";
import { getDiscount } from "../../lib/product/product";
import { getCookie } from "../../lib/session";
import {
  isSuperMarket,
  isRetailMall,
} from "../../lib/flow-manager/flow-detection";

const ProductCardOfferTag = (props) => {
  const { finalPriceList, currencySymbol, discountType, tagStyle, plpCard } =
    props;

  return (
    <Wrapper>
      <div
        className={isRetailMall() ? "itemofferTagSec_ecom" : "itemofferTagSec"}
      >
        {getDiscount(finalPriceList, currencySymbol, discountType) ? (
          <p
            className={`
              ${getCookie(FLOW_TYPE == 3) || isSuperMarket()
                ? "itemofferTag_grocer"
                : "itemofferTag"}
            `}
            style={tagStyle ? { ...tagStyle } : {}}
          >
            {getDiscount(finalPriceList, currencySymbol, discountType)}{" "}
          </p>
        ) : (
          ""
        )}
      </div>

      <style jsx>{`
        .itemofferTagSec {
          height: 15px;
          margin-bottom: 0;
        }

        .itemofferTagSec_ecom {
          height: 0;
        }

        .itemofferTag {
          margin-left: -10px;
          font-size: 10px;
          // font-weight: 500;
          font-family: ${FONT_FAMILY};
          display: inline-block;
          text-transform: capitalize;
          color: ${WHITE_COLOR};
          padding: 3px 10px;
          background: ${OFFER_BANNER_COLOR};
          margin-bottom: 0px;
          opacity: 0.7;
        }

        .itemofferTag_grocer {
          position: absolute;
          top: ${plpCard ? "0" : "17px"};
          left: ${plpCard ? "10px" : "18px"};;
          z-index: 9;
          margin-left: -10px;
          font-size: 10px;
          // font-weight: 500;
          font-family: ${FONT_FAMILY};
          display: inline-block;
          text-transform: capitalize;
          color: ${WHITE_COLOR};
          padding: 3px 10px;
          background: ${OFFER_BANNER_COLOR};
          margin-bottom: 0px;
          opacity: 0.7;
        }
      `}</style>
    </Wrapper>
  );
};

const mapStateToProps = (state) => {
  return {
    selectedLang: state.selectedLang,
    locale: state.locale,
    menuCategories: state.menuCategories,
    cartProducts: state.cartProducts,
  };
};

export default connect(mapStateToProps)(ProductCardOfferTag);
