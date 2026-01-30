import React from "react";
import _JSXStyle from "styled-jsx/style";
import { Store_icon2, Store_icon1, Cell_phone } from "../../lib/config";
import Logos from "../Logos/logos";

class Service extends React.Component {
  state = {};
  render() {
    return (
      <>
        <div className="row mb-md-5 mb-4 serviceBackground">
          <div className="container py-5 my-5 position-relative">
            <h2 className="font-weight-bold">
              Services in Your <br />
              <span className="baseClr font-weight-bold">Pocket</span>
            </h2>
            <Logos/>
            <img src={Cell_phone} className="adsImg" alt="" />
          </div>
        </div>
        <style jsx>
          {`
            .serviceBackground {
              background-color: #f7faff;
            }
            .baseClr {
              color: #541871;
            }
            .adsImg {
              position: absolute;
              z-index: 1;
              top: -70px;
              right: 0;
              width: 330px;
            }
            

          `}
        </style>
      </>
    );
  }
}

export default Service;
