// React Component
import React, { Component } from "react";
import { connect } from "react-redux";

// wrapper hoc
import Wrapper from "../../hoc/wrapper";

// jsx style component
import _JSXStyle from "styled-jsx/style";

// Config components
import {
  BG_LightGREY_COLOR_2,
  BLACK_COLOR,
  GREY_VARIANT_9,
  THEME_COLOR,
  THEME_COLOR_OPACITY,
  WHITE_COLOR,
  YelloW_Color_1,
} from "../../lib/config";
import InputBox from "../../components/input-box/input-box";
import NormalCheckbox from "../../components/checkbox/normal-checkbox";
import CircularProgressButton from "../../components/button-loader/button-loader";
import { setStoreDetails } from "../../redux/actions/join-as-seller/join-as-seller";
import { postStore } from "../../services/join-as-seller";
import fileUploaderSingle from "../../lib/file-manager/signle-file-manager";
import platform from "platform";
import { getMyIP } from "../../lib/platform/user-platform-data";
import { getCookie } from "../../lib/session";
import { formatDate } from "../../lib/date-operation/date-operation";
import Snackbar from "../../components/snackbar-new/snackbar";

class CompanyInfo extends Component {
  state = {
    inputpayload: {},
    isFormValid: false,
    apiLoading: false,
  };

  componentDidMount() {
    const { storeDetails } = this.props;
    if (storeDetails && storeDetails.companyInfo) {
      let payload = {
        companyName: storeDetails.companyInfo.companyName,
        companyDesc: storeDetails.companyInfo.companyDesc,
        companyWebsite: storeDetails.companyInfo.companyWebsite,
        FBLink: storeDetails.companyInfo.FBLink,
        instLink: storeDetails.companyInfo.instLink,
        twitterLink: storeDetails.companyInfo.twitterLink,
        googleLink: storeDetails.companyInfo.googleLink,
        youtubeLink: storeDetails.companyInfo.youtubeLink,
        termsConditions: storeDetails.companyInfo.termsConditions,
      };
      this.setState(
        {
          inputpayload: { ...payload },
        },
        () => {
          this.checkIfFormValid();
        }
      );
    }
  }
  // Function for User inputpayload
  handleOnchangeInput = (name) => (event) => {
    let inputControl = event.target;
    let tempPayload = { ...this.state.inputpayload };
    tempPayload[name] = inputControl.value;
    this.setState(
      {
        inputpayload: { ...tempPayload },
        FormEdit: true,
      },
      () => {
        this.checkIfFormValid();
      }
    );
  };

  // Function for checkbox inputpayload
  handleOnchangeCheckbox = (name) => (event) => {
    let tempInputPayload = { ...this.state.inputpayload };
    tempInputPayload[name] = event.target.checked;
    this.setState(
      {
        inputpayload: { ...tempInputPayload },
      },
      () => {
        this.checkIfFormValid();
      }
    );
  };

  // Function to Validate form
  checkIfFormValid = () => {
    const { inputpayload } = this.state;
    let isFormValid = false;
    isFormValid =
      // inputpayload.companyName &&
      // inputpayload.companyDesc &&
      // inputpayload.companyWebsite &&
      // inputpayload.FBLink &&
      // inputpayload.instLink &&
      // inputpayload.twitterLink &&
      // inputpayload.googleLink &&
      inputpayload.termsConditions
        ? true
        : false;
    this.setState({
      isFormValid,
    });
  };

  // Screen Change and Main Button CLick Module
  hanldeUpdateStoreDetails = () => {
    this.setState({
      apiLoading: true,
    });

    const { inputpayload } = this.state;
    let companyInfo = {
      companyName: inputpayload.companyName,
      companyDesc: inputpayload.companyDesc,
      companyWebsite: inputpayload.companyWebsite,
      FBLink: inputpayload.FBLink,
      instLink: inputpayload.instLink,
      twitterLink: inputpayload.twitterLink,
      googleLink: inputpayload.googleLink,
      youtubeLink: inputpayload.youtubeLink,
      termsConditions: inputpayload.termsConditions,
    };
    this.props.dispatch(setStoreDetails("companyInfo", companyInfo));

    this.handleUploadLogoImg();
  };

