import React, { useState } from "react";
import _JSXStyle from "styled-jsx/style";
import Context from "../../context/context";
import Wrapper from "../../hoc/wrapper";
import { CROSS, RIGHTARROW, WHITE_COLOR } from "../../lib/config";
import { GoBackURL } from "../../lib/redirection/redirection";

import Image from "../../components/image/image";

import MobileLoader from "../mobile-progress/mobile-loader";

const MobileScreenHeader = (props) => {
  const { title, handleDrawer, titleStyle, bodyStyle } = props;
  const [loader, toggleLoader] = useState(false);

  return (
    <Context.Consumer>
      {(context) => {
        return (
          <Wrapper>
            <div
              className="sticky-filter-header"
              style={bodyStyle ? { ...bodyStyle } : {}}
            >
              <div className="col-12">
                <div className="row align-items-center">
                  <div className="col-auto pl-0">
                    <a
                      onClick={() => {
                        toggleLoader(true);
                        GoBackURL();
                      }}
                    >
                      <Image src={RIGHTARROW} height={16} priority/>
                    </a>
                  </div>
                  <div className="col">
                    <h4
                      className="filterHeading text-center m-0"
                      style={titleStyle ? { ...titleStyle } : {}}
                    >
                      {title}
                    </h4>
                  </div>
                </div>
              </div>
            </div>

            {loader ? (
              <div className="mobile-loader-container">
                <MobileLoader />
              </div>
            ) : (
              ""
            )}

            <style jsx>{`
              .sticky-filter-header {
                padding: 25px 20px;
                position: fixed;
                width: 100%;
                top: 0;
                z-index: 99;
                background: ${WHITE_COLOR};
              }
            `}</style>
          </Wrapper>
        );
      }}
    </Context.Consumer>
  );
};

export default MobileScreenHeader;
