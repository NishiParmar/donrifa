// Main React Components
import React, { Component } from "react";
import Context from "../../../context/context";
import { connect } from "react-redux";
import Head from "next/head";

// Material-UI Components
import { withStyles } from "@material-ui/core/styles";

// International-Tel-Input
import IntlTelInput from "react-intl-tel-input";

// images Components
import {
  GREY_VARIANT_5,
  BG_LightGREY_COLOR,
  WHITE_COLOR,
  AddProfilePic,
  THEME_COLOR,
  BLACK_COLOR,
  Edit,
  FONT_FAMILY,
  FONT_FAMILY_IM,
  THEME_COLOR_LIGHT,
  FILE_UPLOAD_SIZE,
  RETAILER_TYPE,
  GOOGLE,
  FB,
  Cart_Free,
  FB_APP_ID,
  GREEN_WRITE,
  FONT_FAMILY_LIGHT,
} from "../../../lib/config";
import Wrapper from "../../../hoc/wrapper";
import { Form, FormGroup } from "reactstrap";
import FacebookLogin from "react-facebook-login";
import dynamic from "next/dynamic";
// imported Components
import InputBox from "../../../components/input-box/input-box";
import ModalComp from "../../../components/model/model";
import EditEmailModal from "./edit-email";
import EditFirstNameModal from "./edit-firstname";
import EditLastNameModal from "./edit-lastname";
import EditGenderModal from "./edit-gender";
import EditNationalityModal from "./edit-nationality";
import UnlinkSocialAccount from "./unlink-socialAccount";
import EditPassModal from "./edit-password";
import EditPhoneNumModal from "./edit-mobile";
import { FEMALE_LABEL, MALE_LABEL, NAME, OTHER_LABEL } from "../../../lib/input-control-data/input-definitions";
import fileUploaderSingle from "../../../lib/file-manager/signle-file-manager";
import CircularProgressButton from "../../../components/loader/progress-loader";
import { patchProfileData } from "../../../services/profile";
import { PureTextValidator } from "../../../lib/validation/validation";
import {
  authUserLogin,
  SocialAccountLink,
  SocialAccountUnLink,
} from "../../../services/userAuth";
// import GoogleLogin from "react-google-login";
import { GoogleLogin } from "@react-oauth/google";
import { GoogleOAuthProvider } from "@react-oauth/google";
import { getUserProfile } from "../../../redux/actions/profile/profile";
import { DEFAULT_FEMALE_TYPE, DEFAULT_MALE_TYPE, DEFAULT_OTHER_GENDER_TYPE } from "../../../fixtures/address/labels";
import { SHOW_SNACKBAR } from "../../../redux/actions/actionTypes";
const GoogleLoginComponent = dynamic(
  () => import("../../../containers/authmodals/auth-forms/googleAuth.js"),
  {
    ssr: false,
  }
);

const styles = (theme) => ({
  container: {
    display: "flex",
    flexWrap: "wrap",
  },
  textField: {
    marginLeft: 0,
    marginRight: 0,
    width: 450,
    marginTop: 15,
  },
  textFieldinner: {
    marginLeft: 0,
    marginRight: 0,
    width: 175,
    marginTop: 15,
  },
  root: {
    display: "flex",
    flexWrap: "wrap",
    boxShadow: "none",
  },
  formControl: {
    margin: theme.spacing.unit,
    minWidth: 380,
    marginRight: 0,
    marginLeft: 0,
  },
  selectEmpty: {
    marginTop: theme.spacing(2),
  },
  textField: {
    width: 380,
    marginTop: 0,
    marginBottom: 0,
  },
  root: {
    display: "flex",
    justifyContent: "center",
    flexWrap: "wrap",
    boxShadow: "none",
    fontFamily: FONT_FAMILY,
    padding: theme.spacing.unit / 2,
  },
  chip: {
    marginTop: "0",
    marginRight: "0",
    fontFamily: FONT_FAMILY,
  },
});
class ProfileDetail extends Component {
  constructor(props) {
    super(props);
    this.state = {
      inputpayload: {},
      openEmailmodal: false,
      openProfile: false,
      openPassmodal: false,
      openPhoneNummodal: false,
      openOfficePhoneNummodal: false,
      cityopration: false,
      isretailer: true,
      chipData: [],
      date: {},
      isDateSelected: false,
      FirstName: false,
      LastName: false,
      isFacebookUnlink: false,
      selectedDate: new Date(),
      companyInfoPayload: {},
      udaptecityopration: false,
      loading: false,
      isDocValid: false,
      en: "",
      currentphonetype: false,
      isGoogleUnlink: false,
      contactInfoPayload: {},
      isFormValid: false,
      isGender: false,
      isNationality: false,
    };
  }

