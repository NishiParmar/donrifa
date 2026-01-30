import React from "react";
import _JSXStyle from "styled-jsx/style";
// Images
import Image from "../../../components/image/image";
import {
  MOBILE,
  EMAIL,
  THEME_COLOR,
  RIGHTARROW,
} from "../../../lib/config";

// Content Components
import Wrapper from "../../../hoc/wrapper";
import { connect } from "react-redux";

// Selection Types
// 1 - Phone
// 2 - Email

class ForgotPassword extends React.Component {
  state = {
    selectedType: 1,
  };

  handleFlowSelection = (requestedType) => {
    this.setState(
      { selectedType: this.state.selectedType == 1 ? 2 : 1 },
      () => {
        this.props.setForgotPasswordtype(requestedType, true);
      }
    );
  };

  getActiveUserImage = (isActive) => {
    return isActive ? MOBILE : EMAIL;
  };

  handleClose = () => {
    this.props.updateScreen("showLogin", "");
  };

  render() {
    const { selectedType } = this.state;
    const { updateScreen, userType ,showBackIcon} = this.props;
    const { locale } = this.props;
          return (
            <Wrapper>
              {this.props.IsMobile ? (
                <div className="py-3 col-12 mobilereset_content">
                  <div className="close_btn" onClick={this.handleClose}>
                    <i className="fa fa-arrow-left" />
                  </div>

                  {/* Header Module */}
                  <div className="pt-4 pb-3 MCmn_header">
                    <h4 className="mb-1">{locale?.ResetPassword}</h4>
                    <p className="m-0">
                      {locale?.PwdresetMethod}
                    </p>
                  </div>

                  <div className="mobileforgot_content">
                    {/* Phone Module */}
                    <div>
                      <div
                        className={`p-3 m-0 row align-items-center ${
                          selectedType == 1 ? "activePart" : ""
                        }`}
                        onClick={this.handleFlowSelection.bind(this, 1)}
                      >
                        <div className="pl-0 col-4 text-center">
                          <Image
                            src={this.getActiveUserImage(selectedType == 1)}
                            className="MobileLinkIcons"
                            priority
                          />
                        </div>
                        <div className="col-8">
                          <h6 className="m-0">{locale?.Phone}</h6>
                        </div>
                      </div>
                    </div>

                    {/* Email Module */}
                    <div className="pt-4">
                      <div
                        className={`p-3 m-0 row align-items-center email_mobillogoin ${
                          selectedType == 2 ? "activePart" : ""
                        }`}
                        onClick={this.handleFlowSelection.bind(this, 2)}
                      >
                        <div className="pl-0 col-4 text-center">
                          <Image
                            src={this.getActiveUserImage(selectedType == 2)}
                            className="MobileLinkIcons"
                            priority
                          />
                        </div>
                        <div className="col-8">
                          <h6 className="m-0">{locale?.email}</h6>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              ) : (
                <div className="col-12 Signup_model">
                  <div>
                 {this.props.showBackIcon ? ""
                   : 
                    <img src={RIGHTARROW} className="py-4"  onClick={updateScreen.bind(this, "showLogin")}
                    style={{ cursor: "pointer" }} alt=""/>
                 }
                    
                    <p className="m-0 pb-3">{locale?.ResetPassword}</p>
                    <span>{locale?.PwdresetMethod}</span>
                  </div>
                  <div className="forgot_content">
                    {/* Phone Module */}
                    <div>
                      <div
                        className={`p-3 m-0 row signup_content ${
                          selectedType == 1 ? "activePart" : ""
                        }`}
                        onClick={this.handleFlowSelection.bind(this, 1)}
                      >
                        <div className="pl-0 col-4 text-center">
                          <Image
                            src={this.getActiveUserImage(selectedType == 1)}
                            className="headerLinkIcons"
                            priority
                          />
                        </div>
                        <div className="col-8">
                          <h4>{locale?.Phone}</h4>
                        </div>
                      </div>
                    </div>

                    {/* Email Module */}
                    <div className="pt-4">
                      <div
                        className={`p-3 m-0 row signup_content ${
                          selectedType == 2 ? "activePart" : ""
                        }`}
                        onClick={this.handleFlowSelection.bind(this, 2)}
                      >
                        <div className="pl-0 col-4 text-center">
                          <Image
                            src={this.getActiveUserImage(selectedType == 2)}
                            className="headerLinkIcons"
                            priority
                          />
                        </div>
                        <div className="col-8">
                          <h4>{locale?.email}</h4>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              <style jsx>{`
                .login_already > div p {
                  font-size: 14px !important;
                  font-weight: normal !important;
                }

                .email_mobillogoin {
                  border: 1px solid;
                }

                .mobilereset_content {
                  height: 100vh;
                }

                :global(.MobileLinkIcons) {
                  height: 50px;
                  object-fit: cover;
                }

                .login_already > div p span {
                  font-size: 14px;
                  color: ${THEME_COLOR};
                  //font-weight: 700;
                  cursor: pointer;
                }

                .activePart {
                  border: 1.3px solid ${THEME_COLOR} !important;
                  transition: 0.5s;
                }

                .MCmn_header h4 {
                  font-size: 22px;
                  color: #000;
                  //font-weight: 700;
                }

                .MCmn_header p {
                  font-size: 12px;
                  color: #aaa9a9;
                  font-weight: normal;
                }

                .close_btn {
                  font-size: 24px;
                }

                .forgot_content {
                  display: table-cell;
                  width: 385px;
                  height: 282px;
                  vertical-align: middle;
                }

                .mobileforgot_content {
                  display: flex;
                  width: 100%;
                  justify-content: center;
                  flex-direction: column;
                }
              `}</style>
            </Wrapper>
          );
        }}
const mapStateToProp = (state) => {
  return {
    locale: state.locale,
  };
};
        
export default connect(mapStateToProp, null)(ForgotPassword);

