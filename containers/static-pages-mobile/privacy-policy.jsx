import React, { Component } from "react";

// Wrapper Components
import Wrapper from "../../hoc/wrapper";
import { Border } from "../../lib/config";

// Html Converter
import { parseStringToHtml } from "../../lib/parsers/html-parser";

class PrivacyPolicy extends Component {
  // to go back
  handleScreen = () => {
    this.props.onClose("Privacy");
  };

  render() {
    const { privacyData } = this.props;

    return (
      <Wrapper>
        <div className="py-3 privacy_content">
          {/* Header Module */}
          <div className="px-3 header">
            <div className="position-relative d-flex justify-content-center align-items-center" style={{height: "50px"}}>
              <div className="close_btn position-absolute" onClick={this.handleScreen}>
                <i className="fa fa-arrow-left" />
              </div>

              <div className="MCmn_header">
                <h4 className="m-0">Privacy Policies</h4>
              </div>
            </div>
          </div>

          <div className="pb-4 col-12" style={{ marginTop: "65px" }}>
            <p className="m-0 main_terms">{parseStringToHtml(privacyData)}</p>
          </div>
        </div>

        <style>
          {`
           .privacy_content {
                width: 100vw;
                height: 100vh;
            }

            .close_btn {
              left: 0px;
              font-size: 20px;
            }

            .header {
                position: fixed;
                top: 0;
                background : #fff;
                width: 100%;      
                border-bottom: ${Border};
                z-index: 999;
            }

            .main_terms {
                font-size: 14px;
                font-weight: 300;
            }

            .MCmn_header h4{
                font-size: 18px;
                color: rgb(0, 0, 0);
                //font-weight: 600;
            }
            `}
        </style>
      </Wrapper>
    );
  }
}

export default PrivacyPolicy;
