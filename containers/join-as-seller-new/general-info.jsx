// React Component
import React, { Component } from "react";
import { connect } from "react-redux";
import TextField from "@material-ui/core/TextField";
import { withStyles } from "@material-ui/core/styles";

// wrapper hoc
import Wrapper from "../../hoc/wrapper";

// jsx style component
import _JSXStyle from "styled-jsx/style";

// Config components
import {
  THEME_COLOR,
  THEME_COLOR_OPACITY,
  WHITE_COLOR,
  BLACK_COLOR,
  YelloW_Color_1,
  GREY_VARIANT_9,
  BG_LightGREY_COLOR_2,
} from "../../lib/config";

// resuable components
import InputBox from "../../components/input-box/input-box";
import SelectInput from "../../components/selectInput/selectInput";
import NormalCheckbox from "../../components/checkbox/normal-checkbox";
import CircularProgressButton from "../../components/button-loader/button-loader";

// import React Node-Module for Mobile-Number Components
import IntlTelInput from "react-intl-tel-input";

// standard input definitions
import {
  COUNTRY_CODE,
  MOBILE,
  STORE_EMAIL,
} from "../../lib/input-control-data/input-definitions";
import Model from "../../components/model/model";
import OtpModal from "./otp-modal";
import {
  getCities,
  getCountries,
  getStoreType,
  getStoreFrontType,
  getStoreCategory,
} from "../../services/join-as-seller";
import { isEmpty } from "lodash";
import {
  matchPasswordValidator,
  requiredValidator,
  validatePhoneNumber,
} from "../../lib/validation/validation";
import { validateEmailOrPhoneStore } from "../../services/userAuth";
import Snackbar from "../../components/snackbar-new/snackbar";
import { setStoreDetails } from "../../redux/actions/join-as-seller/join-as-seller";

const TextFields = withStyles({
  root: {
    width: '100%',
    margin: '0',
    "& label.Mui-focused": {
      color: "#cccccc !important",
      borderRadius: "7px",
    },
    "& .MuiInput-underline:after": {
      borderBottomColor: "#cccccc !important",
      borderRadius: "7px",
    },
    "& .Mui-focused": {
      color: "#A7A7A7 !important",
    },
    "& .MuiInputLabel-outlined": {
      transform: 'translate(16px, 15px) scale(1)',
      fontSize: '13px',
    },
    "& .MuiInputLabel-outlined.MuiInputLabel-shrink": {
      transform: 'translate(14px, -4px) scale(0.75)',
    },
    "& .MuiOutlinedInput-root": {
      "& .MuiInputBase-input": {
        padding: "14px",
        fontSize: '13px'
      },
      "& fieldset": {
        borderColor: "#cccccc !important",
        border: "1px solid",
        borderRadius: "7px",
      },
      "&:hover fieldset": {
        borderColor: "#cccccc !important",
        borderRadius: "7px",
      },
      "&.Mui-focused fieldset": {
        borderColor: "${THEME_COLOR} !important",
        borderRadius: "7px",
        border: "1px solid",
      },
    },
  },
})(TextField);

class GeneralInfo extends Component {
  state = {
    inputpayload: {
      preferredCountries: ["ae"],
    },
    isFormValid: false,
    showOtpModel: false,
    AccTypesArr: [],
    CitiesArr: [],
    CountriesArr: [],
    FrontTypeArr: [],
    storeCategoryArr: [],
    userType: { value: 9, name: 'Brands' },
    apiloading: false,
  };

