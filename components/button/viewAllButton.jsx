import React from "react";
import Button from "./button";
import _JSXStyle from "styled-jsx/style";
import { getCookie } from "../../lib/session";
import { THEME_COLOR, WHITE_COLOR } from "../../lib/config";

const ViewAllButton = ({ onClick, text }) => {
  return (
    <>
      <Button className="viewAllButton" onClick={onClick}>
        {text}
      </Button>

      <style jsx>{`
        :global(.viewAllButton) {
          color: ${THEME_COLOR};
          margin: 0 !important;
          background: ${WHITE_COLOR} !important;
          padding: 5px 15px !important;
          border-radius: 20px !important;
          box-shadow: 0px 3px 0px #00000014 !important;
          font-size: 12px !important;
          cursor: pointer;
          border: none !important;
        }
      `}</style>
    </>
  );
};

export default ViewAllButton;
