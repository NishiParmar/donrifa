import React from "react";
import _JSXStyle from "styled-jsx/style";

// Scss
// import "../../../public/scss/signupmodel.scss";

// imported Components
import CommonSignUp from "./common-signup";

// Images
import Image from "../../../components/image/image";
// import "../../../public/scss/header.scss";
// import "../../../public/scss/search.scss";
import {
  USER_PROFILE,
  BLUE_USER,
  GREY_USER,
  APP_NAME,
  THEME_COLOR,
  CROSS,
} from "../../../lib/config";

// Content Components
import Context from "../../../context/context";
import Wrapper from "../../../hoc/wrapper";

// Selection Types
// 1 - Retailer
// 2 - Distributor

class LoginSelection extends React.Component {
  state = {
    selectedType: 1,
  };

  handleFlowSelection = (requestedType) => {
    // if (this.state.selectedType != requestedType)
    this.setState(
      { selectedType: this.state.selectedType == 1 ? 2 : 1 },
      () => {
        this.props.setSelectiontype(requestedType, true);
      }
    );
  };

  getActiveUserImage = (isActive) => {
    return isActive ? BLUE_USER : GREY_USER;
  };

  componentDidMount = () => {
    // setting the default selection type from state
    // this.props.setSelectiontype(this.state.selectedType);
  };

  handleScreen = () => {
    this.props.updateScreen("showLogin", "");
  };

  render() {
    // const { selectedType } = this.state;
    const { updateScreen, userType } = this.props;
    let selectedType = userType;

    return (
      <Context.Consumer>
        {(context) => {
          const { locale } = context;
          return (
            <Wrapper>
              {this.props.IsMobile ? (
                <div className="py-3 col-12 loginselection_content">
                  {/* Header Module */}
                  <div className="close_btn" onClick={this.handleScreen}>
                    <i className="fa fa-arrow-left" />
                  </div>

                  {/* Header Module */}
                  <div className="pt-4 pb-3 MCmn_header">
                    <h4 className="m-0">Register As</h4>
                    <p className="pt-2 m-0">
                      Select your preferred role from below.
                    </p>
                  </div>

                  <div className="mobile_innercontent">
                    {/* Retailer */}
                    <div>
                      <div
                        className={`p-3 m-0 row align-items-center mobile_selection ${
                          selectedType == 1 ? "activePart" : ""
                        }`}
                        onClick={this.handleFlowSelection.bind(this, 1)}
                      >
                        <div className="pl-0 col-4 text-center">
                          <Image
                            src={this.getActiveUserImage(selectedType == 1)}
                            className="mobileusertype"
                            priority
                          />
                        </div>
                        <div className="p-0 col-8">
                          <h4 className="selecttype">{locale.retailer}</h4>
                          <h5 className="m-0 selectname">
                            Please register as a{" "}
                            <span
                              style={{
                                textDecoration: "underline",
                                color: "#acacac",
                              }}
                            >
                              {locale.retailer}
                            </span>{" "}
                            on {APP_NAME}
                          </h5>
                        </div>
                      </div>
                    </div>
                    {/* Distributor */}
                    {/* <div className="pt-4">
                      <div
                        className={`p-3 m-0 row align-items-center mobile_selection ${
                          selectedType == 2 ? "activePart" : ""
                        }`}
                        onClick={this.handleFlowSelection.bind(this, 2)}
                      >
                        <div className="pl-0 col-4 text-center">
                          <Image
                            src={this.getActiveUserImage(selectedType == 2)}
                            className="mobileusertype"
                          />
                        </div>
                        <div className="p-0 col-8">
                          <h4 className="selecttype">{locale.distributor}</h4>
                          <h5 className="m-0 selectname">
                            Please register as a{" "}
                            <span
                              style={{
                                textDecoration: "underline",
                                color: "#acacac"
                              }}
                            >
                              {locale.distributor}
                            </span>{" "}
                            on {APP_NAME}
                          </h5>
                        </div>
                      </div>
                    </div> */}
                  </div>
                </div>
              ) : (
                <div className="col-12 Signup_model">
                  <div>
                    <p className="m-0 mb-3">{locale.registerAs}</p>
                    {/* <span>
                      Please register as a "Retailer" or "Distributor" on{" "}
                      {APP_NAME}
                    </span> */}
                  </div>

                  <div className="demo">
                    {/* Retailer */}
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
                          <h4>{locale.retailer}</h4>
                          <h5 className="m-0">
                            Please register as a{" "}
                            <span
                              style={{
                                textDecoration: "underline",
                                color: "#acacac",
                              }}
                            >
                              {locale.retailer}
                            </span>{" "}
                            on {APP_NAME}
                          </h5>
                        </div>
                      </div>
                    </div>
                    {/* Distributor */}
                    {/* <div className="pt-4">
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
                          />
                        </div>
                        <div className="col-8">
                          <h4>{locale.distributor}</h4>
                          <h5 className="m-0">
                            Please register as a{" "}
                            <span
                              style={{
                                textDecoration: "underline",
                                color: "#acacac"
                              }}
                            >
                              {locale.distributor}
                            </span>{" "}
                            on {APP_NAME}
                          </h5>
                        </div>
                      </div>
                    </div> */}
                  </div>

                  <div>
                    {/* <div className="p-0 col-12 text-center Signup_btn">
                      <button onClick={updateScreen.bind(this, "showSignUp")}>
                        {locale.next}
                      </button>
                    </div> */}
                    <div className="pt-3 login_already">
                      <div className="col-12 text-center">
                        <p className="m-0">
                          Already have an account?{" "}
                          <span onClick={updateScreen.bind(this, "showLogin")}>
                            Login.
                          </span>
                        </p>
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

                .mobile_selection {
                  border: 1px solid;
                }

                .login_already > div p span {
                  font-size: 14px;
                  color: ${THEME_COLOR};
                  //font-weight: 700;
                  cursor: pointer;
                }

                .close_btn {
                  font-size: 24px;
                }

                .close_btn:focus,
                .MCmn_header:focus {
                  outline: none;
                }

                .mobile_innercontent > div:focus {
                  outline: none;
                }

                .selecttype {
                  font-size: 20px;
                  margin-bottom: 5px;
                }

                :global(.mobileusertype) {
                  height: 60px;
                  object-fit: cover;
                }

                .mobile_innercontent {
                  display: table-cell;
                  width: 385px;
                  height: 450px;
                  vertical-align: middle;
                }

                .mobile_innercontent:focus {
                  outline: none;
                }

                .selectname {
                  font-size: 12px;
                }

                .activePart {
                  border: 1.3px solid #9152ff !important;
                  transition: 0.5s;
                }

                .demo {
                  display: table-cell;
                  width: 385px;
                  height: 345px;
                  vertical-align: middle;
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

                .loginselection_content:focus {
                  outline: none;
                }

                .Sel_cotainer {
                  display: table-cell;
                  width: 385px;
                  height: 345px;
                  vertical-align: middle;
                }

                .activePart {
                  border: 1.3px solid #9152ff !important;
                  transition: 0.5s;
                }

                .signup_content {
                  border: 1.3px solid #424242;
                  border-radius: 5px;
                  align-items: center;
                  cursor: pointer;
                }

                .sel_name {
                  font-size: 16px;
                  color: #29292a;
                  margin: 0;
                }

                .sel_content {
                  font-size: 13px;
                  color: #8a8a8a;
                }
              `}</style>
            </Wrapper>
          );
        }}
      </Context.Consumer>
    );
  }
}

export default LoginSelection;