  componentDidMount() {
    this.setState({
      openProfile: true,
    });

    setTimeout(() => {
      if (
        this.props.Userdata &&
        this.props.Userdata.headOffice &&
        this.props.Userdata.headOffice.headOfficeAddress
      ) {
        if (
          this.props.Userdata &&
          this.props.Userdata.headOffice.headOfficeAddress ===
          this.props.Userdata.headOffice.headOfficeAddress
        ) {
          let otherTextBox = document.getElementById("user-address-box");
          if (otherTextBox) {
            otherTextBox.style.display = "block";
            otherTextBox.value = this.props.Userdata
              ? this.props.Userdata.headOffice.headOfficeAddress
              : "";
          }
        } else {
        }
      }
      return {};
    }, 2000);

    // Set State the Value from API to Locale State
    setTimeout(() => {
      this.setState(
        {
          UserData: this.props.Userdata,
        },
        () => {
          if (
            this.state.UserData &&
            this.state.UserData.userType == RETAILER_TYPE
          ) {
            let inputpayload = this.state.UserData;
            let { firstName, profilePic } = inputpayload;
            this.setState({
              firstName: firstName,
              isDocValid: profilePic ? true : false,
            });
          } else if (this.state.UserData && this.state.UserData.userType) {
            let inputpayload = this.state.UserData;
            let {
              firstName,
              storeName,
              gender,
              websiteUrl,
              headOffice,
              nationality,
              contactPersonName,
              contactPersonEmail,
              profilePic,
            } = inputpayload;
            this.setState({
              firstName: firstName ? firstName : "",
              gender: gender ? gender : "",
              nationality: nationality ? nationality : "",
              storeName: storeName ? storeName.en : "",
              headOfficeAddress: headOffice ? headOffice.headOfficeAddress : "",
              websiteUrl: websiteUrl ? websiteUrl : "",
              contactPersonName: contactPersonName ? contactPersonName : "",
              contactPersonEmail: contactPersonEmail ? contactPersonEmail : "",
              isDocValid: profilePic ? true : false,
            });
          }
        }
      );
    }, 1500);
  }

  // Managing gender type selection change
  handleGenderInput = (event) => {
    let tempProfileEditPayload = this.state.inputpayload;
    // the input box in which users will enter "other" gender

    // send tagged as label, if user has selected other, then send the text which user has entered in input box
    // tempProfileEditPayload["taggedAs"] = event.target.value;

    // get the selected gender id, if any
    // tempProfileEditPayload["genderId"] = this.props.selectedgender && this.props.selectedgender._id;

    // based on the gender type selection, manage the flow and api payload
    switch (event.target.value) {
      case MALE_LABEL:
        tempProfileEditPayload["gender"] = DEFAULT_MALE_TYPE;
        break;
      case FEMALE_LABEL:
        tempProfileEditPayload["gender"] = DEFAULT_FEMALE_TYPE;
        break;
      case OTHER_LABEL:
        tempProfileEditPayload["gender"] = DEFAULT_OTHER_GENDER_TYPE;
        break;
    }
    // this.checkIfgenderFormValid()
    this.setState({
      inputpayload: tempProfileEditPayload,
      gender: tempProfileEditPayload["gender"],
    }, () => this.checkIfFormValid());
  }

  handleChangeNationality = (event) => {
    let tempProfileEditPayload = this.state.inputpayload;
    tempProfileEditPayload['nationality'] = event.target.value;

    let Apiresponse = this.props.Userdata;
    let { nationality, gender } = Apiresponse;
    this.setState({
      inputpayload: tempProfileEditPayload,
      ['nationality']: event.target.value
    }, () => this.checkIfFormValid());
  }

  // Function for all Input Module
  handleOnchangeInput = (name) => (e) => {
    let temppayload = this.state.inputpayload;
    temppayload[[name]] = e.target.value && e.target.value.length > 0 ? e.target.value : "";
      
    this.setState({ inputpayload: temppayload }, () => {
      this.checkIfFormValid();
    });
  };

