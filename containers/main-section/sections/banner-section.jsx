import React from "react";
import Wrapper from "../../../hoc/wrapper";
import Context from "../../../context/context";
import Banner from "../../banner/banner";
import { getCookie } from "../../../lib/session";

export const BannerSection = (props) => {
  const { categoryData, isMobile } = props;
  let FlowType = getCookie("flowtype");

  return (
    <Context.Consumer>
      {(context) => {
        const { locale } = context;
        return (
          <Wrapper>
            {FlowType == 1 ? (
              ""
            ) : (
              <Banner
                banners={categoryData}
                isMobile={isMobile}
                isCannbisFlow={props.isCannbisFlow}
              />
            )}
          </Wrapper>
        );
      }}
    </Context.Consumer>
  );
};

export default BannerSection;
