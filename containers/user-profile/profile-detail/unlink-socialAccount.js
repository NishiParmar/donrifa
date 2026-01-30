import React from "react";
import { connect } from "react-redux";
import _JSXStyle from "styled-jsx/style";

import CustomLink from "../../../components/link/link";

import {
  CROSS,
  APP_NAME,
  THEME_COLOR,
  WHITE_COLOR,
  GREY_VARIANT_3
} from "../../../lib/config";
import { PROFILE_URL } from "../../../fixtures/path/path";
import { logOut } from "../../../lib/user-actions/logout-user";

// Re-usable Components
import Model from "../../../components/model/model";
import Context from "../../../context/context";
import Image from "../../../components/image/image";
import Button from "../../../components/button/button";

// Containers

class unlinkSocialAccount extends React.Component {
  state = {
    authOpen: false
  };

  openmodal = () => {
    this.setState({ authOpen: true });
  };

  closemodal = () => {
    this.setState({ authOpen: false }, () => {});
  };

  componentDidMount = () => {
    this.props.onRef ? this.props.onRef(this) : "";
  };

  handleConfirmation = () => {
      this.props.onConfirmation();
      this.props.onCancellation();
  }

  render() {
    const {
      locale,
      userProfileData,
      title,
      message,
      onConfirmation,
      onCancellation,
      confirmButtonText,
      cancelButtonText,
    } = this.props;

    return (
      <>
          <div className="col-12" style={{ padding: "15px 25px" }}>
            <h6 style={{ textTransform: "capitalize" }} className="py-4">{title}</h6>

            {message && (<p className="mainContent">
              <a>{message}</a>
            </p>)}

            <div className="logoutBtnContainer text-center d-flex">
              <Button
                onClick={onCancellation}
                className="logoutBtn form-control"
                style={{
                  border: "none",
                  padding: "5px 15px",
                  background: GREY_VARIANT_3,
                  color: WHITE_COLOR,
                  borderRadius: "4px",
                  fontSize: "14px"
                }}
              >
                {cancelButtonText || locale?.cancelbtn}
              </Button>

              <Button
                onClick={this.handleConfirmation}
                className="logoutBtn form-control"
                style={{
                  border: "none",
                  padding: "5px 15px",
                  background: THEME_COLOR,
                  color: WHITE_COLOR,
                  borderRadius: "4px",
                  fontSize: "14px",
                  marginLeft: "25px"
                }}
              >
                {confirmButtonText || locale?.deletebtn}
              </Button>
            </div>
          </div>

        <style>
          {`
            .drawerCloseBtn:hover{
                cursor: pointer
            }

            .viewMoreLink{
                font-size: 12px;
                color: ${THEME_COLOR} !important;
            }

            .mainContent{
                margin: 25px 0;
                font-size: 14px;
                font-weight: 400;
            }

            .logoutBtnContainer {
              margin: 15px 0;
              margin-bottom: 10px;
            }

          

            `}
        </style>
      </>
    );
  }
}

const mapStateToProp = state => {
  return {
    userProfileData: state.userProfileData,
    locale: state.locale
  };
};

export default connect(mapStateToProp)(unlinkSocialAccount);
