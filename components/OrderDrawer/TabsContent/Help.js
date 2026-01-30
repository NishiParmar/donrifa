import React from "react";
import _JSXStyle from "styled-jsx/style";
import { Order_Sumamry_ChevronRight, FONT_FAMILY } from "../../../lib/config";

const HelpContent = () => {
  const helpTexts = ["Cancellation & Returns", "Placing An Order", "Delivery Related Queries"];
  return (
    <div className="col-12">
      <div className="row">
        {helpTexts.map((k) => (
          <>
            <div className="col-10 py-2 helperTextHeader">{k}</div>
            <div className="col-2 py-2">
              <img src={Order_Sumamry_ChevronRight} width={16} alt="chevron-right" />
            </div>
          </>
        ))}
      </div>
      <style jsx>{`
        :global(.helperTextHeader) {
          color: #242a4b;
          font-size: 14px;
          // font-weight: 500;
          font-family: ${FONT_FAMILY};
        }
        :global(.helperTextChevron) {
          color: #242a4b;
          cursor: pointer;
        }
      `}</style>
    </div>
  );
};

export default HelpContent;
