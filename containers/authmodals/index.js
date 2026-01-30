import dynamic from "next/dynamic";
import React from "react";
import { connect } from "react-redux";
import _JSXStyle from "styled-jsx/style";
import { SHOW_SNACKBAR } from "../../redux/actions/actionTypes";

// Re-usable Components
const Model = dynamic(() => import("../../components/model/model"),{ ssr: false });
// Containers
const RetailerLogin = dynamic(() => import("./auth-forms/login"),{ ssr: false });
const CommonSignUp = dynamic(() => import("./auth-forms/common-signup"),{ ssr: false });
const OtpModal = dynamic(() => import("./auth-forms/otp-modal"),{ ssr: false });
const ForgotPassword = dynamic(() => import("./auth-forms/forgot-password"),{ ssr: false });
const ForgotMobileNumber = dynamic(() => import("./auth-forms/forgot-mobilenumber"),{ ssr: false });
const ForgotEmail = dynamic(() => import("./auth-forms/forgot-email"),{ ssr: false });
const ResetPassword = dynamic(() => import("./auth-forms/reset-password"),{ ssr: false });
const ForgotPwdOtpModal = dynamic(() => import("./auth-forms/forgot-password-otp"),{ ssr: false });
const SignUpPrompt = dynamic(() => import("./auth-forms/sign-up-prompt"),{ ssr: false });
const SuccessDrawer = dynamic(() => import("../authmodals/auth-forms/success"),{ ssr: false });
const SuccessLoginDrawer = dynamic(() => import("../authmodals/auth-forms/login-success"),{ ssr: false });
const CloseIcon = dynamic(() => import("@material-ui/icons/Close"));
// Services Compmonents


class AuthModals extends React.Component {
  state = {
    showBackIcon: false,
    authOpen: false,
    showLogin: true,
    showSignUp: false,
    showOtpForm: false,
    showDistCompanyInfo: false,
    showDistContactInfo: false,
    showDistContactPersonalInfo: false,
    showDistCountry: false,
    showSelection: false,
    showForgotPassword: false,
    showForgotMobileNumber: false,
    showForgotEmail: false,
    showResetPassword: false,
    showSignUpPrompt: false,
    City: false,
    Country: false,
    showSuccess: false,
    // showLoginSuccess: false,
    userType: 1,
    // drawerAnchor: 'right',
    signUpPayload: {},
    companyInfoPayload: {
      commercialRegistrationExpiry: `${new Date().getFullYear()}-${new Date().getMonth()}-${new Date().getDate()}`,
    },
    contactInfoPayload: {},
    distributorExistenceInfoPayload: {},
    termsData: {},
    privacyData: {},
    profileForgotPassword: false
  };

  // forgot password for profile
  openForgotPassword = (ForgotPassword) => {
    if(ForgotPassword){
      this.setState({
        profileForgotPassword: ForgotPassword
      })
    }
    this.setState({ authOpen: true,showBackIcon:true, showSignUp: false,showLogin:false, showForgotPassword: true });
  };

  openAuthmodal = (isRedirect) => {
    if(isRedirect?.shippingAddress){
      this.setState({ isDirectTocart: true });
    }
    this.setState({ authOpen: true, showSignUp: false, showLogin: true });
  };

  openSignUpModal = () => {
    this.updateScreen("showSignUp");
    this.setState({ authOpen: true, showLogin: false, showSignUp: true });
  };

  closeAuthmodal = () => {
    this.setState(
      { authOpen: false, showLogin: false, showSignUp: false },
      () => {
        // this.updateScreen("showLogin");
      }
    );
  };

  closeSignUpModal = () => {
    this.setState({ showSignUp: false }, () => {
      this.updateScreen("showSignUp");
    });
  };
  handleSetKey = () => {
    this.setState({ allowing: true })
  }
  updateScreen = (screenType, extraData) => {
    this.setState({
      showLogin: false,
      showOtpForm: false,
      showSignUp: false,
      showDistCompanyInfo: false,
      showDistContactPersonalInfo: false,
      showDistContactInfo: false,
      showDistCountry: false,
      showSelection: false,
      showForgotPassword: false,
      showForgotMobileNumber: false,
      showForgotEmail: false,
      showResetPassword: false,
      showForgotPassOtp: false,
      showSignUpPrompt: false,
      City: false,
      Country: false,
      showSuccess: false,
      // showLoginSuccess: false,
      // drawerAnchor: [screenType] === 'showLogin' ? 'bottom' : 'right',
      [screenType]: true,
      ...extraData,
    });
  };

  componentDidMount = () => {
    this.props.onRef ? this.props.onRef(this) : "";
  };

  // // Get Static Pages Data

  // Retailer and Distributor
  setSelectiontype = (type, updateScreen) => {
    this.setState({ userType: type }, () => {
      if (updateScreen) {
        this.updateScreen("showSignUp");
      }
    });
  };

