import React from "react";
import { connect } from "react-redux";
import dynamic from "next/dynamic";
import CustomLink from "../../components/link/link";

import { THEME_COLOR, WHITE_COLOR } from "../../lib/config";

// Re-usable Components
const Model = dynamic(() => import("../../components/model/model"),{ ssr: false });
import Button from "../../components/button/button";

// Containers

class AccountVerification extends React.Component {
  state = {
    authOpen: false,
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

  handleLogoutCall = async () => {
    const LogoutUser = await import("../../lib/user-actions/logout-user");
    LogoutUser.logOut();
  }

  render() {
    const { locale, userProfileData } = this.props;

    return (
      <>
        {this.state.authOpen && <Model open={this.state.authOpen} onClose={this.closemodal}>
          <div className="col-12" style={{ padding: "15px 25px" }}>
            <h6 style={{ textTransform: "capitalize" }}>
              {locale ? locale.hi : ""} ,{" "}
              {userProfileData && userProfileData.name
                ? userProfileData.name
                : "User"}
            </h6>

            <p className="mainContent">
              {/* Your profile in under verification by our operation team, We'll
              notify you once your account is active. Stay Tuned! */}
              {/* <CustomLink href={PROFILE_URL}> */}
              <a>{locale ? locale.profilePendingMsg : ""}</a>
              {/* </CustomLink> */}
            </p>

            <CustomLink href={"/contact"}>
              <a className="viewMoreLink">Contact Us</a>
            </CustomLink>

            <div className="logoutBtnContainer">
              <Button
                onClick={this.handleLogoutCall}
                className="logoutBtn"
                style={{
                  border: "none",
                  padding: "5px 15px",
                  background: THEME_COLOR,
                  color: WHITE_COLOR,
                  borderRadius: "4px",
                  fontSize: "14px",
                }}
              >
                Logout
              </Button>
            </div>
          </div>
        </Model>}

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

const mapStateToProp = (state) => {
  return {
    userProfileData: state.userProfileData,
    locale: state.locale,
  };
};

export default connect(mapStateToProp)(AccountVerification);