  // Function for all Input for Mobile Number Module
  handleOnchangePhone = (status, valuenumber) => {
    let temppayload = this.state.inputpayload;
    temppayload["phoneNum"] = valuenumber;
    this.setState({ inputpayload: temppayload });
  };

  //Function for Email/Phone Model
  handleEditPhoneNum = (currentdata) => {
    this.setState(
      {
        currentphonetype: currentdata,
      },
      () => {
        this.openphone();
      }
    );
  };

  // Common Close Model
  CloseModal = () => {
    this.setState({
      openEmailmodal: false,
      openPassmodal: false,
      openPhoneNummodal: false,
    });
  };

  // Merging the Payload
  handleModeldata = (otherData) => {
    let temppayload = this.state.inputpayload;
    this.setState({
      inputpayload: { ...temppayload, ...otherData },
    });
  };

  // Checking File Upload Validation
  isFileSizeValid = (size) => {
    return size <= FILE_UPLOAD_SIZE;
  };

  // Start loader
  startLoader = () => {
    this.setState({ loading: true });
  };

  // Stop Loader
  stopLoader = () => {
    this.setState({ loading: false });
  };
  handleEditFirstName = () => {
    this.setState({ FirstName: !this.state.FirstName });
  };
  handleEditLastName = () => {
    this.setState({ LastName: !this.state.LastName });
  };
  handleLinkDialog = () => {
    this.setState({ isFacebookUnlink: !this.state.isFacebookUnlink });
  };
  handlegoogleLinkDialog = () => {
    this.setState({ isGoogleUnlink: !this.state.isGoogleUnlink });
  };
  handleGenderDialog = () => {
    this.setState({ isGender: !this.state.isGender });
  }
  handleNationalityDialog = () => {
    this.setState({ isNationality: !this.state.isNationality });
  }
  
  // Open Email Model
  handleEditEmail = () => {
    this.setState({
      openEmailmodal: true,
    });
  };

  // Open Password Model
  handleEditPass = () => {
    this.setState({
      openPassmodal: true,
    });
  };

  // Open Email/Phone Model
  openphone = () => {
    this.setState({ openphone: !this.state.openphone });
  };
  
  // Updating the Country List Accroding to the User Selection
  updateOpenCountry = (data) => {
    this.setState({ udaptecityopration: true, currentcountry: data });
  };

  // Close Country Drawer
  updateCloseCountry = () => {
    this.setState({ udaptecityopration: !this.state.udaptecityopration });
  };

  // Close Email/Phone Model
  // closephone = () => {
  //   this.setState({ openphone: false });
  // };

  // handleEditFirstNameClose = () => {
  //   this.setState({ FirstName: false });
  // };
  // handleEditLastNameClose = () => {
  //   this.setState({ LastName: false });
  // };
  getGenderType = (gender) => {
    if(gender == 1){
      return 'Male'
    } else if (gender == 2) {
      return 'Female'
    } else if (gender == 3) {
      return 'Others'
    } else {
      return 'Select Your Gender'
    }
  }

  // Sending User Headoffice Address to the Location Module
  getHeadOfficeAddress = (userData) => {
    return userData && userData.headOffice
      ? userData.headOffice.headOfficeAddress
      : "";
  };

