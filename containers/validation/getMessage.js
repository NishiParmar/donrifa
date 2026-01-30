import React from "react";
import _JSXStyle from "styled-jsx/style";

import Wrapper from "../../hoc/wrapper";
import { RED_COLOR } from "../../lib/config";

export const getMessage = message => {
  return (
    <Wrapper>
      <label className="errMessage">{message}</label>

      <style jsx>
        {`
          .errMessage {
            text-transform: capitalize;
            font-weight: 400;
            font-size: 12px;
            color: ${RED_COLOR};
          }
        `}
      </style>
    </Wrapper>
  );
};