  // Forgot Password
  setForgotPasswordtype = (type, updateScreen) => {
    this.setState({ logintype: type }, () => {
      if (updateScreen) {
        this.state.logintype == 1
          ? this.updateScreen("showForgotMobileNumber")
          : this.updateScreen("showForgotEmail");
      }
    });
  };
  handleClick = (e) => {
    e.stopPropagation();
  };
  handlegetPhoneNumber = (code, number) => {
    this.setState({ countryCode: code, mobile: number })
  }
  handleSaveEmail = (email, googleId) => {

    this.setState({ setSocialEmail: email, savingGoogle: googleId })
  }
  handleSaveFb = (fbId) => {
    this.setState({ savingFb: fbId })
  }
  // Function for creating signup payload
  handleSignUpData = (name) => {

    let tempsignUpPayload = this.state.signUpPayload;
    tempsignUpPayload[[name]] = event.target.value;
    this.setState({ signUpPayload: tempsignUpPayload }, () => {
    });
  };

  showSnackbar = (message, type, timeout) => {
    this.props.dispatch({
      type:SHOW_SNACKBAR,
      data:{
        message: message,
        variant: type,
        timeout: 3000,
        horizontal: "left",
        vertical: "bottom",
        open:true,
      }
    });
  };

  updateLoginData = (data) => {
    this.setState({ loginData: data });
  };