  handleUploadLogoImg = async () => {
    let ImgLink = await fileUploaderSingle(
      this.props.storeDetails.generalInfo.logoImgsFile
    );
    let tempObject = {
      image: ImgLink,
      thumbnail: ImgLink,
      altText: "",
      mobile: ImgLink,
    };
    let tempgeneralInfo = { ...this.props.storeDetails.generalInfo };
    tempgeneralInfo.logoImgsLink = { ...tempObject };
    this.props.dispatch(setStoreDetails("generalInfo", { ...tempgeneralInfo }));

    this.handleUploadProfilePicImg();
  };

  // Uploind Imges Via API Call
  handleUploadProfilePicImg = async () => {
    let ImgLink = await fileUploaderSingle(
      this.props.storeDetails.contactDetails.profilePicImgsFile
    );

    let tempcontactDetails = { ...this.props.storeDetails.contactDetails };
    tempcontactDetails.profilePicImgsLink = ImgLink;
    this.props.dispatch(
      setStoreDetails("contactDetails", { ...tempcontactDetails })
    );

    // Post Store API Call
    this.handlePostStore();
  };

  // Post Store API Call
  handlePostStore = async () => {
    let myIp = await getMyIP();
    const { storeDetails } = this.props;
    
    let finalpayload = {
      userType: storeDetails.personalInfo.accType.value,
      isSwitchingToSeller: true,
      reSellerType: 2, // 1-seller 2-reSeller
      storeManagedBy: 2, // 1-app 2-self
      firstName: storeDetails.personalInfo.firstName,
      lastName: storeDetails.personalInfo.lastName,
      designation: storeDetails.contactDetails.roleManager.label,
      profilePic: storeDetails.contactDetails.profilePicImgsLink,
      email: storeDetails.personalInfo.email,
      countryCode: storeDetails.personalInfo.countryCode,
      mobile: storeDetails.personalInfo.mobile,
      signUpType: 1, // 1-normal login 2-facebook 3-google
      facebookId: storeDetails.companyInfo.FBLink,
      googleId: storeDetails.companyInfo.googleLink,
      termsAndCond: storeDetails.personalInfo.termsConditions ? 1 : 0,
      latitude: getCookie("lat"),
      longitude: getCookie("long"),
      deviceType: 3, // 1- IOS , 2- Android 3- web
      storeName: { en: storeDetails.generalInfo.storeName },
      browserName: platform.name,
      browserVersion: platform.version,
      appVersion: platform.version,
      deviceOsVersion: platform.os.family + "-" + platform.os.version,
      deviceMake: platform.name,
      deviceModel: platform.version,
      deviceTime: formatDate(new Date(), "YYYY-MM-DD HH:MM:SS"),
      ipAddress: myIp,
      websiteUrl: storeDetails.companyInfo.companyWebsite,
      parentStore: 0, // 0-false 1-true
      multipleStoreFronts: 0, // 0-false 1-true
      storeFrontTypeId: storeDetails.personalInfo.frontType.value,
      storeTypeId: 2, // 1- food ,2- grocery, 3- fashion, 4- sendPackages ,5- laundry,6- pharmacy,7- e-commerceAffiliate,8- e-CommercePartner 9- orderAnything
      // categoryName: storeDetails.personalInfo.storeCategory.label,
      categoryName: { en: storeDetails.personalInfo.storeCategory.label },
      categoryId: storeDetails.personalInfo.storeCategory.value,
      logoImages: { ...storeDetails.generalInfo.logoImgsLink },
      about: storeDetails.companyInfo.companyDesc,
      businessaddress: { ...storeDetails.generalInfo.BusinessLocationAddress },
      billingaddress: { ...storeDetails.generalInfo.BillingAddress },
      cityId: storeDetails.personalInfo.city.value,
      cityName: storeDetails.personalInfo.city.label,
      countryId: storeDetails.personalInfo.country.value,
      countryName: storeDetails.personalInfo.country.label,
      google: storeDetails.companyInfo.googleLink,
      facebook: storeDetails.companyInfo.FBLink,
      twitter: storeDetails.companyInfo.twitterLink,
      instagram: storeDetails.companyInfo.instLink,
      youtube: storeDetails.companyInfo.youtubeLink,
      companyName: storeDetails.companyInfo.companyName,
      contactPersonName: storeDetails.contactDetails.Name,
      contactPersonMobile: storeDetails.contactDetails.mobile,
      contactPersonCountryCode: storeDetails.contactDetails.countryCode,
      contactPersonEmail: storeDetails.contactDetails.Email,
      priceVideoCallSlot: 0,
      priceVideoShoutout: 0,
      officeNumber: {
        Phone: storeDetails.contactDetails.mobile,
        countryCode: storeDetails.contactDetails.countryCode,
      },
    };
    postStore(finalpayload)
      .then((res) => {

          this.setState(
            {
              open: true,
              variant: "success",
              usermessage: "Seller account registered Successfully",
              apiLoading: false,
            },
            () => {
              // window.location.href = "/";
            }
          );

      })
      .catch((err) => {
        this.throwError(err.response);
        this.setState({
          open: true,
          variant: "error",
          apiLoading: false,
        });
      });
  };

