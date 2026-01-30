import Router from "next/router"
import React from "react";
import _JSXStyle from "styled-jsx/style";
import Context from "../../context/context";
import Wrapper from "../../hoc/wrapper";
import { BLACK_CROSS_, BebasNeue_REGULAR, FONT_FAMILY3_BOLD, HOMEICON, THEME_COLOR } from "../../lib/config";

class StaticMobileHeader extends React.Component {
  render() {
    const {color} = this.props;
      return (
        <Wrapper>
          <div className="col-12 py-3 mb-2 Product_detailheader">
            <div className="row align-items-center">
              <div className="col-auto text-left" onClick={this.props.onClose}>
                <img
                  src={this.props.img ? this.props.img : BLACK_CROSS_}
                  height="13px"
                  alt=""
                />
              </div>
              <a onClick={() => Router.push("/")}>
                <img
                  src={HOMEICON}
                  width={"18px"}
                  alt=""
                // onClick={GoBackURL}
                />
              </a>
              <div className={`${this.props.sectionCols ? this.props.sectionCols : `col-9`} p-0 text-center`}>
                <h6 className="m-0 Product_headertitle text-truncate">
                  {this.props.HeaderName}
                </h6>
              </div>
              {this.props.children}
            </div>
          </div>

          <style jsx>{`
            .Product_detailheader {
              background: ${color ? THEME_COLOR : "#fff"};
              box-shadow: 0 4px 4px rgba(0, 0, 0, 0.1);
              position: fixed;
              top: 0;
              z-index: 999;
              width: 100%;
            }

            .Product_headertitle {
              font-size: 18px;
              // font-weight: 500;
              text-transform:capitalize;
              font-family: ${FONT_FAMILY3_BOLD};
              color:#2F2F2F;
            }
          `}</style>
        </Wrapper>
      );
        
  }
}

export default StaticMobileHeader;