  render() {
    const { locale } = this.props;
    let databox;
   
    this.state.authOpen ? (databox = "block") : (databox = "none");
    const Login = this.state.showLogin ? (
      <RetailerLogin
        updateScreen={this.updateScreen}
        handleClose={this.closeAuthmodal}
        locale={locale}
        IsMobile={this.props.IsMobile}
        setSelectiontype={this.setSelectiontype}
        showSnackbar={this.showSnackbar}
        updateLoginData={this.updateLoginData}
        loginData={this.state.loginData}
        MobileClose={this.props.MobileClose}
        MobileOpen={this.props.MobileOpen}
        MobileView={this.props.MobileView}
        userProfileData={this.props.userProfileData}
        pdpLogin={this.props.pdpLogin}
        handleSaveEmail={this.handleSaveEmail}
        handleSetKey={this.handleSetKey}
        handleSaveFb={this.handleSaveFb}
      />
    ) : (
      ""
    );

    const LoginSelectiontype = this.state.showSelection ? (
      <CommonSignUp
        updateScreen={this.updateScreen}
        handleClose={this.closeAuthmodal}
        locale={locale}
        handleSignUpData={this.handleSignUpData}
        signUpPayload={this.state.signUpPayload}
        selectedType={this.state.userType}
        IsMobile={this.props.IsMobile}
        privacyData={this.state.privacyData}
        setSocialEmail={this.state.setSocialEmail}
        handlegetPhoneNumber={this.handlegetPhoneNumber}
        UserNumber={this.state.UserNumber}
        cCode={this.state.cCode}
        MobileClose={this.props.MobileClose}
      />
    ) : (
      ""
    );

    const SignUp = this.state.showSignUp ? (
      <CommonSignUp
        updateScreen={this.updateScreen}
        handleClose={this.closeAuthmodal}
        locale={locale}
        handleSignUpData={this.handleSignUpData}
        signUpPayload={this.state.signUpPayload}
        selectedType={this.state.userType}
        IsMobile={this.props.IsMobile}
        privacyData={this.state.privacyData}
        setSocialEmail={this.state.setSocialEmail}
        handlegetPhoneNumber={this.handlegetPhoneNumber}
      />
    ) : (
      ""
    );

    const OTPScrren = this.state.showOtpForm ? (
      <OtpModal
        updateScreen={this.updateScreen}
        handleClose={this.closeAuthmodal}
        otpId={this.state.otpId}
        isLogin={this.state.isLogin}
        selectedType={this.state.userType}
        locale={locale}
        signUpPayload={this.state.signUpPayload}
        IsMobile={this.props.IsMobile}
        showSnackbar={this.showSnackbar}
        mobile={this.state.mobile}
        countryCode={this.state.countryCode}
        allowing={this.state.allowing}
        savingGoogle={this.state.savingGoogle}
        savingFb={this.state.savingFb}
        triggeredBy={this.state.triggeredBy}
      />
    ) : (
      ""
    );

    const forgotuserpassword = this.state.showForgotPassword ? (
      <ForgotPassword
        updateScreen={this.updateScreen}
        handleClose={this.closeAuthmodal}
        locale={locale}
        showBackIcon={this.state.showBackIcon}
        handleSignUpData={this.handleSignUpData}
        signUpPayload={this.state.signUpPayload}
        selectedType={this.state.userType}
        setSelectiontype={this.setSelectiontype}
        IsMobile={this.props.IsMobile}
        setForgotPasswordtype={this.setForgotPasswordtype}
      />
    ) : (
      ""
    );

    const forgotmobilenumber = this.state.showForgotMobileNumber ? (
      <ForgotMobileNumber
        updateScreen={this.updateScreen}
        handleClose={this.closeAuthmodal}
        locale={locale}
        handleSignUpData={this.handleSignUpData}
        signUpPayload={this.state.signUpPayload}
        selectedType={this.state.userType}
        setSelectiontype={this.setSelectiontype}
        IsMobile={this.props.IsMobile}
      />
    ) : (
      " "
    );

    const resetuserpass = this.state.showResetPassword ? (
      <ResetPassword
        updateScreen={this.updateScreen}
        handleClose={this.closeAuthmodal}
        locale={locale}
        onClose={this.props.onClose}
        handleSignUpData={this.handleSignUpData}
        signUpPayload={this.state.signUpPayload}
        selectedType={this.state.userType}
        setSelectiontype={this.setSelectiontype}
        IsMobile={this.props.IsMobile}
        profileForgotPassword={this.state.profileForgotPassword}
      />
    ) : (
      " "
    );

    const forgotuseremail = this.state.showForgotEmail ? (
      <ForgotEmail
        updateScreen={this.updateScreen}
        handleClose={this.closeAuthmodal}
        locale={locale}
        showBackIcon={this.state.showBackIcon}
        handleSignUpData={this.handleSignUpData}
        signUpPayload={this.state.signUpPayload}
        selectedType={this.state.userType}
        setSelectiontype={this.setSelectiontype}
        IsMobile={this.props.IsMobile}
        showSnackbar={this.showSnackbar}
      />
    ) : (
      ""
    );

    return (
      //  {/* Creating and Providing Context to All the child components in the tree */}
      <>
        {this.props.IsMobile ? (
            <div>
              {/* Login Form */}
              {Login}

              {/* LoginSelection Form */}
              {LoginSelectiontype}

              {/* Signup Form */}
              {SignUp}

              {/* OTP Form */}
              {OTPScrren}

              {/* pass Module */}
              {forgotuserpassword}

              {/* forgot mobilenumber */}
              {forgotmobilenumber}

              {/* Reset Password  Phone Number */}
              {resetuserpass}

              {/* Reset Pass Email */}
              {forgotuseremail}

              {/* Success Drawer */}
              {this.state.showSuccess ? (
                <SuccessDrawer updateScreen={this.updateScreen} locale={locale}/>
              ) : (
                ""
              )}

              {/* Success Login Drawer */}
              {this.state.showLoginSuccess ? (
                <SuccessLoginDrawer updateScreen={this.updateScreen} locale={locale} />
              ) : (
                ""
              )}
            </div>
        ) : (
          <>
          {this.state.authOpen && <Model open={this.state.authOpen} onClose={this.closeAuthmodal}>
            <div className="close_btnproduct" style={{ position: "absolute", right: "-35px", top: "-6px", cursor: "pointer" }}>
              <CloseIcon
                style={{ color: "var(--white-color)", fontSize: "30px" }}
                onClick={this.closeAuthmodal}
              />
            </div>
            {Login}

            {/* Signup Form */}
            {SignUp}

            {/* OTP Form */}
            {OTPScrren}

            {/* LoginSelection Form */}
            {LoginSelectiontype}

            {/* Forgot Password Module */}
            {forgotuserpassword}

            {/* Forgot Password Module */}
            {this.state.showSignUpPrompt ? (
              <SignUpPrompt
                updateScreen={this.updateScreen}
                handleClose={this.closeAuthmodal}
                locale={locale}
                handleSignUpData={this.handleSignUpData}
                signUpPayload={this.state.signUpPayload}
                selectedType={this.state.userType}
                setSelectiontype={this.setSelectiontype}
                IsMobile={this.props.IsMobile}
              />
            ) : (
              ""
            )}

            {/* ForGot Mobile Number Module */}
            {forgotmobilenumber}

            {/* Forgot Email ID Module */}
            {forgotuseremail}

            {/* Forgot Password OTP Module */}
            {this.state.showForgotPassOtp ? (
              <ForgotPwdOtpModal
                updateScreen={this.updateScreen}
                handleClose={this.closeAuthmodal}
                locale={locale}
                handleSignUpData={this.handleSignUpData}
                signUpPayload={this.state.signUpPayload}
                selectedType={this.state.userType}
                setSelectiontype={this.setSelectiontype}
                IsMobile={this.props.IsMobile}
              />
            ) : (
              " "
            )}

            {/* Reset Password Module */}
            {resetuserpass}

          </Model>}
          </>
        )}

        <style>
          {`
          .drawerCloseBtn:hover{
            cursor: pointer
           }
          :global(.close_btnproduct) {
            position: fixed;
            right: 33%;
          }
          .popup-Box-Overlay {
            position: fixed;
            z-index: 1000;
            background: rgba(0, 0, 0, 0.4);
            width: 100%;
            height: 100vh;
            overflow-x: hidden;
            overflow-y: scroll;
          }
          .popUpBoxBtSpl {
            border-radius: 10px;
          }
          .popup-Box {
            position: relative;
            z-index: 10000;
            background: #fff;
            width: 430px;
        
          }
          :global(.MuiDialog-paperScrollPaper){
            flex-direction: row !important;
          }
          :global(.MuiDialog-paper){
            overflow-y: unset !important;
          }
          .popUpBoxBtLayout {
            position: relative;
          }
          .productBoxCloseLayout {
            position: absolute;
            top: 1px;
            right: -35px;
            cursor:pointer;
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

export default connect(mapStateToProp)(AuthModals);
