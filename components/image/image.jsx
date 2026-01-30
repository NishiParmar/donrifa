// Main react Components
import React from "react";
import { useAmp } from "next/amp";
import _JSXStyle from "styled-jsx/style";

// Wrapper Components
import Wrapper from "../../hoc/wrapper";

// Img && Color
import { PLACE_HOLDER } from "../../lib/config";

const Image = (props) => {
  const { src, className, ...other } = props;
  return (
    <Wrapper>
      {useAmp() ? (
        <amp-img
          src={props.src}
          layout="fixed"
          className={props.className}
          {...other}
        />
      ) : (
        <img
          src={props.src}
          className={props.className}
          {...other}
          onError={(e) => {
            e.target.onerror = null;
            e.target.src = PLACE_HOLDER;
          }}
          alt=""
        />
      )}
      <style jsx>
        {`
          .appLogo {
            width: auto;
            // max-width: 50px;
          }

          .appLogo:hover {
            cursor: pointer;
            transform: scale(1.1);
            transition: 0.3s;
          }
        `}
      </style>
    </Wrapper>
  );
};

export default Image;
