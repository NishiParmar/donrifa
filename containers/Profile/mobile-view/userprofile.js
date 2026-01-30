import React from "react";
import _JSXStyle from "styled-jsx/style";
import dynamic from "next/dynamic";

import Wrapper from "../../../hoc/wrapper";

// Material-UI Components
import { withStyles } from "@material-ui/core/styles";
import TextField from "@material-ui/core/TextField";
import APIcountry from "../../../lib/apiData.json";
// Assets && Color
import { THEME_COLOR, WHITE_COLOR, FONT_FAMILY_IM, BLACK_COLOR, Chevron_Left, PROFILE_ICON, PROFILE_BACK, FONT_FAMILY3_REGULAR } from "../../../lib/config";

// Imported Components
import UnlinkSocialAccount from "../../user-profile/profile-detail/unlink-socialAccount";
import { PureTextValidator, validatePhoneNumber } from "../../../lib/validation/validation";

import Success from "./success-drawer/success";
import fileUploaderSingle from "../../../lib/file-manager/signle-file-manager";

// Dyanamic import
const MainDrawer = dynamic(() => import("../../../components/Drawer/Drawer"),{ ssr: false });
const BottomDrawer = dynamic(() => import("../../../components/Drawer/bottom-drawer"),{ ssr: false });
const CircularProgressButton = dynamic(() => import("../../../components/loader/progress-loader"));
const ChangePassword = dynamic(() => import("./drawer/password-drawer"),{ ssr: false });
const ChangeName = dynamic(() => import("./drawer/changename-drawer"),{ ssr: false });
const ChangeEmail = dynamic(() => import("./drawer/changeemail-drawer"),{ ssr: false });
const ChangeBOB = dynamic(() => import("./drawer/changeDob-drawer"),{ ssr: false });
const ChangeMobile = dynamic(() => import("./drawer/changenumber-drawer"),{ ssr: false });
const ChangeNationality = dynamic(() => import("./drawer/changenationality-drawer"),{ ssr: false });
const ChangeGender = dynamic(() => import("./drawer/changeGender-drawer"),{ ssr: false });

// Services Components
import { NAME, PINCODE } from "../../../lib/input-control-data/input-definitions";
import { getUserProfile } from "../../../redux/actions/profile/profile";
import { FILE_UPLOAD_SIZE, CAMERA } from "../../../lib/config";

// Redux Components
import { connect } from "react-redux";

// International-Tel-Input
import IntlTelInput from "react-intl-tel-input";
import { SocialAccountLink, SocialAccountUnLink } from "../../../services/userAuth";
import { patchProfileData } from "../../../services/profile";
import { SHOW_SNACKBAR } from "../../../redux/actions/actionTypes";
import moment from "moment/moment";

let tempsignUpPayload = {};
const styles = (theme) => ({
  container: {
    display: "flex",
    flexWrap: "wrap",
  },
  textField: {
    width: "100%",
    margin: 0,
  },
  c_label: {
    fontFamily: FONT_FAMILY_IM,
  },
  dense: {
    marginTop: 19,
  },
  menu: {
    width: 200,
  },
});

class UserProfileInfo extends React.Component {
  state = {
    name: "Dom test",
    email: "domTest@gmail.com",
    Password: false,
    mobilenumber: false,
    inputpayload: {},
    Country: "",
    City: "",
    Logofile: "",
    CRfile: "",
    Password: false,
    MobileNumber: false,
    OfficeNumber: false,
    ContactNumber: false,
    Success: false,
    UserName: false,
    UserEmail: false,
    UserDob: false,
    showButton: false,
    isGoogleUnlink: false,
    isFacebookUnlink: false,
  };

  componentDidMount() {
    this.attachPhoneEvent(); // Event Module
  }

  // Used for Validation
  attachPhoneEvent = () => {
    validatePhoneNumber("regPhoneInput");
    validatePhoneNumber("AlterregPhoneInput");
  };

