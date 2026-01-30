import React from "react";
import _JSXStyle from "styled-jsx/style";

import { GREY_VARIANT_4, THEME_COLOR, WHITE_COLOR } from "../../lib/config";
import Wrapper from "../../hoc/wrapper";

import TextAreaBox from "../../components/input-box/text-area-input";
import Button from "../../components/button/button";
import AddressNew from "./addnew"


class PickUpAddress extends React.Component {


  render() {
    return (
      <>
        <div className="row pl-1">
          <div className="col-12">
            <div className="row align-items-start mb-3">
              <div className="col text-center">
                <AddressNew
                  deliveryAddress={this.props.deliveryAddress}
                  handleNext={this.props.handleNext}
                />
              </div>
            </div>
          </div>
        </div>
        <style jsx>{`
        .reasonTitle {
          font-size: 12px;
          margin: 0;
        }

        .reason-dd {
          padding: 4px 10px;
          font-size: 11px;
          min-width: 100px;
          border: 1px solid ${GREY_VARIANT_4};
          border-radius: 2px;
          width: 100%;
          max-width: 100%;
        }

        .reason-dd:focus {
          outline: none !important;
        }

        :global(.cancel-comment-box) {
          border: 1px solid ${GREY_VARIANT_4};
          width: 100%;
          font-size: 12px;
          padding: 10px 12px;
        }

        :global(.cancel-comment-box:focus) {
          outline: none !important;
        }

      `}</style>
      </>
    )
  }
}

export default PickUpAddress;