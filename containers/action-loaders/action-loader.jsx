import React from "react";
import Router from "next/router";

import { connect } from "react-redux";
import _JSXStyle from "styled-jsx/style";

import {
  CANCEL_ICON,
  THEME_COLOR,
  WHITE_COLOR,
  CANCEL_ICON_WHITE,
} from "../../lib/config";
import Image from "../../components/image/image";
import Wrapper from "../../hoc/wrapper";

class ActionResponse extends React.Component {
  state = {
    open: false,
  };

  constructor(props) {
    super(props);
    this.openDialog = this.openDialog.bind(this);
  }

  openDialog = () => {
    this.setState({ open: true }, () => {
      document.getElementById("loadingMessage").style.display = "block";
      document.getElementById("circleLoader").style.display = "block";
    });
  };

  dialogClose = () => {
    this.setState({ open: false });
  };

  closeDialog = () => {
    this.props.handleResponseActions();
  };

  closeDialogReview = () => {
    this.props.handleResponseActions();
    Router.back();
  };

  closeDialogWithError = () => {
    // this.setState({ open: false });
    this.render();
    this.props.handleErrResponseActions();
  };

  componentDidMount() {
    this.props.onRef(this);
  }

  render() {
    let databox;
    this.state.open ? (databox = "block") : (databox = "none");
    let actionToCatch = null;

    const { currentIcon, isMobile } = this.props;
    return (
      <Wrapper>
        {isMobile ? (
          <div
            className="popup-Box-Overlay-Mobile scroller"
            style={{ display: databox, top: this.props.top || "0px" }}
          >
            <div
              className="popup-Box popUpBoxBtSplMobile popUpBoxStoreMobile"
              style={{ display: databox }}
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

                <div
                  className="text-center"
                  id="LoaderDiv"
                  role="tabpanel"
                  style={{ paddingTop: "16vh" }}
                >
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
                      <div
                        className="circle-loader load-complete mb-3"
                        id="circleLoader"
                      >
                        <div className="checkmark draw"></div>
                      </div>
                    )
                  ) : (
                    ""
                  )}
                  {this.props.actionErrMsg ? (
                    currentIcon ? (
                      <Image
                        src={currentIcon}
                        height="170px"
                        style={{ margin: "20px" }}
                        priority
                      ></Image>
                    ) : (
                      <div
                        className="circle-loader load-complete mb-3"
                        id="circleLoader"
                      >
                        <Image
                          src={CANCEL_ICON_WHITE}
                          height="60px"
                          style={{ margin: "20px" }}
                          priority
                        ></Image>
                      </div>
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
                  <div className="success-message" id="successMessage">
                    {this.props.successMsg}
                  </div>

                  {this.props.successMsg ? (
                    <button
                      className="btn btn-primary my-3"
                      onClick={this.closeDialog}
                      style={{
                        padding: "5px 25px",
                        background: THEME_COLOR,
                        color: "white",
                        border: "none",
                      }}
                    >
                      OK
                    </button>
                  ) : (
                    ""
                  )}

                  {this.props.actionErrMsg ? (
                    <button
                      className="btn btn-primary my-3"
                      onClick={this.closeDialogWithError}
                      style={{
                        padding: "5px 25px",
                        background: THEME_COLOR,
                        color: "white",
                        border: "none",
                      }}
                    >
                      OK
                    </button>
                  ) : (
                    ""
                  )}
                </div>
              </div>
            </div>
          </div>
        ) : (
          <div
            className="popup-Box-Overlay scroller"
            style={{ display: databox, top: this.props.top || "0px" }}
          >
            <div
              className="popup-Box popUpBoxBtSpl popUpBoxStore"
              style={{ display: databox }}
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

                <div
                  className="text-center"
                  id="LoaderDiv"
                  role="tabpanel"
                  style={{ paddingTop: "16vh" }}
                >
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
                      <div
                        className="circle-loader load-complete mb-3"
                        id="circleLoader"
                      >
                        <div className="checkmark draw"></div>
                      </div>
                    )
                  ) : (
                    ""
                  )}
                  {this.props.actionErrMsg ? (
                    currentIcon ? (
                      <Image
                        src={currentIcon}
                        height="170px"
                        style={{ margin: "20px" }}
                        priority
                      ></Image>
                    ) : (
                      <div
                        className="circle-loader load-complete mb-3"
                        id="circleLoader"
                      >
                        <Image
                          src={CANCEL_ICON_WHITE}
                          height="60px"
                          style={{ margin: "20px" }}
                          priority
                        ></Image>
                      </div>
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
                  <div className="success-message" id="successMessage">
                    {this.props.successMsg}
                  </div>

                  {this.props.successMsg ? (
                    <button
                      className="btn btn-primary my-3"
                      onClick={this.closeDialog}
                      style={{
                        padding: "5px 25px",
                        background: THEME_COLOR,
                        color: "white",
                        border: "none",
                      }}
                    >
                      OK
                    </button>
                  ) : (
                    ""
                  )}

                  {this.props.actionErrMsg ? (
                    <button
                      className="btn btn-primary my-3"
                      onClick={this.closeDialogWithError}
                      style={{
                        padding: "5px 25px",
                        background: THEME_COLOR,
                        color: "white",
                        border: "none",
                      }}
                    >
                      OK
                    </button>
                  ) : (
                    ""
                  )}
                </div>
              </div>
            </div>
          </div>
        )}

        <style jsx>
          {`
            .popup-Box {
              position: relative;
              z-index: 100;
              /* width: 800px; */
              /* top: 5%; */
              background: #fff;
              /* margin: 10px auto; */
              /* padding: 20px; */
              width: 65%;
            }

            .popup-Box-Overlay {
              position: fixed;
              z-index: 999;
              background: rgba(0, 0, 0, 0.4);
              width: 100%;
              height: 100vh;
              overflow-x: hidden;
              overflow-y: scroll;
            }

            .popup-Box-Overlay-Mobile{
              position: fixed;
              z-index: 999;
              background: rgba(0, 0, 0, 0.4);
              // width: 100%;
              height: 100vh;
              overflow-x: hidden;
              overflow-y: scroll;
            }

            .popUpBoxBtSpl {
              /* width: 100% !important; */
              border-radius: 4px;
            }

            .popUpBoxBtSplMobile{
              border-radius: 0px;
            }

            .popUpBoxStore {
              width: 100% !important;
              max-width: 100%;
              height: 100vh;
            }

            .popUpBoxStoreMobile {
              width: 100vw !important;
              max-width: 100%;
              height: 100vh;
            }


            .popUpBoxBtLayout {
              position: relative;
              /* padding-right: 24px;
                  padding-left: 24px; */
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

export default connect(mapStateToProps)(ActionResponse);