  // Upload a User Profile Image
  handleProfilePic = (event) => {
    let fileData = event.target.files;

    if (
      fileData &&
      fileData[0] &&
      (fileData[0].type == "image/jpeg" ||
        fileData[0].type == "image/png" ||
        fileData[0].type == "image/jpg")
    ) {
      let reader = new FileReader();
      reader.onload = function (e) {
        var output = document.getElementById("profilepic");
        output.style.backgroundImage = `url(${e.target.result})`;
      };
      reader.readAsDataURL(event.target.files[0]);

      if (this.isFileSizeValid(fileData[0].size)) {
        this.setState(
          {
            profilepic: event.target.files,
            fileErr: null,
            isDocValid: true,
          },
          () => {
            this.checkIfFormValid();
          }
        );
      } else {
        this.setState(
          {
            fileErr: "File size should be less than 1MB!",
            isDocValid: false,
          },
          () => {
            this.checkIfFormValid();
          }
        );
      }
    } else {
      this.setState(
        {
          fileErr:
            "File format is invalid! Company document should be either image or pdf",
          isDocValid: false,
        },
        () => {
          this.checkIfFormValid();
        }
      );
    }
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

  // Funtion for form validation
  checkIfFormValid = () => {
    let isFormValid = false;
    
    isFormValid =
    this.state["firstName"] || this.state.isDocValid ? true : false;
    this.setState({ isFormValid: isFormValid });
  };

  // Patch Profile API Call
  handlepatchProfile = async () => {
    let ProPic = "";

    this.startLoader();

    if (this.state.profilepic) {
      ProPic = await this.uploadFilesProfile(this.state.profilepic);
    }

    let profilepicImg = {
      profilePic: ProPic,
    };

    let Apiresponse = this.props.Userdata;
    let { firstName, mobile, email, profilePic, nationality, gender } = Apiresponse;

    let finalpayload = {
      nationality: this.state.inputpayload && this.state.inputpayload.nationality
                    ? this.state.inputpayload.nationality : nationality,
      gender: this.state.inputpayload && this.state.inputpayload.gender ? this.state.inputpayload.gender : gender,
      mobile: mobile,
      firstName: firstName,
      email: email,
      logoImages: {},
      profilePic: profilePic || "",
      officeNumber: {},
      websiteUrl: "",
      headOffice: {},
      citiesOfOperation: {},
      ...this.state.inputpayload,
    };

    profilepicImg["profilePic"]
      ? (finalpayload["profilePic"] = profilepicImg["profilePic"])
      : (finalpayload["profilePic"] = profilePic);

    patchProfileData(finalpayload)
      .then((data) => {
        this.props.handleUpdatedData();
        this.stopLoader();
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
        this.setState({ isFormValid: false });
        if(this.state.FirstName){
          this.handleEditFirstName();
        } else if(this.state.LastName) {
          this.handleEditLastName();
        } else if (this.state.isGender) {
          this.handleGenderDialog();
        } else if (this.state.isNationality) {
          this.handleNationalityDialog();
        }
      })
      .catch((err) => {
        this.stopLoader();
        this.props.dispatch({
          type:SHOW_SNACKBAR,
          data:{
            message: "Some error occurred.",
          variant: "error",
            timeout: 3000,
            horizontal: "left",
            vertical: "bottom",
            open:true,
          }
        });
      });
  };

  // Google Response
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
      .catch((err) => { });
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
      .catch((err) => { });
  };
  handleFacebookUnLink = () => {
    let payload = {
      socialType: 2,
    };
    SocialAccountUnLink(payload)
      .then((data) => {
        this.props.dispatch(getUserProfile());
      })
      .catch((err) => { });
  };

  handleGoogleUnLink = () => {
    let payload = {
      socialType: 3,
    };
    SocialAccountUnLink(payload)
      .then((data) => {
        this.props.dispatch(getUserProfile());
      })
      .catch((err) => { });
  };

