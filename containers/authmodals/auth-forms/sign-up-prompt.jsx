import React from "react";
import _JSXStyle from "styled-jsx/style";
import { connect } from "react-redux";

// Scss
// import "../../../public/scss/signupmodel.scss";

// Images
// import "../../../public/scss/header.scss";
// import "../../../public/scss/search.scss";

// Content Components
import Context from "../../../context/context";
import Wrapper from "../../../hoc/wrapper";

// Compoenents
import CircularProgressButton from "../../../components/loader/progress-loader";
import { RED_COLOR, RESEND_OTP_TRIGGER } from "../../../lib/config";

class SignUpPrompt extends React.Component {
  state = {
    otp: null,
    errMsg: null,
    resendBtn: false,
    flag: true,
    date: Date.now() + 10000
  };

  closeDialog = () => {
    this.props.handleClose();
  };

  render() {
    const { errMsg, loading, otp } = this.state;

    return (
      <Context.Consumer>
        {context => {
          const { locale } = context;
          return (
            <Wrapper>
              <div className="p-4">
                <h4
                  style={{
                    fontSize: "18px",
                    margin: "15px 0px",
                    marginBottom: "40px",
                    fontWeight: 400,
                    lineHeight: "30px",
                    padding: "10px 20px",
                    textAlign: "center"
                  }}
                >
                  We could not recognize this account, please sign up with new
                  account.
                </h4>

                <div
                  className="row justify-content-center"
                  style={{ marginBottom: "25px" }}
                >
                  <div className="col-10">
                    <div className="row">
                      <div className="col-6 text-right">
                        {/* <CircularProgressButton
                          buttonText={"Sign Up"}
                          onClick={this.verifyOtp}
                          loading={loading}
                        /> */}

                        <button
                          className="cancelBtn"
                          onClick={() => this.props.updateScreen("showLogin")}
                        >
                          Try Again
                        </button>
                      </div>

                      <div className="col-6  text-left">
                        {/* <CircularProgressButton
                          buttonText={"Try Again"}
                          onClick={this.verifyOtp}
                          loading={loading}
                        /> */}
                        <button
                          className="signUpBtn"
                          onClick={() => this.props.updateScreen("showSignUp")}
                        >
                          Sign Up
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <style jsx>{`
                .errMessage {
                  text-transform: capitalize;
                  font-weight: 400;
                  font-size: 12px;
                  color: ${RED_COLOR};
                  line-height: 15px;
                }

                .signUpBtn {
                  background: transparent;
                  border: none;
                  background: navy;
                  color: #fff;
                  padding: 10px 30px;
                  border-radius: 4px;
                }

                .cancelBtn {
                  background: #6b6767;
                  border: none;
                  padding: 10px 30px;
                  border-radius: 4px;
                  color: #fff;
                }
              `}</style>
            </Wrapper>
          );
        }}
      </Context.Consumer>
    );
  }
}

const mapStateToProps = state => {
  return {
    userSignUpPayload: state.userSignUpPayload
  };
};

export default connect(mapStateToProps)(SignUpPrompt);