  // Function for the Notification (Snakbar)
  handleSnackbarClose = (reason) => {
    if (reason === "clickaway") {
      return;
    }
    this.setState({ open: false });
  };

  // Function to show error from the API
  throwError = (errData) => {
    if (errData && errData.status) {
      this.setState({ usermessage: errData.data.message });
    }
  };

  render() {
    const {
      handleOnchangeInput,
      handleOnchangeCheckbox,
      hanldeUpdateStoreDetails,
    } = this;
    const {
      companyName,
      companyDesc,
      companyWebsite,
      FBLink,
      instLink,
      twitterLink,
      googleLink,
      youtubeLink,
      termsConditions,
    } = this.state.inputpayload;
    const { isFormValid, apiLoading } = this.state;

    return (
      <Wrapper>
        <div className="CompanyInfoPage my-3 py-4">
          <div className="row m-0">
            <div className="col-10 p-0 mx-auto">
              <div className="row m-0 mt-3 align-items-center">
                <div className="col-6 pl-0">
                  <p className="label">Company Name</p>
                  <InputBox
                    type="text"
                    className="formInputBox"
                    name="companyName"
                    value={companyName}
                    placeholder="Enter Company Name"
                    onChange={handleOnchangeInput(`companyName`)}
                  />
                </div>
                <div className="col-6 pr-0">
                  <p className="label">Company Website</p>
                  <InputBox
                    type="text"
                    className="formInputBox"
                    name="companyWebsite"
                    value={companyWebsite}
                    placeholder="Enter Company Website"
                    onChange={handleOnchangeInput(`companyWebsite`)}
                  />
                </div>
              </div>
              <div className="row m-0 mt-3 align-items-center">
                <div className="col-12 p-0">
                  <p className="label">Company Description</p>
                  <textarea
                    type="text"
                    className="formtextareaBox "
                    name="companyDesc"
                    value={companyDesc}
                    placeholder="Enter Company Description"
                    onChange={handleOnchangeInput(`companyDesc`)}
                  />
                </div>
              </div>
              <div className="row m-0 mt-3 align-items-center">
                <div className="col-6 pl-0">
                  <p className="label">Instagram</p>
                  <InputBox
                    type="text"
                    className="formInputBox"
                    name="instLink"
                    value={instLink}
                    placeholder="Enter Instagram Link"
                    onChange={handleOnchangeInput(`instLink`)}
                  />
                </div>
                <div className="col-6 pr-0">
                  <p className="label">Facebook</p>
                  <InputBox
                    type="text"
                    className="formInputBox "
                    name="FBLink"
                    value={FBLink}
                    placeholder="Enter Facebook Link"
                    onChange={handleOnchangeInput(`FBLink`)}
                  />
                </div>
              </div>
              <div className="row m-0 mt-3 align-items-center">
                <div className="col-6 pl-0">
                  <p className="label">Google</p>
                  <InputBox
                    type="text"
                    className="formInputBox"
                    name="googleLink"
                    value={googleLink}
                    placeholder="Enter Google Link"
                    onChange={handleOnchangeInput(`googleLink`)}
                  />
                </div>
                <div className="col-6 pr-0">
                  <p className="label">Twitter</p>
                  <InputBox
                    type="text"
                    className="formInputBox "
                    name="twitterLink"
                    value={twitterLink}
                    placeholder="Enter Twitter Link"
                    onChange={handleOnchangeInput(`twitterLink`)}
                  />
                </div>
              </div>
              <div className="row m-0 mt-3 align-items-center">
                <div className="col-6 pl-0">
                  <p className="label">You Tube</p>
                  <InputBox
                    type="text"
                    className="formInputBox"
                    name="youtubeLink"
                    value={youtubeLink}
                    placeholder="Enter You Tube Link"
                    onChange={handleOnchangeInput(`youtubeLink`)}
                  />
                </div>
              </div>
              <div className="row m-0 mt-3 align-items-center">
                <div className="my-2">
                  <NormalCheckbox
                    key={termsConditions}
                    checked={termsConditions}
                    onChange={handleOnchangeCheckbox("termsConditions")}
                    label={
                      <span>
                        I have read and understood{" "}
                        <a
                          href="/customer-service/static/pages/Terms-Conditions"
                          target="_blank"
                          style={{ color: THEME_COLOR }}
                        >
                          Terms & conditions
                        </a>{" "}
                        and{" "}
                        <a
                          href="/customer-service/static/pages/Privacy-Policy"
                          target="_blank"
                          style={{ color: THEME_COLOR }}
                        >
                          privacy policy
                        </a>
                        .
                      </span>
                    }
                  />
                </div>
              </div>
              <div className="row m-0 mt-3 align-items-center justify-content-center">
                <div className="col-5 p-0">
                  <div className={!isFormValid ? "inactive_btn" : "active_btn"}>
                    <CircularProgressButton
                      buttonText={"Finish"}
                      disabled={!isFormValid}
                      onClick={hanldeUpdateStoreDetails}
                      loading={apiLoading}
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Snakbar Components */}
        <Snackbar
          type={this.state.variant}
          message={this.state.usermessage}
          open={this.state.open}
          autoHideDuration={4000}
          onClose={this.handleSnackbarClose}
        />

        <style jsx>
          {`
            .CompanyInfoPage {
              background: ${WHITE_COLOR};
            }

            .RedClr {
              color: red;
            }

            .label {
              font-size: 0.805vw;
              color: #B3B5CB;
              margin: 0px;
              //font-weight: 600;
            }

            :global(.formInputBox) {
              display: block;
              width: 100%;
              height: 2.489vw;
              padding: 0.375rem 0.75rem;
              line-height: 1.5;
              background-color: #fff;
              background-clip: padding-box;
              border: 0.021vw solid #a2a2a2;
              border-radius: 24px;
              transition: border-color 0.15s ease-in-out,
                box-shadow 0.15s ease-in-out;
              margin: 0.366vw 0;
              font-size: 0.878vw;
              color: ${BLACK_COLOR};
              font-weight: normal;
            }

            :global(.formtextareaBox) {
              display: block;
              width: 100%;
              height: 8.784vw;
              padding: 0.375rem 0.75rem;
              line-height: 1.5;
              background-color: #fff;
              background-clip: padding-box;
              border: 0.021vw solid #a2a2a2;
              border-radius: 24px;
              transition: border-color 0.15s ease-in-out,
                box-shadow 0.15s ease-in-out;
              margin: 0.366vw 0;
              font-size: 0.878vw;
              color: ${BLACK_COLOR};
              font-weight: normal;
            }

            :global(.formInputBox:focus),
            :global(.formtextareaBox:focus) {
              background-color: #fff;
              border-color: ${THEME_COLOR};
              outline: 0;
              box-shadow: 0 0 0 0.2rem ${THEME_COLOR_OPACITY};
            }

            :global(.formInputBox::placeholder),
            :global(.formtextareaBox::placeholder) {
              color: #bfbfbf;
              font-weight: lighter;
            }

            :global(.active_btn button) {
              width: 100%;
              margin: 0.366vw 0;
              text-transform: initial;
              background: ${YelloW_Color_1} !important;
              color: ${THEME_COLOR} !important;
              font-size: 1.098vw;
              border-radius: 24px;
            }

            :global(.active_btn button:hover) {
              background: ${YelloW_Color_1} !important;
              opacity: 1;
            }

            :global(.active_btn button:focus),
            :global(.active_btn button:active) {
              background: ${YelloW_Color_1} !important;
              outline: none;
            }

            :global(.active_btn button span),
            :global(.inactive_btn button span) {
              //font-weight: 600;
              letter-spacing: 0.0322vw;
            }

            :global(.inactive_btn button) {
              width: 100%;
              margin: 0.366vw 0;
              text-transform: initial;
              background: ${BG_LightGREY_COLOR_2} !important;
              color: ${GREY_VARIANT_9} !important;
              font-size: 1.098vw;
              border-radius: 24px;
            }
          `}
        </style>
      </Wrapper>
    );
  }
}

const mapStateToProps = (state) => {
  return {
    storeDetails: state.storeDetails,
  };
};

export default connect(mapStateToProps)(CompanyInfo);