  render() {
    const { handleOnchangeInput, handleOnchangePhone, handleEditPhoneNum, handleGenderDialog, handleNationalityDialog } =
      this;
    const { Userdata, locale } = this.props;
    const { firstName, lastName } = this.state.inputpayload;
    const { loading } = this.state;

    const Header = (
      <div className="sticky-profile-header">
        <div className="row w-100 align-items-center">
          <div className="col-6">
            <h6 className="m-0 infoHeader">Account Settings</h6>
          </div>
          <div className="col-6 text-right submit_btn">
            <CircularProgressButton
              buttonText={"Save Changes"}
              onClick={this.handlepatchProfile}
              loading={loading}
              disabled={!this.state.isFormValid}
              styles={{
                fontSize: "13px",
                textTransform: "capitalize",
                fontFamily: FONT_FAMILY_IM,
                borderRadius: "24px",
              }}
            />
          </div>
        </div>
      </div>
    );

   
    return (
      <Wrapper>
        <Head>
          <link rel="stylesheet" href="/css/other/phone-input.css" />
        </Head>

        <Context.Provider value={{ locale: locale }}>
          {this.state.openProfile ? (
            <div>
              <div className="ProfileDetails">
                {/* Header Section */}
                {/* {Header}
                <div className="col-12 Sec border-bottom main_sec py-2">
                  <div className="row py-3 px-4 align-items-center">
                    <label className="profilePictureLabel">
                      <div className="pb-4 position-relative" id="profilepic">
                        {this.state.profilepic ? (
                          <img
                            className="add_profile"
                            src={AddProfilePic}
                          ></img>
                        ) : (
                          <Wrapper>
                            <img
                              src={Userdata ? Userdata.profilePic : ""}
                              width="80px"
                              height="80px"
                              style={{
                                objectFit: "cover",
                                borderRadius: "5px",
                              }}
                            ></img>
                            <img
                              className="add_profile"
                              src={AddProfilePic}
                            ></img>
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
                    </label>

                    <div className="ProfileName d-flex flex-column">
                      <h6>
                        {Userdata && Userdata.firstName}{" "}
                        {Userdata && Userdata.lastName}
                      </h6>
                      <span>
                        {Userdata && Userdata.countryCode}
                        {Userdata && Userdata.mobile}
                      </span>
                      <span>{Userdata && Userdata.email}</span>
                    </div>
                  </div>
                </div> */}
                <div className="col-12 p-0">
                  <div className="row pb-3 m-0 pt-2 px-0 align-items-center border-bottom ">
                    <h6 className="infoHeader">{locale?.ACCOUNTINFORMATION}</h6> 
                  </div>

                  <div className="col-12">
                    <div className="row align-items-center border-bottom py-4">
                      <div className="col-5">
                        <div className="test_filed">{locale?.FirstName}</div>
                      </div>
                      <div className="col-3">
                        <div className="result_filed text-capitalize">
                          {Userdata && Userdata.firstName}
                        </div>
                      </div>
                      <div className="col-4 text-right">
                        <div
                          className="edit_filed"
                          onClick={this.handleEditFirstName}
                        >
                          {locale?.edit}
                        </div>
                      </div>
                    </div>
                    <div className="row align-items-center border-bottom py-4">
                      <div className="col-5">
                        <div className="test_filed">{locale?.LastName}</div>
                      </div>
                      <div className="col-3">
                        <div className="result_filed text-capitalize">
                          {Userdata && Userdata.lastName}
                        </div>
                      </div>
                      <div className="col-4 text-right">
                        <div
                          className="edit_filed"
                          onClick={this.handleEditLastName}
                        >
                           {locale?.edit}
                        </div>
                      </div>
                    </div>
                    
                    <div className="row align-items-center border-bottom py-4">
                      <div className="col-5">
                        <div className="test_filed">{locale?.phoneNumber}</div>
                      </div>
                      <div className="col-3">
                        <div className="result_filed">
                          {Userdata && Userdata.countryCode}{" "}
                          {Userdata && Userdata.mobile}
                        </div>
                      </div>
                      <div className="col-4 text-right">
                        <div
                          className="edit_filed"
                          onClick={() => handleEditPhoneNum("mobile")}
                        >
                           {locale?.edit}
                        </div>
                      </div>
                    </div>

                    {/* GENDER SECTION */}
                    {/* <div className="row align-items-center border-bottom py-4">
                      <div className="col-5">
                        <div className="test_filed">{locale?.gender}</div>
                      </div>
                      <div className="col-3">
                        <div className="result_filed">
                          {this.getGenderType(Userdata && Userdata.gender)}
                        </div>
                      </div>
                      <div className="col-4 text-right">
                        <div
                          className="edit_filed"
                          onClick={() => handleGenderDialog()}
                        >
                           {locale?.edit}
                        </div>
                      </div>
                      </div> */}

                    <div className="row align-items-center border-bottom py-4">
                      <div className="col-5">
                        <div className="test_filed">{locale?.nationality}</div>
                      </div>
                      <div className="col-3">
                        <div className="result_filed">
                          {Userdata && Userdata.nationality || 'Select Your Nationality'}
                        </div>
                      </div>
                      <div className="col-4 text-right">
                        <div
                          className="edit_filed"
                          onClick={() => handleNationalityDialog()}
                        >
                           {locale?.edit}
                        </div>
                      </div>
                    </div>

                    <div className="row align-items-center border-bottom py-4">
                      <div className="col-5">
                        <div className="test_filed">{locale?.email}</div>
                      </div>
                      <div className="col-3">
                        <div className="result_filed">
                          {Userdata && Userdata.email}
                        </div>
                      </div>
                      <div className="col-4 text-right">
                        <div
                          className="edit_filed"
                          onClick={this.handleEditEmail}
                        >
                          {locale?.edit}
                        </div>
                      </div>
                    </div>
                    <div className="row align-items-center border-bottom py-4">
                      <div className="col-5">
                        <div className="test_filed">{locale?.Password}</div>
                      </div>
                      <div className="col-3">
                        <div className="result_filed">**************</div>
                      </div>
                      <div className="col-4 text-right">
                        <div
                          className="edit_filed"
                          onClick={this.handleEditPass}
                        >
                          {locale?.ChangePwd}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                {/* <div className="col-12 Sec">
                  <div className="row py-3 px-3 align-items-center border-bottom ">
                    <h6 className="infoHeader">{"Connect Social Accounts"}</h6>
                  </div>
                  <div className="social_login pt-3 col-12">
                    <div className="row">
                      <div className="col-4">
                        <div className="d-flex align-items-center ">
                          <div className="background_css">
                            <img src={GOOGLE} width={15} />
                          </div>
                          <div className="connect_text pl-3">
                            <div className="gmail_account pt-1">
                              Gmail Account
                            </div>
                            {Userdata?.googleId ? (
                              <div className="">
                                <div className="d-flex align-items-center">
                                  <div className="linked">Linked</div>
                                  <img
                                    src={GREEN_WRITE}
                                    // width={21}
                                    className="pl-2"
                                    style={{ width: "1.382vw" }}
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
                                  className="profileGoogleLogin"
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
                      <div className="col-4">
                        <div className="d-flex align-items-center ">
                          <div className="background_css">
                            <img src={FB} width={10} />
                          </div>
                          <div className="connect_text pl-3">
                            <div className="gmail_account pt-1">
                              Facebook Account
                            </div>
                            {Userdata?.facebookId ? (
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
              </div>
            </div>
          ) : (
            ""
          )}
          {/* Edit First Name Model */}
          <ModalComp
            open={this.state.FirstName}
            onClose={this.handleEditFirstName}
          >
            <EditFirstNameModal
              onClose={this.handleEditFirstName}
              Userdata={this.props.Userdata}
              handleModeldata={this.handleModeldata}
              handleUpdatedData={this.props.handleUpdatedData}
              handlepatchProfile={this.handlepatchProfile}
              handleOnchangeInput={this.handleOnchangeInput}
              isFormValid={this.state.isFormValid}
            />
          </ModalComp>

          {/* unlink social account Model */}
          <ModalComp
            open={this.state.isFacebookUnlink}
            onClose={this.handleLinkDialog}
          >
            <UnlinkSocialAccount
              title="are you sure you want to unlink your facebook account ?"
              cancelButtonText="Cancel"
              confirmButtonText="Ok"
              onConfirmation={this.handleFacebookUnLink}
              onCancellation={this.handleLinkDialog}
            />
          </ModalComp>

          {/* unlink social account Model */}
          <ModalComp
            open={this.state.isGoogleUnlink}
            onClose={this.handlegoogleLinkDialog}
          >
            <UnlinkSocialAccount
              title="are you sure you want to unlink your gmail  account ?"
              cancelButtonText="Cancel"
              confirmButtonText="Ok"
              onConfirmation={this.handleGoogleUnLink}
              onCancellation={this.handlegoogleLinkDialog}
            />
          </ModalComp>

          {/* Edit Last Name Model */}
          <ModalComp
            open={this.state.LastName}
            onClose={this.handleEditLastName}
          >
            <EditLastNameModal
              onClose={this.handleEditLastName}
              Userdata={this.props.Userdata}
              handleModeldata={this.handleModeldata}
              handleUpdatedData={this.props.handleUpdatedData}
              handlepatchProfile={this.handlepatchProfile}
              handleOnchangeInput={this.handleOnchangeInput}
              isFormValid={this.state.isFormValid}
            />
          </ModalComp>

          {/* Edit Gender Model */}
          <ModalComp
            open={this.state.isGender}
            onClose={this.handleGenderDialog}
          >
            <EditGenderModal
              onClose={this.handleGenderDialog}
              Userdata={this.props.Userdata}
              handlepatchProfile={this.handlepatchProfile}
              handleGenderInput={this.handleGenderInput}
              isFormValid={this.state.isFormValid}
            />
          </ModalComp>

          {/* Edit Nationality Model */}
          <ModalComp
            open={this.state.isNationality}
            onClose={this.handleNationalityDialog}
          >
            <EditNationalityModal
              onClose={this.handleNationalityDialog}
              Userdata={this.props.Userdata}
              handlepatchProfile={this.handlepatchProfile}
              handleChangeNationality={this.handleChangeNationality}
              isFormValid={this.state.isFormValid}
            />
          </ModalComp>

          {/* Edit Email Model */}
          <ModalComp open={this.state.openEmailmodal} onClose={this.CloseModal}>
            <EditEmailModal
              onClose={this.CloseModal}
              Userdata={this.props.Userdata}
              handleModeldata={this.handleModeldata}
              handleUpdatedData={this.props.handleUpdatedData}
            />
          </ModalComp>

          {/* Edit Password Model */}
          <ModalComp open={this.state.openPassmodal} onClose={this.CloseModal}>
            <EditPassModal
              onClose={this.CloseModal}
              Userdata={this.props.Userdata}
              handleModeldata={this.handleModeldata}
              handleUpdatedData={this.props.handleUpdatedData}
            />
          </ModalComp>

          {/* Edit Mobile Number Model */}
          <ModalComp open={this.state.openphone} onClose={this.CloseModal}>
            <EditPhoneNumModal
              onClose={this.CloseModal}
              Userdata={this.props.Userdata}
              currentphonetype={this.state.currentphonetype}
              closephone={this.openphone}
              handleUpdatedData={this.props.handleUpdatedData}
              locale={locale}
            />
          </ModalComp>

          <style>
            {`  
          .MuiButton-contained {
            background-color: transparent !important;
          }

          .errMessage {
            color: red; 
            font-size: 0.922vw;
          }

          .profilePictureLabel{
            border-right: 1.5px solid #f7f4f4;
            min-width: 105px;
          }

          .profileGoogleLogin span {
            padding: 0px !important;
            font-size: 14px !important;
          }

          .profileGoogleLogin {
            box-shadow: none!important;
          }

          .main_sec {
            margin: 0 0 10px 0 !important;
          }
          .linked{
            color :#47D0C1;
          }
          .editcountry {
            width: 18px;
            height: 18px;
            margin-right: 15px;
            cursor: pointer;
          }
          .background_css{
            width: 3.292vw;
            height: 3.292vw;
            box-shadow: 0px 3px 6px #00000029;
            border-radius: 35px;
            opacity: 1;
            display: flex;
            justify-content: center;
            align-items: center;
            border: none;
            background: white;
          }
          .infoHeader{
            //font-weight: 600;
            font-size : 1.053vw;
          }
          .gmail_account{
            font-size: 0.856vw;
            // font-weight: 500;
          }
          .loginWithBtnGoogle :global(.loginWithGoogle) {
            box-shadow:none !important;
          }

          .loginWithBtnGoogle :global(.loginWithGoogle span) {
            padding : 0px !important;
          }
         
         
          .connect_wrapper{
            font-size: 0.856vw;
            //font-weight: 600;
            color:${THEME_COLOR};
            cursor: pointer;
          }
          .sticky_header  {
            padding: 10px 10px !important;
            box-shadow: 2px 2px 2px -2px rgba(0,0,0,.3);
          }

          .disable_box , .number_cmn > div > div > div {
            background: #E9ECEF !important;
          }

          .submit_btn > div > div > button {
            background-color: ${THEME_COLOR} !important;
          }
          .test_filed{
            color:#818181;
            font-size: 0.922vw;
            // font-weight:500;
            font-family: ${FONT_FAMILY_LIGHT};
            text-transform: capitalize;
          }
          .result_filed{
            color:#000;
            font-size: 0.922vw;
            // font-weight:600;
            font-family: ${FONT_FAMILY};
            
            
          }
          .edit_filed{
            color:${THEME_COLOR};
            font-size: 0.922vw;
            // font-weight:500;
            text-transform: capitalize;
            font-family: ${FONT_FAMILY_LIGHT};
            cursor: pointer;
          
          }
          #profilepic{
            background-size: cover;
            width: 80px;
            height: 80px;
            margin: 0;
            margin-top: 15px;
            border-radius: 50%;
          }

          .user_weblocation > div > div input {
            width: 90% !important;
            padding: 0 10px !important;
          }

          #logopic, #crdocImgHolder{
            background-size: cover;
            width: 77px;
            height: 77px;
            margin: 0;
            margin-top: 15px;
            box-shadow: 0px 0px 4px 0px rgba(209, 208, 208,0.3);
            border: 1px solid #707070;
            cursor: pointer;
          }

          .RedClr {
            color: red;
          }

          .ProfileDetails{
              background: ${BG_LightGREY_COLOR};
              // padding: 0px 0.987vw;
          }

          .Sec{
              background: ${WHITE_COLOR};
             
              padding: 0.658vw 1.317vw 2.633vw 1.317vw;
             
          }

          .add_profile{
              width: 20px;
              position: absolute;
              left: 65px;
              top: 5px;
              cursor: pointer;
          }

          .ProfileName{
            padding: 0 25px;
          }

          .ProfileName h6{
              text-transform: capitalize;
              font-size: 17px;
          }

          .ProfileName span{
            font-size: 12px;
          }

          #RedClr{
              color: red;
          }

          .intl-tel-input{
              width: 100%;
          }

          .SaveBtn button{
              background: ${THEME_COLOR};
              color: ${WHITE_COLOR};
              width: 200px;
              height: 45px;
              text-transform: capitalize;
              font-size: 15px;
              font-weight: 300;
              border-radius: 5px;
              border: none;
          }
          .SaveBtn button:hover{
              background: ${THEME_COLOR};
          }

          .redcir {
            color: red;
          }

          .SaveBtn button:focus, .SaveBtn button:active{
              outline: none;
          }

          .editIcon, .delteIcon{
            margin-left: 10px;
            width: 15px;
            top: 10px;
            right: -40px;
            cursor: pointer;
          }
        
          .editIconmobile {
            margin-left: 10px;
            width: 15px;
            top: 10px;
            right: -40px;
            cursor: pointer;
          }

          .Form .formGrp{
            position: relative;
          }

          .Form .inputBox{
            display: inline-block;
            width: 90%;
            height: 38px;
            padding: .375rem .75rem;
            font-size: 12px;
            line-height: 1.5;
            color: #495057;
            background-color: #fff;
            background-clip: padding-box;
            border: 1px solid #ced4da;
            border-radius: .25rem;
            transition: border-color .15s ease-in-out,box-shadow .15s ease-in-out;
          }

          .Form .inputBox1{
            display: block;
            width: 100%;
            padding: .375rem .75rem;
            font-size: 12px;
            line-height: 1.5;
            color: #495057;
            background-color: #fff;
            background-clip: padding-box;
            border: 1px solid #ced4da;
            border-radius: .25rem;
            transition: border-color .15s ease-in-out,box-shadow .15s ease-in-out;
          }

          .Form .inputBox:focus, .Form .inputBox1:focus{
            color: #495057;
            background-color: #fff;
            border-color: ${THEME_COLOR};
            outline: 0;
            box-shadow: 0 0 0 0.2rem rgba(0,123,255,.25);
          }

          .Form label{
            font-size: 13px;
            display: block;
          }

          .Form .phoneinputBox{
            position: initial !important;
            left: 86px;
            width: 100%;
            height: 38px;
            padding: 10px !important;
            padding-left: 100px !important;
            font-size: 12px;
          }

          .Form .intl-tel-input{
            width: 90%;
          }

          .Form .phoneinputBox:focus{
            color: #495057;
            background-color: #fff;
            border-color: ${THEME_COLOR};
            outline: 0;
            box-shadow: 0 0 0 0.2rem rgba(0,123,255,.25);
          }

          .selected-flag{
            height: 38px;
            
          }

          .selected-flag:focus{
            color: #495057;
            background-color: #fff;
            border-color: ${THEME_COLOR};
            outline: 0;
            box-shadow: 0 0 0 0.2rem rgba(0,123,255,.25);
          }

          .country-list{
            width: 100%;
          }

          .country-list li{
            font-size: 12px;
          }

          .selected-dial-code{
            font-size: 13px;
            letter-spacing: 0.5px;
          }
                `}
          </style>
        </Context.Provider>
      </Wrapper>
    );
  }
}

const mapStateToProps = (state) => {
  return {
    selectedLang: state.selectedLang,
    locale: state.locale,
    myCart: state.myCart,
  };
};

export default connect(mapStateToProps)(withStyles(styles)(ProfileDetail));