  // Open Profile Drawer
  OpenPasswordDrawer = () => {
    this.setState({ Password: true });
  };

  // Open Profile Drawer
  OpenmobilenumberDrawer = (key) => {
    this.setState({ mobilenumber: true, currentPhoneType: key });
  };

  // Open / Close User Name Module
  handleUserName = () => {
    this.setState({
      UserName: !this.state.UserName,
    });
  };

  // Open / Close User EMail Module
  handleUserEmail = () => {
    this.setState({
      UserEmail: !this.state.UserEmail,
    });
  };

  // Open / Close User Nationality Module
  handleNationalityDialog = () => {
    this.setState({ isNationality: !this.state.isNationality });
  };

  // Open / Close User Gender Module
  handleGenderDialog = () => {
    this.setState({ isGender: !this.state.isGender });
  };

  // Open / Close User DOB Module
  handleDobDialog = () => {
    this.setState({ UserDob: !this.state.UserDob });
  };

  // Used to Close Drawer
  CloseDrawer = () => {
    this.setState({ Password: false, mobilenumber: false });
  };

  // Function for input type
  handleChange = (name) => (event) => {
    let inputControl = event.target;
    tempsignUpPayload[[name]] = event.target.value && event.target.value.length > 0 ? event.target.value : " ";
    this.checkIfAddressFormValid();
    this.setState({
      inputpayload: tempsignUpPayload,
      [inputControl.name]: true,
    });
  };

  // Checking Validation
  checkIfAddressFormValid = () => {
    let isAddressFormValid = false;

    isAddressFormValid = this.state[NAME] == true && this.state[PINCODE] == true && this.state.isAddressSelected ? true : false;

    this.setState({ isAddressFormValid: isAddressFormValid });
  };

  handlegoogleLinkDialog = () => {
    this.setState({ isGoogleUnlink: !this.state.isGoogleUnlink });
  };
  handleLinkDialog = () => {
    this.setState({ isFacebookUnlink: !this.state.isFacebookUnlink });
  };
  handleGoogleLink = (response) => {
    // const { Userdata, locale } = this.props;
    let googleResponse = response;
    let payload = {
      googleId: googleResponse.googleId,
      socialType: 3,
    };
    SocialAccountLink(payload)
      .then((data) => {
        this.props.dispatch(getUserProfile());
      })
      .catch((err) => {});
  };
  responseFacebook = (response) => {
    let fbResponse = response;
    let payload = {
      facebookId: fbResponse.userID,
      socialType: 2,
    };
    SocialAccountLink(payload)
      .then((data) => {
        this.props.dispatch(getUserProfile());
      })
      .catch((err) => {});
  };
  handleFacebookUnLink = () => {
    let payload = {
      socialType: 2,
    };
    SocialAccountUnLink(payload)
      .then((data) => {
        this.props.dispatch(getUserProfile());
      })
      .catch((err) => {});
  };

  handleGoogleUnLink = () => {
    let payload = {
      socialType: 3,
    };
    SocialAccountUnLink(payload)
      .then((data) => {
        this.props.dispatch(getUserProfile());
      })
      .catch((err) => {});
  };

  // Upload a User Profile Image
  handleProfilePic = (event) => {
    let fileData = event.target.files;

    if (fileData && fileData[0] && (fileData[0].type == "image/jpeg" || fileData[0].type == "image/png" || fileData[0].type == "image/jpg")) {
      let reader = new FileReader();
      reader.onload = function (e) {
        var output = document.getElementById("profilepic");
        output.style.backgroundImage = `url(${e.target.result})`;
      };
      reader.readAsDataURL(event.target.files[0]);

      if (this.isFileSizeValid(fileData[0].size)) {
        this.setState({
          profilepic: event.target.files,
          fileErr: null,
          isDocValid: true,
          showButton: true,
        });
      } else {
        this.setState(
          {
            fileErr: "File size should be less than 1MB!",
            isDocValid: false,
          },
          () => {
            this.clearError();
          }
        );
      }
    } else {
      this.setState(
        {
          fileErr: "File format is invalid!",
          isDocValid: false,
        },
        () => {
          this.clearError();
        }
      );
    }
  };

