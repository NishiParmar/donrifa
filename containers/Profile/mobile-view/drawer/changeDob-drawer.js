import React from "react";
import _JSXStyle from "styled-jsx/style";

import Wrapper from "../../../../hoc/wrapper";

// Material-UI Components
import { withStyles } from "@material-ui/core/styles";
import TextField from "@material-ui/core/TextField";

// Imported Components
import CircularProgressButton from "../../../../components/loader/progress-loader";
import StaticMobileHeader from "../../../header/static-mobile-header";
import { THEME_COLOR } from "../../../../lib/config";

// Redux Components
import { connect } from "react-redux";

// Services Components
import { STORE_EMAIL } from "../../../../lib/input-control-data/input-definitions";
import { patchProfileData } from "../../../../services/profile";
import moment from "moment/moment";
import { SHOW_SNACKBAR } from "../../../../redux/actions/actionTypes";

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

let tempsignUpPayload = {};

class ChangeBOB extends React.Component {
  state = {
    selectedDate: new Date(),
    currentDate: this.props.UserProfiledata && this.props.UserProfiledata?.dateOfBirth,
    inputpayload: {},
  };

 

  handleDateChange =(event) => {
    let inputControl = event.target.value;
    this.setState({
      currentDate :inputControl,
    },() => {
      tempsignUpPayload[["dateOfBirth"]] = this.state.currentDate
      this.setState({
        inputpayload: tempsignUpPayload,
      })
    })
    
   
  };

  

  // Uploding Images to the AWS Module && API Call Module
  handleSaveDoB = () => {
    let Apiresponse = this.props.UserProfiledata;
    let { firstName, mobile, email, profilePic, lastName, nationality,dateOfBirth } = Apiresponse;
    let finalpayload = {
      nationality: this.state.inputpayload && this.state.inputpayload.nationality
                    ? this.state.inputpayload.nationality : nationality,
      mobile: mobile,
      firstName: firstName,
      lastName: lastName,
      dateOfBirth :this.state.inputpayload && this.state.inputpayload.dateOfBirth,
      email: email,
      storeName: {},
      logoImages: {},
      profilePic: profilePic || "",
      officeNumber: {},
      websiteUrl: "",
      headOffice: {},
      citiesOfOperation: {},
    };
   
    patchProfileData(finalpayload)
    .then((data) => {
      this.props.dispatch({
        type:SHOW_SNACKBAR,
        data:{
          message: "User Profile Updated Succesfully.",
          variant: "success",
          timeout: 3000,
          horizontal: "left",
          vertical: "bottom",
          open:true,
        }
      });
      this.props.handleUpdatedData();
      this.props.onClose();
    })
    .catch((err) => {
      // this.throwError(err.response);
      this.props.onClose();
    });
  };

  render() {
    const { locale } = this.props;
    return (
        <Wrapper>
          <div className="password_container">
            {/* Header Module */}
            <StaticMobileHeader
              HeaderName={locale?.DOB}
              onClose={this.props.onClose}
            />

            {/* Heading Profile Module */}
            <div className="py-4 col-12" style={{ marginTop: "50px" }}>
              <from>
              <label className="inputLabel m-0">{locale?.DOB}</label>
                <TextField
                  id="standard-DOB"
                  value={moment(this.state.currentDate).format("YYYY-MM-DD")}
                  onChange={(e) => this.handleDateChange(e)}
                  inputProps={{ max: `${moment(this.state.selectedDate).format("YYYY-MM-DD")}` }}
                  className={"c_textField"}
                  type="date"
                  margin="normal"
                  name={"DOB"}
                />

                {/* btn Module */}
                <div className="change_btn">
                  <CircularProgressButton
                    buttonText={locale?.ChangeDOB}
                    onClick={this.handleSaveDoB}
                  />
                </div>
              </from>

            </div>
          </div>

          <style jsx>{`
            .password_container {
              width: 100vw;
            }

            .errMessage {
              font-size: 12px;
              color: red;
            }

            :global(.change_btn > div > div > button) {
              background: ${THEME_COLOR};
              border-radius: 25px;
              height: 40px;
              color: #2F2F2F;
              width: 100%;
              text-transform: none;
            }
          `}</style>
        </Wrapper>
    );
  }
}

const mapStateToProps = (state) => {
  return {
    selectedLang: state.selectedLang,
    locale: state.locale,
  };
};

export default connect(mapStateToProps)(withStyles(styles)(ChangeBOB));
