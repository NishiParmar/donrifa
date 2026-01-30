import React, { Component } from "react";
import Wrapper from "../../../../hoc/wrapper";
import { CROSS } from "../../../../lib/config";
import _JSXStyle from "styled-jsx/style";

class AlertDrawer extends Component {
  render() {
    const {locale} = this.props;
    return (
      <Wrapper>
        <div className="col-12 py-3 mb-2 Product_detailheader">
          <div className="row align-items-center">
            <div className="col text-left">
              <h6 className="m-0 Product_headertitle">{locale?.Alert}</h6>
            </div>
            <div
              className="col-auto text-right pr-4"
              onClick={this.props.onClose}
            >
              <img src={CROSS} height="13px" alt=""/>
            </div>
          </div>
        </div>
        <div className="row m-0 p-2">{this.props.Data}</div>
        <style jsx>{`
          .Product_detailheader {
            background: #fff;
            // box-shadow: 0 4px 4px rgba(0, 0, 0, 0.1);
            top: 0;
            z-index: 999;
            width: 100%;
          }

          .Product_headertitle {
            font-size: 18px;
            //font-weight: 600;
          }
        `}</style>
      </Wrapper>
    );
  }
}

export default AlertDrawer;
