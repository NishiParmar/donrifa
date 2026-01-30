import React from "react";
import _JSXStyle from "styled-jsx/style";

import {
  GREY_VARIANT_4,
  THEME_COLOR,
  WHITE_COLOR,
  GREY_VARIANT_3
} from "../../lib/config";
import Wrapper from "../../hoc/wrapper";

import TextAreaBox from "../../components/input-box/text-area-input";
import Button from "../../components/button/button";
import { RefundSection } from "./refund-section";

export const ReasonSelection = props => {
  const {
    cancelReasons,
    onReasonSelect,
    handleNext,
    handleComments,
    selectedReason,
    handleCancelOrder,
    locale
  } = props;

  return (
    <Wrapper>
      <div>
        <div className="row py-4 pl-1">
          <div className="col-12 px-4">
            <div className="row align-items-start mb-3">
              <div className="col-5">
                <p className="reasonTitle">{locale.ReasonforCancellation}</p>
              </div>

              <div className="col-7">

                <select className="browser-default custom-select reason-dd" aria-label="Default select example" onChange={onReasonSelect}>
                  <option value={null} selected disabled>
                    {locale.SelectReason}
                  </option>
                  {cancelReasons &&
                    cancelReasons.reasonData &&
                    cancelReasons.reasonData.map(reason => (
                      <option value={reason.reason}>{reason.reason}</option>
                    ))}
                </select>

              </div>
            </div>

            <div className="row align-items-start mb-3">
              <div className="col-5">
                <p className="reasonTitle">{locale.Comments}</p>
              </div>

              <div className="col">
                <TextAreaBox
                  rows="5"
                  placeholder={"e.g.  Product was not good. "}
                  className="cancel-comment-box"
                  onChange={handleComments}
                />
              </div>
            </div>

            <div className="row align-items-start mb-3">

              <div className="col-5"></div>

              <div className="col text-right">
                {/* {!selectedReason ? (
                  <Button
                    onClick={handleNext}
                    className="disabled-btn"
                    disabled
                  >
                    Continue
                  </Button>
                ) : (
                  <Button onClick={handleNext} className="continue">
                    Continue
                  </Button>
                )} */}
                <RefundSection handleCancelOrder={props.handleCancelOrder} selectedReason={selectedReason} locale={locale} />
              </div>
            </div>
          </div>
        </div>
      </div>

      <style jsx>{`
        .reasonTitle {
          font-size: 14px;
          margin: 0;
        }

        .reason-dd {
          padding: 4px 15px;
          font-size: 11px;
          min-width: 100px;
          border: 1px solid ${GREY_VARIANT_4};
          border-radius: 24px;
          width: 100%;
          max-width: 100%;
          height: 40px;
          color: #919191;
        }

        .reason-dd:focus {
          outline: none !important;
        }

        :global(.cancel-comment-box) {
          border: 1px solid ${GREY_VARIANT_4};
          width: 100%;
          font-size: 12px;
          padding: 10px 12px;
          border-radius: 15px;
          color: #919191;
        }

        :global(.cancel-comment-box:focus) {
          outline: none !important;
        }

        :global(.continue) {
          background: ${THEME_COLOR};
          color: ${WHITE_COLOR};
          border: none;
          padding: 6px 16px;
          border-radius: 17px;
          font-size: 12px;
        }

        :global(.disabled-btn) {
          background: ${GREY_VARIANT_3};
          color: ${WHITE_COLOR};
          border: none;
          padding: 6px 16px;
          border-radius: 17px;
          font-size: 12px;
        }
      `}</style>
    </Wrapper>
  );
};