  componentDidMount() {
    this.validatePhoneInput();
    this.handleGetCountries();
    this.handleStoreTypes();
    this.handleStoreFrontTypes();
    this.handlestoreCat(false)
    const { storeDetails } = this.props;
    if (storeDetails && storeDetails.generalInfo) {
      let payload = {
        displayName: storeDetails.generalInfo.displayName,
        companyName: storeDetails.generalInfo.companyName,
        mobile: storeDetails.generalInfo.mobile,
        preferredCountries: storeDetails.generalInfo.preferredCountries,
        countryCode: storeDetails.generalInfo.countryCode,
        email: storeDetails.generalInfo.email,
        country: storeDetails.generalInfo.country,
        city: storeDetails.generalInfo.city,
        accType: storeDetails.generalInfo.accType,
        frontType: storeDetails.generalInfo.frontType,
        storeCategory: storeDetails.generalInfo.storeCategory,
        termsConditions: storeDetails.generalInfo.termsConditions,
      };
      this.setState(
        {
          inputpayload: { ...payload },
          emailValid: 1,
          isPhoneValid: true,
        },
        () => {
          this.checkIfFormValid();
        }
      );
    }
  }

  // Number Validation function for phoneInput
  validatePhoneInput = () => {
    validatePhoneNumber("phoneNum");
  };

  handleGetCountries = () => {
    getCountries()
      .then((res) => {
        if (res.status == 200) {
          this.setState({
            CountriesArr: res && res.data && res.data.data,
          }, () => {
            this.handleSetCountry(this.state.CountriesArr)
          });
        }
      })
      .catch((err) => {

      });
  };
  handleSetCountry = (responce) => {
    let DefaultContry = responce.find((item) => item.countryCode == "AE")
    let tempPayload = { ...this.state.inputpayload };
    tempPayload[['country']] = {
      value: DefaultContry._id,
      label: DefaultContry.countryName,
    }

    this.setState({ inputpayload: tempPayload }, () => {
      this.handleGetCities(DefaultContry._id)
    })
  }
  handleGetCities = (countryId) => {
    getCities(countryId)
      .then((res) => {
        if (res.status == 200) {
          let tempPayload = { ...this.state.inputpayload };
          // tempPayload.city = {};
          this.setState({
            CitiesArr: res && res.data && res.data.data,
            inputpayload: { ...tempPayload },
          });
        }
      })
      .catch((err) => {
      });
  };

  handleStoreTypes = () => {
    getStoreType()
      .then((res) => {
        if (res.status == 200) {
          this.setState({
            AccTypesArr: res && res.data && res.data.data,
          }, () => {
            this.handleAcctype(this.state.AccTypesArr)
          });
        }
      })
      .catch((err) => {
        this.handleAcctype([{ value: 9, name: 'Brands' }])
      });
  };

  handleStoreFrontTypes = () => {
    getStoreFrontType()
      .then((res) => {
        if (res.status == 200) {
          this.setState({
            FrontTypeArr: res && res.data && res.data.data,
          }, () => {
            this.handleFrontType(this.state.FrontTypeArr)
          });
        }
      })
      .catch((err) => {
      });
  };
  handleAcctype = (responce) => {
    let DefaultContry = responce.find((item) => item.name == "Brands")

    let tempPayload = { ...this.state.inputpayload };
    tempPayload[['accType']] = {
      value: DefaultContry ? DefaultContry.value : 9,
      label: DefaultContry ? DefaultContry.name : "Brands",
    }

    this.setState({ inputpayload: tempPayload })
  }
  handleFrontType = (responce) => {

    let DefaultContry = responce.find((item) => item.name == "Parent Store")

    let tempPayload = { ...this.state.inputpayload };
    tempPayload[['frontType']] = {
      value: DefaultContry.value,
      label: DefaultContry.name,
    }

    this.setState({ inputpayload: tempPayload })
  }
  handlestoreCat = (responce) => {
    if (responce) {
      let DefaultContry = responce.find((item) => item.name == "E-Commerce")

    } else {
      let tempPayload = { ...this.state.inputpayload };
      tempPayload[['storeCategory']] = {
        value: "620cbd0bd3f999273e4839b3",
        label: "E-Commerce",
      }

      this.setState({ inputpayload: tempPayload })
    }

  }
  handleGetStoreCategory = (cityId) => {
    getStoreCategory(cityId)
      .then((res) => {
        if (res.status == 200) {
          this.setState({
            storeCategoryArr: res && res.data && res.data.data,
          });
          this.handlestoreCat(this.state.storeCategoryArr)
        }
      })
      .catch((err) => {
      });
  };

