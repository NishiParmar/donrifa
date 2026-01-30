import React from "react";
import { connect } from "react-redux";
import _JSXStyle from "styled-jsx/style";
import {
  CANCEL_ICON,
  WHITE_COLOR,
  CANCEL_ICON_WHITE,
  No_Location,
  Right_tick,
  THEME_COLOR,
  RIGHT_TICK,
  WRONG_TICK,
} from "../../lib/config";
import Image from "../../components/image/image";
import Wrapper from "../../hoc/wrapper";
class ActionResponseCheckout extends React.Component {
  state = {
    open: false,
  };

  constructor(props) {
    super(props);
    this.openDialog = this.openDialog.bind(this);
  }

  openDialog = () => {
    this.setState({ open: true }, () => {

      // document.getElementById("loadingMessage").style.display = "block";
      // document.getElementById("circleLoader").style.display = "block";
    });
  };

  dialogClose = () => {
    const { preventDialogClose } = this.props;
    !preventDialogClose ? this.setState({ open: false }) : "";
  };

  closeDialog = () => {
    this.props.handleResponseActions();
  };

  closeDialogWithError = () => {
    this.setState({ open: false });
    // this.render();
    this.props.handleErrResponseActions();
  };

  componentDidMount() {
    this.props.onRef ? this.props.onRef(this) : "";
  }

