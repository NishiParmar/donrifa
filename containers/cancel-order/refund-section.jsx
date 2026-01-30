import React from "react";
import _JSXStyle from "styled-jsx/style";

import { GREY_VARIANT_4, THEME_COLOR, WHITE_COLOR } from "../../lib/config";
import Wrapper from "../../hoc/wrapper";

import TextAreaBox from "../../components/input-box/text-area-input";
import Button from "../../components/button/button";

export const RefundSection = props => {
  const {
    cancelReasons,
    onReasonSelect,
    handleNext,
    handleCancelOrder,
    selectedReason,
    locale
  } = props;

  return (
    <Wrapper>
      <div>
        <div className="row pl-1">
          <div className="col-12">
            <div className="row align-items-start mb-3">
              <div className="col text-center">
                {selectedReason ?
                  <Button onClick={handleCancelOrder} className="continue">
                    {locale.RequestCancellation}
                  </Button>
                  :
                  <Button className="Disablecontinue">
                   {locale.RequestCancellation}
                  </Button>}
              </div>
            </div>
          </div>
        </div>
      </div>

      <style jsx>{`
        .reasonTitle {
          font-size: 12px;
          margin: 0;
        }

        .reason-dd {
          padding: 4px 10px;
          font-size: 11px;
          min-width: 100px;
          border: 1px solid ${GREY_VARIANT_4};
          border-radius: 2px;
          width: 100%;
          max-width: 100%;
        }

        .reason-dd:focus {
          outline: none !important;
        }

        :global(.cancel-comment-box) {
          border: 1px solid ${GREY_VARIANT_4};
          width: 100%;
          font-size: 12px;
          padding: 10px 12px;
        }

        :global(.cancel-comment-box:focus) {
          outline: none !important;
        }

        :global(.continue) {
          background: #F7776A;
          color: #ffffff;
          border: none;
          padding: 10px 16px !important;
          border-radius: 17px ;
          font-size: 12px;
          width: 100%;
        }
        :global(.Disablecontinue){
          background: #999;
          color: #ffffff;
          border: none;
          padding: 10px 16px !important;
          border-radius: 17px ;
          font-size: 12px;
          width: 100%;
        }
      `}</style>
    </Wrapper>
  );
};