  // Checking File Upload Validation
  isFileSizeValid = (size) => {
    return size <= FILE_UPLOAD_SIZE;
  };

  // Function for the API Call for Profile Pic Module to AWS
  uploadFilesProfile = (file) => {
    return new Promise((resolve, reject) => {
      fileUploaderSingle(file)
        .then((data) => {
          return resolve(data);
        })
        .catch((err) => {
          return reject(err);
        });
    });
  };

  getGenderType = (gender) => {
    if (gender == 1) {
      return "Male";
    } else if (gender == 2) {
      return "Female";
    } else if (gender == 3) {
      return "Others";
    } else {
      return "Select Your Gender";
    }
  };

  // Common Open Drawer
  OpenDrawer = (name, key, otherData) => {
    this.setState({ [name]: true, currentPhoneType: key, ...otherData });
  };

  // Common Close Drawer
  closeDrawers = (name) => {
    this.setState({ [name]: false });
  };

  // Start loader
  startLoader = () => {
    this.setState({ loading: true });
  };

  // Stop Loader
  stopLoader = () => {
    this.setState({ loading: false });
  };

  // Uploding Images to the AWS Module && API Call Module
  handleRetailerInfo = async () => {
    this.startLoader();

    let ProPic = "";

    // Profile Pic AWS Upload
    if (this.state.profilepic) {
      ProPic = await this.uploadFilesProfile(this.state.profilepic);
    }

    // Profile Pic Object
    let profilepicImg = {
      profilePic: ProPic,
    };

    let Apiresponse = this.props.UserProfiledata;
    let { firstName, mobile, email, profilePic, nationality,dateOfBirth } = Apiresponse;

    let finalpayload = {
      mobile: mobile,
      firstName: firstName,
      nationality :nationality,
      dateOfBirth :dateOfBirth,
      email: email,
      storeName: {},
      logoImages: {},
      profilePic: profilePic || "",
      officeNumber: {},
      websiteUrl: "",
      headOffice: {},
      citiesOfOperation: {},
      ...this.state.inputpayload,
    };

    // Profile Pic Key Value for API
    profilepicImg["profilePic"] ? (finalpayload["profilePic"] = profilepicImg["profilePic"]) : (finalpayload["profilePic"] = profilePic);

    patchProfileData(finalpayload)
      .then((data) => {
        this.stopLoader();
        this.setState({
          showButton: false,
        });
        this.props.dispatch({
          type: SHOW_SNACKBAR,
          data: {
            message: "User Profile Updated Succesfully.",
            variant: "success",
            timeout: 3000,
            horizontal: "left",
            vertical: "bottom",
            open: true,
          },
        });
        this.props.handleUpdatedData();
      })
      .catch((err) => {
        this.setState({
          showButton: false,
        });
        this.stopLoader();
        this.throwError(err.response);
      });
  };

  // Showing Error
  throwError = (errData) => {
    switch (errData ? errData.status : "DEFAULT") {
      case 400:
        this.props.dispatch({
          type: SHOW_SNACKBAR,
          data: {
            message: errData.data.message,
            variant: "error",
            timeout: 3000,
            horizontal: "left",
            vertical: "bottom",
            open: true,
          },
        });
        break;

      default:
        if (errData && errData.status === 500) {
          this.props.dispatch({
            type: SHOW_SNACKBAR,
            data: {
              message: errData.data.message,
              variant: "error",
              timeout: 3000,
              horizontal: "left",
              vertical: "bottom",
              open: true,
            },
          });
        } else {
          this.props.dispatch({
            type: SHOW_SNACKBAR,
            data: {
              message: errData.data.message,
              variant: "error",
              timeout: 3000,
              horizontal: "left",
              vertical: "bottom",
              open: true,
            },
          });
        }
        break;
    }

    setTimeout(() => {
      this.clearError();
    }, 10000);
  };