  render() {
    let databox;
    this.state.open ? (databox = "flex") : (databox = "none");
    let actionToCatch = null;

    const { currentIcon } = this.props;
    return (
      <Wrapper>
        <div
          className="popup-Box-Overlay scroller"
          style={{
            display: databox,
            top: this.props.top || "0px",
            left: "0px",
            zIndex: 9999,
            overflow: "hidden",
          }}
        >
          <div
            className="popup-Box popUpBoxBtSpl popUpBoxStore"
            style={{
              display: databox,
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <div className="py-4 popUpBoxBtLayout">
              <div className="popUpBoxCloseLayout">
                {/* <a onClick={this.closeDialog}>
                  <img
                    src=""
                    height="20"
                    width="24"
                  />
                </a> */}
              </div>

              <div className="text-center" id="LoaderDiv" role="tabpanel" style={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
                {this.props.loadingMsg ? (
                  <div className="circle-loader mb-3" id="circleLoader"></div>
                ) : (
                  ""
                )}

                {this.props.successMsg ? (
                  currentIcon ? (
                    <Image
                      src={currentIcon}
                      height="80px"
                      style={{ margin: "20px" }}
                      priority
                    ></Image>
                  ) : (
                    // <div className="card_content">
                    //   <div className="success-checkmark">
                    //     <div className="check-icon">
                    //       <span className="icon-line line-tip"></span>
                    //       <span className="icon-line line-long"></span>
                    //       <div className="icon-circle"></div>
                    //       <div className="icon-fix"></div>
                    //     </div>
                    //   </div>
                    // </div>
                    <Image
                      src={RIGHT_TICK}
                      height="80px"
                      style={{ margin: "20px" }}
                      id="circleLoader"
                      priority
                    ></Image>
                  )
                ) : (
                  ""
                )}

                {this.props.actionErrMsg ? (
                  currentIcon ? (
                    <Image
                      src={WRONG_TICK}
                      height="110px"
                      style={{ margin: "20px" }}
                      priority
                    ></Image>
                  ) : (
                    <Image
                      src={WRONG_TICK}
                      height="160px"
                      style={{ padding: "10px", marginBottom: "10px" }}
                      id="circleLoader"
                      priority
                    ></Image>
                  )
                ) : (
                  ""
                )}

                <div className="loading-message" id="loadingMessage">
                  {" "}
                  {this.props.loadingMsg}{" "}
                </div>
                <div className="loading-message">
                  {" "}
                  {this.props.actionErrMsg}{" "}
                </div>
                <div className="success-message px-4" id="successMessage">
                  {this.props.successMsg}
                </div>

                {this.props.successMsg ? (
                  
                    <button
                      className="btn btn-primary my-3"
                      onClick={this.closeDialog}
                      style={{
                        padding: "10px 30px",
                        background: THEME_COLOR,
                        color: "white",
                        border: "none",
                        fontSize: "12px",
                        borderRadius: "24px",
                        
                      }}
                    >
                     {this.props.fromPayment ? "View Wallet Balance" : "View Orders"}
                    </button>
                ) : (
                  ""
                )}
                {this.props.actionErrMsg ? (
                  <button
                    className="btn btn-primary my-3"
                    onClick={this.closeDialogWithError}
                    style={{
                      padding: "5px 45px",
                      background: THEME_COLOR,
                      color: "white",
                      border: "none",
                    }}
                  >
                    Ok
                  </button>
                ) : (
                  ""
                )}
              </div>
            </div>
          </div>
        </div>

        <style jsx>
          {`
            .popup-Box {
              position: relative;
              z-index: 100;
              background: #fff;
              width: 65%;
            }

            .popup-Box-Overlay {
              position: fixed;
              z-index: 9999;
              background: rgba(0, 0, 0, 0.4);
              width: 100%;
              height: 100vh;
              overflow-x: hidden;
              overflow-y: scroll;
            }

            .popUpBoxBtSpl {
              border-radius: 4px;
            }

            .popUpBoxStore {
              width: 100% !important;
              max-width: 100%;
              height: 100vh;
            }

            .popUpBoxBtLayout {
              position: relative;
            }

            .popUpBoxCloseLayout {
              position: absolute;
              top: 0;
              right: 0;
            }

            .circle-loader {
              margin-bottom: 3.5em;
              border: 2px solid rgba(0, 0, 0, 0.2);
              border-left-color: ${THEME_COLOR};
              animation: loader-spin 1.2s infinite linear;
              position: relative;
              display: inline-block;
              vertical-align: top;
              border-radius: 50%;
              width: 7em;
              height: 7em;
              margin: auto;
            }

            .load-complete {
              -webkit-animation: none;
              animation: none;
              border-color: ${THEME_COLOR};
              transition: border 500ms ease-out;
              background: ${THEME_COLOR};
            }

            .checkmark.draw:after {
              animation-duration: 800ms;
              animation-timing-function: ease;
              animation-name: checkmark;
              transform: scaleX(-1) rotate(135deg);
            }

            .checkmark:after {
              opacity: 1;
              height: 3.5em;
              width: 1.75em;
              transform-origin: left top;
              border-right: 5px solid ${WHITE_COLOR};
              border-top: 5px solid ${WHITE_COLOR};
              content: "";
              left: 1.75em;
              top: 3.5em;
              position: absolute;
            }

            .loading-message {
              font-size: 20px;
              letter-spacing: 0.5px;
              transition: 0.3s;
            }

            .success-message {
              font-size: 18px;
              color: ${THEME_COLOR};
              transition: 0.3s;
            }
            .checkmark__circle {
              stroke-dasharray: 166;
              stroke-dashoffset: 166;
              stroke-width: 2;
              stroke-miterlimit: 10;
              stroke: ${THEME_COLOR};
              fill: none;
              animation: stroke 0.6s cubic-bezier(0.65, 0, 0.45, 1) forwards;
            }

            .checkmark {
              width: 60px;
              height: 60px;
              border-radius: 50%;
              display: block;
              stroke-width: 2;
              stroke: #fff;
              stroke-miterlimit: 10;
              margin: 5% auto;
              box-shadow: inset 0px 0px 0px ${THEME_COLOR};
              animation: fill 0.4s ease-in-out 0.4s forwards,
                scale 0.3s ease-in-out 0.9s both;
            }

            .checkmark__check {
              transform-origin: 50% 50%;
              stroke-dasharray: 48;
              stroke-dashoffset: 48;
              animation: stroke 0.3s cubic-bezier(0.65, 0, 0.45, 1) 0.8s
                forwards;
            }

            @keyframes stroke {
              100% {
                stroke-dashoffset: 0;
              }
            }
            @keyframes scale {
              0%,
              100% {
                transform: none;
              }
              50% {
                transform: scale3d(1.1, 1.1, 1);
              }
            }
            @keyframes fill {
              100% {
                box-shadow: inset 0px 0px 0px 30px ${THEME_COLOR};
              }
            }

            .card_content {
              display: flex;
              justify-content: center;
              align-items: center;
              flex-direction: column;
              color: ${THEME_COLOR};
            }

            @keyframes loader-spin {
              0% {
                transform: rotate(0deg);
              }
              100% {
                transform: rotate(360deg);
              }
            }

            @keyframes checkmark {
              0% {
                height: 0;
                width: 0;
                opacity: 1;
              }
              20% {
                height: 0;
                width: 1.75em;
                opacity: 1;
              }
              40% {
                height: 3.5em;
                width: 1.75em;
                opacity: 1;
              }
              100% {
                height: 3.5em;
                width: 1.75em;
                opacity: 1;
              }
            }

            .success-checkmark {
              width: 80px;
              height: 115px;
              margin: 0 auto;
            }
            .success-checkmark .check-icon {
              width: 80px;
              height: 80px;
              position: relative;
              border-radius: 50%;
              box-sizing: content-box;
              border: 4px solid #4caf50;
            }
            .success-checkmark .check-icon::before {
              top: 3px;
              left: -2px;
              width: 30px;
              transform-origin: 100% 50%;
              border-radius: 100px 0 0 100px;
            }
            .success-checkmark .check-icon::after {
              top: 0;
              left: 30px;
              width: 60px;
              transform-origin: 0 50%;
              border-radius: 0 100px 100px 0;
              animation: rotate-circle 4.25s ease-in;
            }
            .success-checkmark .check-icon::before,
            .success-checkmark .check-icon::after {
              content: "";
              height: 100px;
              position: absolute;
              background: #ffffff;
              transform: rotate(-45deg);
            }
            .success-checkmark .check-icon .icon-line {
              height: 5px;
              background-color: #4caf50;
              display: block;
              border-radius: 2px;
              position: absolute;
              z-index: 10;
            }
            .success-checkmark .check-icon .icon-line.line-tip {
              top: 46px;
              left: 14px;
              width: 25px;
              transform: rotate(45deg);
              animation: icon-line-tip 0.75s;
            }
            .success-checkmark .check-icon .icon-line.line-long {
              top: 38px;
              right: 8px;
              width: 47px;
              transform: rotate(-45deg);
              animation: icon-line-long 0.75s;
            }
            .success-checkmark .check-icon .icon-circle {
              top: -4px;
              left: -4px;
              z-index: 10;
              width: 80px;
              height: 80px;
              border-radius: 50%;
              position: absolute;
              box-sizing: content-box;
              border: 4px solid rgba(76, 175, 80, 0.5);
            }
            .success-checkmark .check-icon .icon-fix {
              top: 8px;
              width: 5px;
              left: 26px;
              z-index: 1;
              height: 85px;
              position: absolute;
              transform: rotate(-45deg);
              background-color: #ffffff;
            }

            @keyframes rotate-circle {
              0% {
                transform: rotate(-45deg);
              }
              5% {
                transform: rotate(-45deg);
              }
              12% {
                transform: rotate(-405deg);
              }
              100% {
                transform: rotate(-405deg);
              }
            }
            @keyframes icon-line-tip {
              0% {
                width: 0;
                left: 1px;
                top: 19px;
              }
              54% {
                width: 0;
                left: 1px;
                top: 19px;
              }
              70% {
                width: 50px;
                left: -8px;
                top: 37px;
              }
              84% {
                width: 17px;
                left: 21px;
                top: 48px;
              }
              100% {
                width: 25px;
                left: 14px;
                top: 45px;
              }
            }
            @keyframes icon-line-long {
              0% {
                width: 0;
                right: 46px;
                top: 54px;
              }
              65% {
                width: 0;
                right: 46px;
                top: 54px;
              }
              84% {
                width: 55px;
                right: 0px;
                top: 35px;
              }
              100% {
                width: 47px;
                right: 8px;
                top: 38px;
              }
            }
          `}
        </style>
      </Wrapper>
    );
  }
}

const mapStateToProps = (state) => {
  return {
    reduxState: state,
  };
};

export default connect(mapStateToProps)(ActionResponseCheckout);
