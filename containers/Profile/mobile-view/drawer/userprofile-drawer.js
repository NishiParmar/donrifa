import React from "react";
import _JSXStyle from "styled-jsx/style";

// Content Components
import Context from "../../../../context/context";
import Wrapper from "../../../../hoc/wrapper";

// Material-UI Components
import { withStyles } from "@material-ui/core/styles";
import TextField from "@material-ui/core/TextField";

// Imported Components
import MobileHeader from "../../../../components/mobile-header/header";
import UserProfileInfo from "../userprofile";
import CustomSnackbar from "../../../../components/snackbar/snackbar";
import StaticMobileHeader from "../../../../containers/header/static-mobile-header";
import { MOBILE_LEFTARROW_LIGHT } from "../../../../lib/config";

// Redux Components
import { connect } from "react-redux";

const styles = (theme) => ({
  container: {
    display: "flex",
    flexWrap: "wrap",
  },
  textField: {
    width: "100%",
    margin: 0,
  },
  dense: {
    marginTop: 19,
  },
  menu: {
    width: 200,
  },
});

class UserProfile extends React.Component {
  state = {};


  handleback = () => {
    this.props.onClose("Profile");
  };

  render() {
    const { classes, UserProfiledata, locale } = this.props;

    return (
      <Context.Consumer>
        {(context) => {
          return (
            <Wrapper>
              <div className="userprofile_container">
                {/* Header Module */}
                <StaticMobileHeader
                  HeaderName={locale?.MyProfile}
                  onClose={this.handleback}
                  img={MOBILE_LEFTARROW_LIGHT}
                />

                {/* Profile Module */}
                <UserProfileInfo
                  onClose={this.props.onClose}
                  locale={locale}
                  // UserProfiledata={UserProfiledata}
                  handleUpdatedData={this.props.handleUpdatedData}
                  onclose={this.props.onclose}
                  Isopen={this.props.Isopen}
                  isProfileInfo={this.props.isProfileInfo}
                />
              </div>

              

              <style jsx>{`
                :global(.MuiDrawer-paper){
                  overflow-x: hidden;
                  overflow-y: auto;
                }
                .userprofile_container {
                  width: 100vw;
                }

                .heading {
                  font-size: 21px;
                }
              `}</style>
            </Wrapper>
          );
        }}
      </Context.Consumer>
    );
  }
}

const mapStateToProps = (state) => {
  return {
    selectedLang: state.selectedLang,
    locale: state.locale,
  };
};

export default connect(mapStateToProps)(withStyles(styles)(UserProfile));