  // To Clear the error Message
  clearError = () => {
    setTimeout(() => {
      this.setState({ errMsg: null, fileErr: null });
    }, 3500);
  };

  render() {
    const { classes, UserProfiledata, locale } = this.props;
    const { handleChange } = this;
    const { firstName, mobileNumber, email, gender, nationality } = this.state.inputpayload;
    const { successMsg, loading, fileErr } = this.state;
    let Username = `${UserProfiledata?.firstName} ${UserProfiledata?.lastName}`;

    return (
      <Wrapper>
        <div className="col-12" style={{ marginTop: "55px" }}>
          {/* <h5 className="pb-3 m-0 profile_info">General Information</h5> */}

          {/* Profile Module */}
          <form>
            <label className="profilePictureLabel">
              <div className="pb-4 position-relative" id="profilepic">
                {this.state.profilepic ? (
                  <img src={CAMERA} className="user_camera" alt=""/>
                ) : (
                  <Wrapper>
                    {/* <img
                              src={PROFILE_ICON}
                              className="profileImg"
                            /> */}
                    <p className="changePhoto">{locale?.ChangePhoto}</p>
                  </Wrapper>
                )}
                <input
                  id="cmpRegImage"
                  type="file"
                  style={{ display: "none" }}
                  onChange={this.handleProfilePic}
                  accept="image/*,application/pdf,.doc,.docx,application/msword,application/vnd.openxmlformats-officedocument.wordprocessingml.document"
                />
              </div>

              {fileErr ? <p className="invalid_img">{fileErr}</p> : ""}
            </label>

            {/* Name Module */}
            <div className="position-relative" onClick={this.handleUserName}>
              <TextField
                id="standard-name"
                label={
                  <Wrapper>
                    <span style={{ fontWeight: "1000" }}>{locale?.Name}</span> <span className="redcir">*</span>
                  </Wrapper>
                }
                className={"c_textField"}
                value={Username}
                margin="normal"
                onKeyPress={PureTextValidator}
                name={NAME}
                disabled
              />
              <div className="profile_arrow">
                <img src={Chevron_Left} width="6px" alt=""/>
              </div>
            </div>

            {/* Email Module */}
            <div className="pb-3 position-relative" onClick={this.handleUserEmail}>
              <TextField
                id="standard-name"
                label={
                  <Wrapper>
                    <span style={{ fontWeight: "1000" }}>{locale?.Email_Address}</span> <span className="redcir">*</span>
                  </Wrapper>
                }
                className={"c_textField"}
                value={email || (UserProfiledata && UserProfiledata.email)}
                margin="normal"
                disabled
              />
              <div className="email_arrow">
                <img src={Chevron_Left} width="6px" alt=""/>
              </div>
            </div>

            {/* Phone Number Module */}
            <div className="pb-3 input_mobile position-relative" onClick={() => this.OpenDrawer("MobileNumber", 0)}>
              <label className="mob_number" htmlFor="phoneNum" style={{ fontWeight: "1000" }}>
                {locale?.phoneNumber} <span className="redcir">*</span>
              </label>
              <div className="rightside_arrow">
                <img src={Chevron_Left} width="6px" alt=""/>
              </div>
              <IntlTelInput
                preferredCountries={[(UserProfiledata && APIcountry[UserProfiledata.countryCode].code) || "AE"]}
                placeholder={UserProfiledata && UserProfiledata.mobile}
                name="phoneNum"
                containerClassName="intl-tel-input"
                // defaultCountry="ae"
                inputClassName="form-control phoneinputBox"
                disbled
                formatOnInit={true}
                separateDialCode={true}
                maxLength="10"
                fieldId={"regPhoneInput"}
                disabled={"true"}
              />
            </div>

            {/* Gender Module */}
            {/* <div
                      className="pb-3 position-relative"
                      onClick={this.handleGenderDialog}
                    >
                      <TextField
                        id="standard-name"
                        label={
                          <Wrapper>
                            <span style={{fontWeight: "1000"}}>{locale?.gender}</span> <span className="redcir">*</span>
                          </Wrapper>
                        }
                        className={"c_textField"}
                        value={
                          gender || (this.getGenderType(UserProfiledata && UserProfiledata.gender)) || 'Select Your gender'
                        }
                        margin="normal"
                        disabled
                      />
                      <div className="email_arrow">
                        <img src={Chevron_Left} width="6px" />
                      </div>
                    </div> */}

            {/* nationality Module */}
            <div className="pb-3 position-relative" onClick={this.handleNationalityDialog}>
              <TextField
                id="standard-name"
                label={
                  <Wrapper>
                    <span style={{ fontWeight: "1000" }}>{locale?.nationality}</span> <span className="redcir">*</span>
                  </Wrapper>
                }
                className={"c_textField"}
                value={nationality || (UserProfiledata && UserProfiledata.nationality) || locale?.SelectYourNationality}
                margin="normal"
                disabled
              />
              <div className="email_arrow">
                <img src={Chevron_Left} width="6px" alt=""/>
              </div>
            </div>

            {/* Date oF Birth */}
            <div className="pb-3 position-relative" onClick={this.handleDobDialog}>
              <TextField
                id="standard-name"
                label={
                  <Wrapper>
                    <span style={{ fontWeight: "1000" }}>{locale?.DOB}</span>
                  </Wrapper>
                }
                className={"c_textField"}
                value={moment(UserProfiledata && UserProfiledata?.dateOfBirth).format("DD-MM-YYYY") || "Add your Date Of Birth"}
                margin="normal"
                disabled
              />
              <div className="email_arrow">
                <img src={Chevron_Left} width="6px" alt=""/>
              </div>
            </div>
          </form>

          {/* Change password Module */}
          <div className="py-2 m-0 Change_pass">
            <CircularProgressButton btnCss="changePassCss" buttonText={locale?.ChangePwd} onClick={this.OpenDrawer.bind(this, "Password")} />
          </div>

          {/* Save btn Module */}
          {this.state.showButton ? (
            <div className="p-0 col-12 Save_btn">
              <CircularProgressButton buttonText={locale?.savebtn} onClick={this.handleRetailerInfo} loading={loading} />
            </div>
          ) : (
            ""
          )}
        </div>
        {/* Line Module */}
        <div className="col-12 product_line" />

        {/* <div className="col-12 Sec">
                    <div className="px-1 pt-3 pb-1 px-0 align-items-center ">
                      <h6 className="infoHeader">{"Connect Social Accounts"}</h6>
                    </div>
                    <div className="social_login px-0 col-12">
                      <div className="">
                        <div className="py-2">
                          <div className="d-flex align-items-center ">
                            <div className="background_css">
                              <img src={GOOGLE} width={15} />
                            </div>
                            <div className="connect_text pl-3">
                              <div className="gmail_account pt-1">
                                Gmail Account
                              </div>
                              {UserProfiledata?.googleId ? (
                                <div className="">
                                  <div className="d-flex align-items-center">
                                    <div className="linked">Linked</div>
                                    <img
                                      src={GREEN_WRITE}
                                      width={21}
                                      className="pl-2"
                                    />
                                  </div>
                                  <div
                                    className="connect_wrapper"
                                    onClick={this.handlegoogleLinkDialog}
                                  >
                                    Unlink
                                  </div>
                                </div>
                              ) : (
                                <div className="loginWithBtnGoogle">
                                  <GoogleLoginComponent
                                    onSuccess={this.handleGoogleLink}
                                    className="loginWithGooglefromProfile"
                                    buttonText={
                                      <div className="connect_wrapper">
                                        Connect
                                      </div>
                                    }
                                  />
                                </div>
                              )}
                            </div>
                          </div>
                        </div>
                        <div className="py-2">
                          <div className="d-flex align-items-center ">
                            <div className="background_css">
                              <img src={FB} width={10} />
                            </div>
                            <div className="connect_text pl-3">
                              <div className="gmail_account pt-1">
                                Facebook Account
                              </div>
                              {UserProfiledata?.facebookId ? (
                                <div className="">
                                  <div className="d-flex align-items-center">
                                    <div className="linked">Linked</div>
                                    <img
                                      src={GREEN_WRITE}
                                      width={21}
                                      className="pl-2"
                                    />
                                  </div>
                                  <div
                                    className="connect_wrapper"
                                    onClick={this.handleLinkDialog}
                                  >
                                    Unlink
                                  </div>
                                </div>
                              ) : (
                                <FacebookLogin
                                  appId={FB_APP_ID}
                                  autoLoad={false}
                                  fields="name,email,picture"
                                  callback={this.responseFacebook}
                                  textButton={
                                    <div className="connect_wrapper">Connect</div>
                                  }
                                  cssClass={"loginWithFBProfile"}
                                  // disableMobileRedirect={true}
                                />
                              )}
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                </div> */}

        {/* unlink social account Model */}
        <BottomDrawer open={this.state.isFacebookUnlink} onClose={this.handleLinkDialog}>
          <UnlinkSocialAccount title={locale?.FbConfirmation} cancelButtonText={locale?.cancelbtn} confirmButtonText={locale?.Ok} onConfirmation={this.handleFacebookUnLink} onCancellation={this.handleLinkDialog} locale={locale} />
        </BottomDrawer>

        {/* unlink social account Model */}
        <BottomDrawer open={this.state.isGoogleUnlink} onClose={this.handlegoogleLinkDialog}>
          <UnlinkSocialAccount title={locale?.GmailConfirmation} cancelButtonText={locale?.cancelbtn} confirmButtonText={locale?.Ok} onConfirmation={this.handleGoogleUnLink} onCancellation={this.handlegoogleLinkDialog} locale={locale} />
        </BottomDrawer>
        {/* Change Name Drawer */}
        <MainDrawer open={this.state.UserName}>
          <ChangeName UserProfiledata={this.props.UserProfiledata} handleUpdatedData={this.props.handleUpdatedData} onClose={this.handleUserName} locale={locale} />
        </MainDrawer>

        {/* Change Name Drawer */}
        <MainDrawer open={this.state.UserEmail}>
          <ChangeEmail UserProfiledata={this.props.UserProfiledata} handleUpdatedData={this.props.handleUpdatedData} onClose={this.handleUserEmail} locale={locale} />
        </MainDrawer>

        {/* Phone Number Drawer */}
        <MainDrawer open={this.state.MobileNumber}>
          <ChangeMobile
            UserProfiledata={this.props.UserProfiledata}
            handleUpdatedData={this.props.handleUpdatedData}
            CloseDrawer={this.CloseDrawer}
            currentPhoneType={this.state.currentPhoneType}
            onClose={this.closeDrawers}
            Isopen={this.OpenDrawer}
            isProfileInfo={this.props.isProfileInfo}
            locale={locale}
          />
        </MainDrawer>

        {/* nationality Drawer */}
        <MainDrawer open={this.state.isNationality}>
          <ChangeNationality onClose={this.handleNationalityDialog} isProfileInfo={this.props.isProfileInfo} UserProfiledata={this.props.UserProfiledata} handleUpdatedData={this.props.handleUpdatedData} locale={locale} />
        </MainDrawer>

        {/* nationality Drawer */}
        <MainDrawer open={this.state.isGender}>
          <ChangeGender onClose={this.handleGenderDialog} isProfileInfo={this.props.isProfileInfo} UserProfiledata={this.props.UserProfiledata} handleUpdatedData={this.props.handleUpdatedData} locale={locale} />
        </MainDrawer>

        {/* DOB Drawer */}
        <MainDrawer open={this.state.UserDob}>
          <ChangeBOB onClose={this.handleDobDialog} isProfileInfo={this.props.isProfileInfo} UserProfiledata={this.props.UserProfiledata} handleUpdatedData={this.props.handleUpdatedData} locale={locale} />
        </MainDrawer>

        {/* Password Drawer */}
        <MainDrawer open={this.state.Password}>
          <ChangePassword UserProfiledata={this.props.UserProfiledata} handleUpdatedData={this.props.handleUpdatedData} CloseDrawer={this.CloseDrawer} onClose={this.closeDrawers} Isopen={this.OpenDrawer} locale={locale} />
        </MainDrawer>

        {/* Sucees  Drawer */}
        <MainDrawer open={this.state.Success} onClose={this.closeDrawers.bind(this, "Success")}>
          <Success onClose={this.closeDrawers} Isopen={this.OpenDrawer} message={successMsg} />
        </MainDrawer>

        <style jsx>{`
          .profileImg {
            width: 100px;
            text-align: center;
            border-radius: 50%;
            position: absolute;
            left: 50%;
            transform: translate(-50%, 0);
            top: 120px;
          }
          .profile_info {
            //font-weight: 600;
          }

          :global(.MuiInputBase-input.Mui-disabled) {
            color: ${BLACK_COLOR} !important;
          }

          .rightside_arrow {
            position: absolute;
            right: 0;
            top: 30px;
            z-index: 99;
          }

          :global(.changePassCss) {
            background-color: ${THEME_COLOR} !important;
            color: ${WHITE_COLOR} !important;
            padding: 4px 16px !important;
          }

          .rightside_arrow i {
            font-size: 17px;
            color: ${THEME_COLOR};
          }

          #profilepic {
            width: 85px;
            height: 85px;
            background: url(${PROFILE_ICON});
            background-size: 100% auto;
            background-position: 50% 50%;
            background-repeat: no-repeat;
            border-radius: 50%;
            position: absolute;
            top: 120px;
            left: 50vw;
            transform: translate(-50%);
          }

          .changePhoto {
            color: ${THEME_COLOR};
            width: 100px;
            text-align: center;
            position: absolute;
            left: 50%;
            transform: translate(-50%, 0);
            bottom: -40px;
            z-index: 1;
          }

          .user_camera {
            color: ${THEME_COLOR};
            text-align: center;
            position: absolute;
            left: 50%;
            transform: translate(-50%, 0);
            bottom: -40px;
            z-index: 1;
          }

          .product_line {
            background: #f2f2f2;
            height: 7px;
          }

          .border_bottom {
            border-bottom: 1px solid var(--border-color2);
          }

          .linked {
            color: #47d0c1;
          }

          .connect_wrapper {
            font-size: 13px;
            //font-weight: 600;
            color: ${THEME_COLOR};
            cursor: pointer;
            background: var(--background-color);
          }

          .gmail_account {
            font-size: 13px;
            // font-weight: 500;
            color: var(--font-color);
          }

          .background_css {
            width: 50px;
            height: 50px;
            box-shadow: 0px 3px 6px #00000029;
            border-radius: 35px;
            opacity: 1;
            display: flex;
            justify-content: center;
            align-items: center;
            border: none;
            background: white;
          }

          :global(.c_textField .MuiInput-underline:before) {
            border-bottom: 1px solid #b3b3b3 !important;
          }

          .infoHeader {
            //font-weight: 600;
            color: var(--font-color);
          }

          .invalid_img {
            font-size: 13px;
            padding-top: 15px;
            margin: 0;
            color: red;
          }

          .email_arrow {
            position: absolute;
            right: 0;
            top: 35px;
          }

          .email_arrow > i {
            font-size: 17px;
            color: ${THEME_COLOR};
          }

          .profile_arrow {
            position: absolute;
            right: 0;
            top: 35px;
          }

          .profile_arrow > i {
            font-size: 17px;
            color: ${THEME_COLOR};
          }

          :global(.redcir) {
            color: red;
          }

          :global(.Save_btn) {
            position: sticky;
            bottom: 0;
            background: #fff;
            z-index: 999;
          }

          :global(.Save_btn > div > div > button) {
            background: ${THEME_COLOR};
            color: #fff;
            width: 100%;
            text-transform: none;
            border-radius: 25px !important;
          }

          :global(.Save_btn > div > div > button label) {
            font-family: ${FONT_FAMILY_IM};
          }
          .mob_number {
            text-transform: none;
            color: rgba(0, 0, 0, 0.54);
            padding: 0;
            font-size: 13px;
            font-family: ${FONT_FAMILY_IM};
            font-weight: normal;
            line-height: 1;
            letter-spacing: 0.00938em;
          }

          .form-control:focus {
            border-color: #9a9a9a !important;
            box-shadow: none !important;
          }

          .Change_pass {
            width: fit-content;
          }

          :global(.Change_pass > div > div) {
            padding: 0;
            margin: 0;
          }

          :global(.intl-tel-input.allow-dropdown.separate-dial-code.iti-sdc-3) {
            width: 100%;
          }

          :global(.MuiInput-underline:after) {
            border-bottom: 2px solid ${THEME_COLOR} !important;
          }

          :global(.MuiFormLabel-root.Mui-focused) {
            color: ${THEME_COLOR} !important;
          }

          :global(.input_mobile > div input) {
            background: #fff !important;
            border: none !important;
            border-bottom: 1px solid rgba(0, 0, 0, 0.42) !important;
            border-radius: initial !important;
            color: #000 !important;
            font-weight: 500 !important;
          }

          :global(.input_mobile > div input:focus) {
            outline: 0 !important;
            box-shadow: none !important;
            background-color: ${WHITE_COLOR} !important;
            color: ${THEME_COLOR} !important;
          }

          :global(.selected-flag) {
            background: #fff !important;
          }

          :global(.Change_pass > div > div button) {
            // font-weight: 500;
            color: #2F2F2F !important;
            font-size: 14px;
            background: none;
            box-shadow: none;
            border: 1px solid ${WHITE_COLOR};
            padding: 0;
            text-transform: uppercase;
            background-color: ${WHITE_COLOR} !important;
          }

          :global(.Change_pass > div > div button span) {
            font-family: ${FONT_FAMILY3_REGULAR} !important;
            // font-weight: 1000;
            text-transform: uppercase;
          }
          .profilePictureLabel {
            width: 100vw;
            min-height: 200px;
            background-size: 100% !important;
            background-repeat: no-repeat !important;
            position: relative;
            left: -10px;
            background: url(${PROFILE_BACK});
            margin-bottom: 20px;
          }
          :global(.Change_pass > div > div button:hover) {
            color: ${THEME_COLOR};
            border: 1px solid ${THEME_COLOR};
            background-color: ${WHITE_COLOR} !important;
            opacity: 1 !important;
          }

          :global(.Change_pass > div > div button:focus) {
            outline: none;
          }
          :global(.c_textField) {
            width: 100%;
          }
          :global(.c_textField label) {
            font-family: ${FONT_FAMILY_IM} !important;
          }
          :global(.c_textField div input) {
            font-weight: 1000 !important;
            font-family: ${FONT_FAMILY_IM} !important;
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
    UserProfiledata: state.userProfileData,
  };
};

export default connect(mapStateToProps)(withStyles(styles)(UserProfileInfo));