  // used to create inputpayload for selection inputs
  handleOnSelectInput = (name) => (e) => {
    if (name === "country") {
      this.handleGetCities(e.value);
    }
    if (name === "city") {
      this.handleGetStoreCategory(e.value);
    }

    let tempPayload = { ...this.state.inputpayload };
    tempPayload[name] = e;
    if (e.label == "Restaurants") {
      let defaultType = {}
      this.state.AccTypesArr && this.state.AccTypesArr.filter((data) => {
        if (data.name == "Manufacturer") {
          defaultType = {
            value: data.value,
            label: data.name
          }
        }
      });
      tempPayload["accType"] = defaultType;
      // accType: {value: 4, label: "Manufacturer"}
    }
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

  // Function for User inputpayload
  handleOnchangeInput = (name) => (event) => {
    let inputControl = event.target;
    if (name === STORE_EMAIL) {
      let validate = requiredValidator(inputControl);
      this.setState({
        [`${name}Valid`]: validate,
      });
    }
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

  // Function for the Phone Number Flag
  handleOnchangeflag = (num, country, fullNum, status) => {
    this.handleOnchangePhone(status, num, country);
  };

  // Function for inputpayload of phoneNumber-input
  handleOnchangePhone = (status, valuenumber, dialInfo) => {
    let tempPayload = { ...this.state.inputpayload };
    tempPayload[`${MOBILE}`] = valuenumber;
    tempPayload[`${COUNTRY_CODE}`] = "+" + dialInfo.dialCode;
    tempPayload[`preferredCountries`] = [`${dialInfo.iso2}`];
    this.setState(
      {
        inputpayload: { ...tempPayload },
        isPhoneValid: status,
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

  // Function Toggle OTP Modal
  handleToggleOtpModal = () => {
    this.setState({
      showOtpModel: !this.state.showOtpModel,
    });
  };

  // Function to Verify Otp
  handleVerifyOtp = () => {
    this.setState(
      {
        showOtpModel: false,
      },
      () => {
        this.props.handleNext();
      }
    );
  };

  // Function to Validate form
  checkIfFormValid = () => {
    const { inputpayload, isPhoneValid, emailValid } = this.state;
    let isFormValid = false;
    isFormValid =
      inputpayload.displayName &&
        inputpayload.companyName &&
        inputpayload.mobile &&
        isPhoneValid &&
        inputpayload.email &&
        emailValid == 1
        // !isEmpty(inputpayload.country) &&
        // !isEmpty(inputpayload.city) &&
        // !isEmpty(inputpayload.accType) &&
        // !isEmpty(inputpayload.frontType) &&
        // !isEmpty(inputpayload.storeCategory) &&
        // inputpayload.termsConditions
        ? true
        : false;

    this.setState({
      isFormValid,
    });
  };

  // Screen Change
  hanldeScrrenChange = () => {
    const { userProfileData } = this.props;
    const { inputpayload } = this.state;
    this.setState({
      apiloading: true,
    });

    validateEmailOrPhoneStore(inputpayload[`${STORE_EMAIL}`], 1)
      .then((data) => {
        let emailsucess = data && data.status;

        if (emailsucess == 200) {
          this.setState({
            apiloading: false,
          });

          validateEmailOrPhoneStore(inputpayload[`${MOBILE}`], 2)
            .then((data) => {
              let mobilesucess = data && data.status;
              if (mobilesucess == 200) {
                this.setState({
                  apiloading: false,
                });
                const { inputpayload } = this.state;
                let generalInfo = {
                  firstName: userProfileData?.firstName,
                  lastName:  userProfileData?.lastName,
                  cityName:  userProfileData?.cityName,
                  cityId:  userProfileData?.cityId,
                  designation: { value: 3, label: "Manager" },
                  displayName: inputpayload.displayName,
                  companyName: inputpayload.companyName,
                  mobile: inputpayload.mobile,
                  preferredCountries: inputpayload.preferredCountries,
                  countryCode: inputpayload.countryCode,
                  email: inputpayload.email,
                  country: inputpayload.country,
                  city: inputpayload.city,
                  accType: inputpayload.accType,
                  frontType: inputpayload.frontType,
                  storeCategory: inputpayload.storeCategory,
                  termsConditions: inputpayload.termsConditions,
                  userType: this.state.userType,
                };
                this.props.dispatch(
                  setStoreDetails("generalInfo", generalInfo)
                );
                this.props.handleNext();
              } else {
                this.setState({
                  open: true,
                  variant: "error",
                  usermessage: "Store already exist with same mobile",
                  apiloading: false,
                });
                this.throwError(err.response);
              }
            })
            .catch((err) => {
              this.setState({
                apiloading: false,
              });
            });
        } else {
          this.setState({
            open: true,
            variant: "error",
            usermessage: "Manager already exist with same email id",
            apiloading: false,
          });
          this.throwError(err.response);
        }
      })
      .catch((err) => {
        this.setState({
          apiloading: false,
        });
      });
  };

  // Function to show error from the API
  throwError = (errData) => {
    if (errData && errData.status) {
      this.setState({ usermessage: errData.data.message });
    }
  };

  // Function for the Notification (Snakbar)
  handleSnackbarClose = (reason) => {
    if (reason === "clickaway") {
      return;
    }
    this.setState({ open: false });
  };

  render() {

    const {
      handleOnchangeInput,
      handleOnSelectInput,
      handleOnchangePhone,
      handleOnchangeflag,
      handleOnchangeCheckbox,
      handleToggleOtpModal,
      handleVerifyOtp,
      hanldeScrrenChange,
    } = this;
    const {
      displayName,
      companyName,
      accType,
      storeCategory,
      frontType,
      email,
      country,
      city,
      preferredCountries,
      mobile,
      termsConditions,
    } = this.state.inputpayload;
    const {
      isFormValid,
      isPhoneValid,
      showOtpModel,
      AccTypesArr,
      CountriesArr,
      CitiesArr,
      FrontTypeArr,
      storeCategoryArr,
      emailValid,
      apiloading,
    } = this.state;
    const countriesOptions =
      CountriesArr &&
      CountriesArr.map((data) => ({
        value: data._id,
        label: data.countryName,
      }));

    const citiesOptions =
      CitiesArr &&
      CitiesArr.map((data) => ({
        value: data.cityId,
        label: data.cityName,
      }));

    const accTypeOptions =
      AccTypesArr &&
      AccTypesArr.map((data) => ({
        value: data.value,
        label: data.name,
      }));

    const FrontTypeOptions =
      FrontTypeArr &&
      FrontTypeArr.map((data) => ({
        value: data.value,
        label: data.name,
      }));

    const storeCategoryOptions =
      storeCategoryArr &&
      storeCategoryArr.map((data) => ({
        value: data.id,
        label: data.name,
      }));

    return (
      <Wrapper>
        <div className="PersonalInfoPage my-3 py-4">
          <div className="row m-0">
            <div className="col-10 p-0 mx-auto">
              <div className="sectionTitle">General information</div>
              <div className="row m-0 mt-3 align-items-center">
                <div className="col-6 pl-0">
                  {/* <p className="label">
                    First Name <span className="RedClr">*</span>
                  </p> */}
                  <TextFields
                    id="filled-email-input"
                    style={{ width: "100%" }}
                    InputProps={{
                      style: {
                        height: '44px',
                        padding: '0 8px',
                        borderRadius: '33px'
                      },
                    }}

                    type="text"
                    name="displayName"
                    value={displayName}
                    placeholder="Enter Display Name"
                    onChange={handleOnchangeInput(`displayName`)}

                    label={`Display Name(Your store's brand name)`}
                    autofocus={false}
                    variant="outlined"
                  />
                </div>
                <div className="col-6 pr-0">
                  {/* <p className="label">
                    Last Name <span className="RedClr">*</span>
                  </p> */}
                  <TextFields
                    type="text"
                    name="companyName"
                    value={companyName}
                    placeholder="Enter Legal Entity Name"
                    onChange={handleOnchangeInput(`companyName`)}

                    label={`Legal Entity Name(Registered name of your company)`}
                    autofocus={false}
                    variant="outlined"
                    id="filled-email-input"
                    style={{ width: "100%" }}
                    InputProps={{
                      style: {
                        height: '44px',
                        padding: '0 8px',
                        borderRadius: '33px'
                      },
                    }}
                  />
                </div>
              </div>
              <div className="row m-0 mt-3 align-items-center">
                <div className="col-6 pl-0">
                  <p className="label">
                    {/* Phone Number <span className="RedClr">*</span> */}
                    <div className="PhoneInput">
                      <div className="position-relative">
                        <IntlTelInput
                          key={preferredCountries}
                          preferredCountries={preferredCountries}
                          containerClassName="intl-tel-input"
                          value={mobile}
                          onSelectFlag={handleOnchangeflag}
                          onPhoneNumberChange={handleOnchangePhone}
                          formatOnInit={false}
                          separateDialCode={true}
                          fieldId="phoneNum"
                          autoComplete="off"
                          required={true}
                        />
                      </div>
                    </div>
                  </p>
                </div>
                <div className="col-6 pr-0">
                  {/* <p className="label">
                    Email <span className="RedClr">*</span>
                  </p> */}
                  <TextFields
                    type="email"
                    name={STORE_EMAIL}
                    value={email}
                    placeholder="Enter Email"
                    onChange={handleOnchangeInput(`${STORE_EMAIL}`)}
                    autoComplete="off"

                    label={`Business / Finance email`}
                    autofocus={false}
                    variant="outlined"
                    id="filled-email-input"
                    style={{ width: "100%" }}
                    InputProps={{
                      style: {
                        height: '44px',
                        padding: '0 8px',
                        borderRadius: '33px'
                      },
                    }}
                  />
                </div>
              </div>
              <div className="row m-0 align-items-center">
                <div className="col-6 pl-0">
                  {mobile ? (
                    isPhoneValid ? (
                      ""
                    ) : (
                      <p className="errMsg mt-1">Phone Number is not valid</p>
                    )
                  ) : (
                    ""
                  )}
                </div>
                <div className="col-6 pr-0">
                  {email ? (
                    emailValid !== 2 ? (
                      ""
                    ) : (
                      <p className="errMsg mt-1">Email is not valid</p>
                    )
                  ) : (
                    ""
                  )}
                </div>
              </div>
              {/* <div className="row m-0 mt-3 align-items-center">
                <div className="col-6 pl-0">
                  <p className="label">
                    Country/Region <span className="RedClr">*</span>
                  </p>
                  <SelectInput
                    personalInfo="true"
                    placeholder="Select Country/Region"
                    options={countriesOptions}
                    value={country}
                    onChange={handleOnSelectInput(`country`)}
                  />
                </div>
                <div className="col-6 pr-0">
                  <p className="label">
                    City <span className="RedClr">*</span>
                  </p>
                  <SelectInput
                    personalInfo="true"
                    placeholder="Select City"
                    options={citiesOptions}
                    value={city ? city : ""}
                    isDisabled={!isEmpty(country) ? false : true}
                    onChange={handleOnSelectInput(`city`)}
                  />
                </div>
              </div>

              <div className="row m-0 mt-3 align-items-center">
                <div className="col-6 pl-0">
                  <p className="label">
                    Store Category <span className="RedClr">*</span>
                  </p>
                  <SelectInput
                    personalInfo="true"
                    placeholder="Select Store Category"
                    options={storeCategoryOptions}
                    value={storeCategory}
                    isDisabled={true}
                    onChange={handleOnSelectInput(`storeCategory`)}
                  />
                </div>
                <div className="col-6 pr-0">
                  <p className="label">
                    Store Front Type <span className="RedClr">*</span>
                  </p>
                  <SelectInput
                    personalInfo="true"
                    placeholder="Select Front Type"
                    options={FrontTypeOptions}
                    value={frontType}
                    isDisabled={true}
                    onChange={handleOnSelectInput(`frontType`)}
                  />
                </div>
              </div>

              <div className="row m-0 mt-3 align-items-center">
                <div className="col-6 pl-0">
                  <p className="label">
                    Account Type <span className="RedClr">*</span>
                  </p>
                  <SelectInput
                    personalInfo="true"
                    placeholder="Select Account Type"
                    options={accTypeOptions}
                    value={accType}
                    // isDisabled={true}
                    onChange={handleOnSelectInput(`accType`)}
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
                          Privacy policy
                        </a>
                        .
                      </span>
                    }
                  />
                </div>
              </div> */}
              <div className="row m-0 mt-5 align-items-center justify-content-between">
                <div className="termCondtionDocText">
                  <label className="clickhereText" onClick={this.props.handleTermCondition}>Click here</label>
                  <label className="pl-1">to read seller Terms & Conditions.</label>
                </div>
                <div className="col-5 p-0">
                  <div className={!isFormValid ? "inactive_btn" : "active_btn"}>
                    <CircularProgressButton
                      buttonText={"Next"}
                      disabled={!isFormValid}
                      onClick={hanldeScrrenChange}
                      loading={apiloading}
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <Model open={showOtpModel} onClose={handleToggleOtpModal}>
          <OtpModal
            onClose={handleToggleOtpModal}
            handleVerifyOtp={handleVerifyOtp}
          />
        </Model>

        {/* Snakbar Components */}
        <Snackbar
          type={this.state.variant}
          message={this.state.usermessage}
          open={this.state.open}
          onClose={this.handleSnackbarClose}
        />

        <style jsx>
          {`
            .PersonalInfoPage {
              background: ${WHITE_COLOR};
            }

            .clickhereText{
              border-bottom: 1px solid ${THEME_COLOR};
              color: ${THEME_COLOR};
            cursor: pointer;
            }

            .termCondtionDocText{
              font-size: 14px;
            }

            .sectionTitle{
              font-size: 15px;
              //font-weight: 700;
            }

            .RedClr,
            .errMsg {
              color: red;
              font-size: 0.805vw;
              margin: 0;
              text-transfrom: capitalized;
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

            :global(.formInputBox:focus) {
              background-color: #fff;
              border-color: ${THEME_COLOR};
              outline: 0;
              box-shadow: 0 0 0 0.2rem ${THEME_COLOR_OPACITY};
            }

            :global(.formInputBox::placeholder) {
              color: #bfbfbf;
              font-weight: lighter;
            }

            :global(.formInputBox:disabled) {
              background-color: hsl(0, 0%, 95%);
            }

            :global(.PersonalInfoPage .PhoneInput) {
              position: relative;
              margin-top: 0.366vw;
              width: 100%;
            }

            :global(.PersonalInfoPage .PhoneInput > div > .intl-tel-input) {
              width: 100%;
              display: flex;
              align-items: center;
              justify-content: space-between;
              transition: border-color 0.15s ease-in-out,
                box-shadow 0.15s ease-in-out;
              align-items: center;
              border: 0.021vw solid #a2a2a2 !important;
              border-radius: 7px;
              padding: 0;
              height: 44px;
              margin: 0.366vw 0;
            }

            :global(.PersonalInfoPage
                .PhoneInput
                > div
                > .intl-tel-input
                > #phoneNum) {
              width: 100%;
              line-height: 1 !important;
              color: ${BLACK_COLOR};
              background-color: transparent;
              background-clip: padding-box;
              transition: border-color 0.15s ease-in-out,
                box-shadow 0.15s ease-in-out;
              font-size: 0.878vw;
              padding: 0 0.366vw !important;
              margin-left: 0.366vw !important;
              flex-grow: 1;
              border: none;
         
            }

            :global(.PersonalInfoPage
                .PhoneInput
                > div
                > .intl-tel-input
                .flag-container
                .country-list) {
              width: 28.7vw !important;
              margin: 0.219vw 0 0 0;
            }

            :global(.PersonalInfoPage
                .PhoneInput
                > div
                > .intl-tel-input
                .flag-container
                .country-list
                .country) {
              font-size: 0.878vw;
            }

            :global(.PersonalInfoPage
                .PhoneInput
                > div
                > .intl-tel-input
                > #phoneNum:focus) {
              color: ${BLACK_COLOR};
              background-color: ${WHITE_COLOR} !important;
              border-color: none;
              outline: 0;
              box-shadow: none;
            }

            :global(.PersonalInfoPage
                .PhoneInput
                > div
                > .intl-tel-input
                > #phoneNum::placeholder) {
              color: #bfbfbf;
              font-weight: lighter;
            }

            :global(.flag-container) {
              height: 2.196vw;
              position: relative !important;
              width: fit-content !important;
              display: block ruby !important;
              padding: 0 !important;
              flex-grow: 2;
            }

            :global(.flag-container:hover .selected-flag) {
              background: ${WHITE_COLOR} !important;
            }

            :global(.PersonalInfoPage
                .PhoneInput
                > div
                > .intl-tel-input
                .flag-container
                .selected-flag) {
              width: 100% !important;
              background:  transparent !important;
              height: 100%;
              margin-left: 6px;
            }

            :global(.PersonalInfoPage
                .PhoneInput
                > div
                > .intl-tel-input
                .flag-container
                .selected-flag
                .selected-dial-code) {
              font-size: 0.878vw;
              height: 2.196vw;
              align-items: center;
              display: flex;
              padding: 0 0.366vw;
              line-height: 1 !important;
              color: ${BLACK_COLOR};
            }

            :global(.PersonalInfoPage
                .PhoneInput
                > div
                > .intl-tel-input
                .flag-container
                .selected-flag:focus) {
              box-shadow: none !important;
            }

            :global(.PersonalInfoPage
                .PhoneInput
                > div
                > .intl-tel-input
                .flag-container
                .selected-flag
                .selected-dial-code:focus) {
              border: none !important;
              box-shadow: none !important;
            }

            :global(.PersonalInfoPage
                .PhoneInput
                > div
                > .intl-tel-input
                .flag-container
                .selected-flag) {
              background: ${WHITE_COLOR};
              width: fit-content !important;
              padding: 0;
            }

            :global(.PersonalInfoPage
                .PhoneInput
                > div
                > .intl-tel-input
                .flag-container
                .selected-flag:hover) {
              background: ${WHITE_COLOR};
            }

            :global(.PersonalInfoPage
                .PhoneInput
                > div
                > .intl-tel-input
                .flag-container
                .selected-flag
                .iti-flag) {
              display: none;
            }

            :global(.PersonalInfoPage
                .PhoneInput
                > div
                > .intl-tel-input
                .flag-container
                .selected-flag
                .iti-arrow) {
              display: none;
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

            :global(input:-webkit-autofill,
              input:-webkit-autofill:hover, 
              input:-webkit-autofill:focus, 
              input:-webkit-autofill:active){
                  -webkit-box-shadow: 0 0 0 30px #fff inset !important;
            }
          `}
        </style>
      </Wrapper>
    );
  }
}

const mapStateToProps = (state) => {
  return {
    userProfileData: state.userProfileData,
    storeDetails: state.storeDetails,
  };
};

export default connect(mapStateToProps)(GeneralInfo);
