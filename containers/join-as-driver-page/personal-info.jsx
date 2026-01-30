// React Component
import React, { Fragment, Component } from "react";

import { connect } from "react-redux";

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
  ADD_IMG_ICON,
  FILE_UPLOAD_SIZE,
  CALENDAR_ICON,
  UPLOAD_PHOTO_ICON,
  EDIT_ICON,
  FONTGREY_COLOR,
  RED_COLOR,
  FONT_FAMILY,
} from "../../lib/config";

// resuable components
import InputBox from "../../components/input-box/input-box";
import SelectInput from "../../components/selectInput/selectInput";
import CircularProgressButton from "../../components/button-loader/button-loader";

// import React Node-Module for Mobile-Number Components
import IntlTelInput from "react-intl-tel-input";

// standard input definitions
import {
  COUNTRY_CODE,
  MOBILE,
} from "../../lib/input-control-data/input-definitions";
import Model from "../../components/model/model";
import OtpModal from "./otp-modal";
import ImageCropper from "../CroppingTool/ImageCropper";
import moment from "moment";
import {
  matchPasswordValidator,
  requiredValidator,
  validatePhoneNumber,
} from "../../lib/validation/validation";
import { getCities, getCountries } from "../../services/join-as-seller";
import { setDriverDetails } from "../../redux/actions/join-as-driver/join-as-driver";
import { validateEmailOrPhoneDriver } from "../../services/join-as-driver";
import Radio from "@material-ui/core/Radio";
import RadioGroup from "@material-ui/core/RadioGroup";
import FormControlLabel from "@material-ui/core/FormControlLabel";
import FormControl from "@material-ui/core/FormControl";
import { withStyles } from "@material-ui/core";

// Date Picker material UI Components
import "date-fns";
import DateFnsUtils from "@date-io/date-fns";
import { MuiPickersUtilsProvider, DatePicker } from "material-ui-pickers";

const styles = (theme) => ({
  radiogrouRoot: {
    flexDirection: "row",
  },
  radioLabelRoot: {
    margin: "0",
  },
  radioLabel: {
    padding: "0 0.366vw 0 0.219vw",
    position: "relative",
    left: "-0.366vw",
    fontSize: "0.805vw",
    color: `${BLACK_COLOR}`,
  },
  label: {
    color: `${FONTGREY_COLOR}`,
    margin: "0",
    fontSize: "0.951vw",
  },
  rootRadio: {
    paddingLeft: "0 !important",
    paddingRight: "0.585vw !important",
    "&:hover": {
      backgroundColor: "transparent !important",
    },
  },
  checked: {
    color: `${THEME_COLOR} !important`,
  },
});

class PersonalInfo extends Component {
  state = {
    inputpayload: {
      preferredCountries: ["ae"],
    },
    isFormValid: false,
    showOtpModel: false,
    cropModal: false,
    currentImg: "",
    frontImgs: [],
    frontImgsFile: [],
    frontImgsNew: false,
    backImgs: [],
    backImgsFile: [],
    backImgsNew: false,
    profileImgs: [],
    profileImgsFile: [],
    profileImgsNew: false,
    CountriesArr: [],
    CitiesArr: [],
    above18YearsDate: moment().subtract(18, "year"),
    selectedDate: new Date(),
    selectedlicenceDate: new Date(),
    dateValid: true,
  };

  componentDidMount() {
    this.validatePhoneInput();
    this.handleGetCountries();
    const { driverDetails } = this.props;
    if (driverDetails && driverDetails.personalInfo) {
      let payload = {
        firstName: driverDetails.personalInfo.firstName,
        lastName: driverDetails.personalInfo.lastName,
        Email: driverDetails.personalInfo.Email,
        preferredCountries: driverDetails.personalInfo.preferredCountries,
        mobile: driverDetails.personalInfo.mobile,
        countryCode: driverDetails.personalInfo.countryCode,
        country: driverDetails.personalInfo.country,
        city: driverDetails.personalInfo.city,
        dob: driverDetails.personalInfo.dob,
        LicenseExpiryDate: driverDetails.personalInfo.LicenseExpiryDate,
        Password: driverDetails.personalInfo.Password,
        confirmPassword: driverDetails.personalInfo.Password,
        genderValue: driverDetails.personalInfo.genderValue,
      };
      this.setState(
        {
          frontImgs: driverDetails.personalInfo.frontImgs,
          frontImgsFile: driverDetails.personalInfo.frontImgsFile,
          frontImgsValid: driverDetails.personalInfo.frontImgs ? true : false,
          backImgs: driverDetails.personalInfo.backImgs,
          backImgsFile: driverDetails.personalInfo.backImgsFile,
          backImgsValid: driverDetails.personalInfo.backImgs ? true : false,
          profileImgs: driverDetails.personalInfo.profileImgs,
          profileImgsFile: driverDetails.personalInfo.profileImgsFile,
          profileImgsValid: driverDetails.personalInfo.profileImgs
            ? true
            : false,
          isDocValid:
            driverDetails.personalInfo.frontImgs &&
            driverDetails.personalInfo.profileImgs &&
            driverDetails.personalInfo.backImgs
              ? true
              : false,
          inputpayload: { ...payload },
          EmailValid: 1,
          isPhoneValid: true,
          PasswordValid: driverDetails.personalInfo.Password ? 1 : 0,
          confirmPasswordValid: driverDetails.personalInfo.Password
            ? true
            : false,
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
          });
        }
      })
      .catch((err) => {
      });
  };

  handleGetCities = (countryId) => {
    getCities(countryId)
      .then((res) => {
        if (res.status == 200) {
          let tempPayload = { ...this.state.inputpayload };
          tempPayload.city = {};
          this.setState({
            CitiesArr: res && res.data && res.data.data,
            inputpayload: { ...tempPayload },
          });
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
    let tempPayload = { ...this.state.inputpayload };
    tempPayload[name] = e;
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
    if (name === "Email") {
      let validate = requiredValidator(inputControl);
      this.setState({
        [`${name}Valid`]: validate,
      });
    }

    if (name === "confirmPassword") {
      let validate = matchPasswordValidator(
        this.state.inputpayload.Password,
        inputControl.value
      );
      this.setState({
        [`${name}Valid`]: validate,
      });
    }

    if (name === "Password") {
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

  // used to upload image from local storage
  handleUploadPic = (event) => {
    let fileData = event.target.files;
    let imageName = event.target.name;
    let filetypeArr = fileData[0].type.split("/");
    if (
      fileData &&
      fileData[0] &&
      (fileData[0].type == "image/jpeg" ||
        fileData[0].type == "image/png" ||
        fileData[0].type == "image/jpg")
    ) {
      if (this.isFileSizeValid(fileData[0].size)) {
        this.setState(
          {
            [`${imageName}fileErr`]: null,
            isDocValid: true,
            cropModal: true,
          },
          () => {
            this.checkIfFormValid();
            let reader = new FileReader();
            reader.onload = (e) => {
              this.setState({
                currentImg: e.target.result,
                imageName,
              });
            };
            reader.readAsDataURL(fileData[0]);
          }
        );
      } else {
        this.setState(
          {
            [`${imageName}fileErr`]: "File size should be less than 1MB!",
            isDocValid: false,
          },
          () => {
            this.checkIfFormValid();
            setTimeout(() => {
              this.setState({
                isDocValid: null,
              });
            }, 1500);
          }
        );
      }
    } else {
      this.setState(
        {
          [`${imageName}fileErr`]:
            filetypeArr[0] == "image"
              ? "File format is invalid! Image should be of .jpeg or .png or .jpg format"
              : "File format is invalid! File should be of .doc or .pdf or .xls format",
          isDocValid: false,
        },
        () => {
          this.checkIfFormValid();
          setTimeout(() => {
            this.setState({
              isDocValid: null,
            });
          }, 1500);
        }
      );
    }
  };

  // used to check file-size validation
  isFileSizeValid = (size) => {
    return size <= FILE_UPLOAD_SIZE;
  };

  // Cropped Img Module
  handleUploadMedia = async (CroppedImg) => {
    let response = await fetch(CroppedImg);
    let data = await response.blob();
    let name = moment().valueOf().toString() + "." + "jpg";
    var myFile = new File([data], name);

    let imagFileArr = [...this.state[`${this.state.imageName}File`]];
    let imageName = [...this.state[this.state.imageName]];
    let imgObject = {
      image: CroppedImg,
      mobile: CroppedImg,
      thumbnail: CroppedImg,
    };
    imageName[0] = imgObject;
    imagFileArr[0] = myFile;
    this.setState(
      {
        [`${this.state.imageName}Valid`]: true,
        cropModal: false,
        currentImg: "",
        [this.state.imageName]: [...imageName],
        [`${this.state.imageName}File`]: [...imagFileArr],
        [`${this.state.imageName}New`]: true,
        FormEdit: true,
      },
      () => {
        this.checkIfFormValid();
      }
    );
  };

  // used to close cropper modal
  CloseModal = () => {
    this.setState({
      cropModal: false,
      currentImg: "",
    });
  };

  // DOB OnChange Module
  handleDateChange = (date) => {
    let isValid = this.checkPlus(
      moment(date).get("date"),
      moment(date).get("month"),
      moment(date).get("year")
    );

    let dobDate =
      moment(date).format("Y") +
      "-" +
      moment(date).format("MM") +
      "-" +
      moment(date).format("D");

    let tempPayload = { ...this.state.inputpayload };
    tempPayload[`dob`] = dobDate;

    this.setState(
      {
        inputpayload: { ...tempPayload },
        selectedDate: date,
        dateValid: isValid,
      },
      () => {
        this.checkIfFormValid();
        this.clearError();
      }
    );
  };

  // Lience OnChange Module
  handleLienceChange = (date) => {
    let lienceDate =
      moment(date).format("Y") +
      "-" +
      moment(date).format("MM") +
      "-" +
      moment(date).format("D");

    let tempPayload = { ...this.state.inputpayload };
    tempPayload[`LicenseExpiryDate`] = lienceDate;

    this.setState(
      {
        inputpayload: { ...tempPayload },
        selectedlicenceDate: date,
      },
      () => {
        this.checkIfFormValid();
      }
    );
  };

  //  Clear Error
  clearError = () => {
    setTimeout(() => {
      this.setState({ dateValid: true });
    }, 2500);
  };

  // Checking User 18 Year old or not
  checkPlus = (day, month, year) => {
    return new Date(year + 18, month - 1, day) <= new Date();
  };

  // Function to Validate form
  checkIfFormValid = () => {
    const {
      inputpayload,
      EmailValid,
      isPhoneValid,
      isDocValid,
      frontImgsValid,
      backImgsValid,
      profileImgsValid,
      PasswordValid,
      confirmPasswordValid,
    } = this.state;
    let isFormValid = false;
    isFormValid =
      inputpayload.firstName &&
      inputpayload.lastName &&
      inputpayload.Email &&
      EmailValid == 1 &&
      isPhoneValid &&
      inputpayload.mobile &&
      inputpayload.country &&
      inputpayload.city &&
      inputpayload.dob &&
      inputpayload.LicenseExpiryDate &&
      isDocValid &&
      frontImgsValid &&
      backImgsValid &&
      profileImgsValid &&
      inputpayload.Password &&
      PasswordValid == 1 &&
      inputpayload.confirmPassword &&
      confirmPasswordValid &&
      inputpayload.genderValue
        ? true
        : false;
    this.setState({
      isFormValid,
    });
  };

  // Screen Change
  hanldeScrrenChange = () => {
    const { inputpayload } = this.state;
    this.setState({
      apiloading: true,
    });

    let emailPayload = {
      email: inputpayload.Email,
      verifyType: 1, // 1- email, 2- mobile
    };

    validateEmailOrPhoneDriver(emailPayload)
      .then((data) => {
        let emailsucess = data && data.status;
        if (emailsucess == 200) {
          this.setState({
            apiloading: false,
          });

          let phonePayload = {
            countryCode: inputpayload.countryCode,
            mobile: inputpayload.mobile,
            verifyType: 2, // 1- email, 2- mobile
          };
          validateEmailOrPhoneDriver(phonePayload)
            .then((data) => {
              let mobilesucess = data && data.status;
              if (mobilesucess == 200) {
                this.setState({
                  apiloading: false,
                });
                const {
                  frontImgs,
                  frontImgsFile,
                  backImgs,
                  backImgsFile,
                  inputpayload,
                  profileImgs,
                  profileImgsFile,
                } = this.state;
                let personalInfo = {
                  firstName: inputpayload.firstName,
                  lastName: inputpayload.lastName,
                  Email: inputpayload.Email,
                  preferredCountries: inputpayload.preferredCountries,
                  mobile: inputpayload.mobile,
                  countryCode: inputpayload.countryCode,
                  country: inputpayload.country,
                  city: inputpayload.city,
                  dob: inputpayload.dob,
                  LicenseExpiryDate: inputpayload.LicenseExpiryDate,
                  frontImgs: frontImgs,
                  frontImgsFile: frontImgsFile,
                  backImgs: backImgs,
                  backImgsFile: backImgsFile,
                  profileImgs: profileImgs,
                  profileImgsFile: profileImgsFile,
                  Password: inputpayload.Password,
                  genderValue: inputpayload.genderValue,
                };
                this.props.dispatch(
                  setDriverDetails("personalInfo", { ...personalInfo })
                );
                this.props.handleNext();
              } else {
                this.setState({
                  open: true,
                  variant: "error",
                  usermessage: "Driver already exist with same mobile",
                  apiloading: false,
                });
              }
            })
            .catch((err) => {
              this.setState(
                {
                  open: true,
                  variant: "error",
                  apiloading: false,
                },
                () => this.throwError(err.response)
              );
            });
        } else {
          this.setState({
            open: true,
            variant: "error",
            usermessage: "Driver already exist with same email id",
            apiloading: false,
          });
        }
      })
      .catch((err) => {
        this.throwError(err.response);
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

  // Function to radio input payload
  handleRadioInputChange = (event) => {
    let inputControl = event.target;
    let tempPayload = { ...this.state.inputpayload };
    tempPayload[[inputControl.name]] = inputControl.value;
    this.setState(
      {
        inputpayload: { ...tempPayload },
      },
      () => {
        this.checkIfFormValid();
      }
    );
  };

  render() {
    const {
      handleOnchangeInput,
      handleOnSelectInput,
      handleOnchangePhone,
      handleOnchangeflag,
      handleToggleOtpModal,
      handleVerifyOtp,
      handleUploadPic,
      handleUploadMedia,
      CloseModal,
      hanldeScrrenChange,
      handleRadioInputChange,
    } = this;
    const {
      firstName,
      lastName,
      Email,
      city,
      preferredCountries,
      mobile,
      country,
      dob,
      LicenseExpiryDate,
      Password,
      confirmPassword,
      genderValue,
    } = this.state.inputpayload;
    const {
      isFormValid,
      showOtpModel,
      frontImgs,
      isDocValid,
      frontImgsErr,
      cropModal,
      currentImg,
      backImgs,
      backImgsErr,
      profileImgs,
      profileImgsErr,
      CountriesArr,
      CitiesArr,
      isPhoneValid,
      EmailValid,
      apiloading,
      confirmPasswordValid,
      above18YearsDate,
      PasswordValid,
    } = this.state;


    const { classes } = this.props;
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

    const passHits = (
      <div className="passHitsContent">
        <ol className="m-0 pl-2">
          <li>Your password must be at least 8 characters</li>
          <li>Must have at least 1 number</li>
          <li>Must have at least 1 upper case and 1 lower case character</li>
          <li>Must have at least 1 special character</li>
        </ol>
      </div>
    );

    return (
      <Wrapper>
        <div className="PersonalInfoPage my-3 py-4">
          <div className="row m-0">
            <div className="col-10 p-0 mx-auto">
              <div className="row m-0 align-items-center justify-content-center">
                <div className="col-3 p-0">
                  {profileImgs && profileImgs.length > 0 ? (
                    profileImgs.map((data, index) => (
                      <div key={index}>
                        <div className="profile_file">
                          <img
                            src={data.image || data.image || data.thumbnail} alt=""
                          />
                          <label for="profilefiles" className="bottomEditIcon">
                            <img src={EDIT_ICON} alt=""></img>
                            <input
                              id="profilefiles"
                              type="file"
                              name="profileImgs"
                              onChange={handleUploadPic}
                              style={{ display: "none" }}
                              accept="image/.jpeg, .png, .jpg"
                            />
                          </label>
                        </div>
                      </div>
                    ))
                  ) : (
                    <div className="text-center">
                      <label for="profilefiles" className="upload_photo">
                        <img src={UPLOAD_PHOTO_ICON} alt=""></img>
                        <input
                          id="profilefiles"
                          type="file"
                          name="profileImgs"
                          onChange={handleUploadPic}
                          style={{ display: "none" }}
                          accept="image/.jpeg, .png, .jpg"
                        />
                      </label>
                    </div>
                  )}
                </div>
              </div>
              <div className="row m-0 mt-1 align-items-center justify-content-center">
                <p className="label" style={{ color: "#363EB8" }}>
                  {profileImgs && profileImgs.length > 0
                    ? "Change Photo"
                    : "Upload Photo"}
                </p>
              </div>
              <div className="row m-0 align-items-center justify-content-center">
                {isDocValid == null || isDocValid ? (
                  ""
                ) : (
                  <p className="errMsg">{profileImgsErr}</p>
                )}
              </div>

              <div className="row m-0 mt-3 align-items-center">
                <div className="col-6 pl-0">
                  <p className="label">
                    First Name <span className="RedClr">*</span>
                  </p>
                  <InputBox
                    type="text"
                    className="formInputBox"
                    name="firstName"
                    value={firstName}
                    placeholder="Enter First Name"
                    onChange={handleOnchangeInput(`firstName`)}
                  />
                </div>
                <div className="col-6 pr-0">
                  <p className="label">
                    Last Name <span className="RedClr">*</span>
                  </p>
                  <InputBox
                    type="text"
                    className="formInputBox "
                    name="lastName"
                    value={lastName}
                    placeholder="Enter Last Name"
                    onChange={handleOnchangeInput(`lastName`)}
                  />
                </div>
              </div>
              <div className="row m-0 mt-3 align-items-center">
                <div className="col-6 pl-0">
                  <p className="label">
                    Phone Number <span className="RedClr">*</span>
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
                  <p className="label">
                    Email Address <span className="RedClr">*</span>
                  </p>
                  <InputBox
                    type="email"
                    className="formInputBox "
                    name="Email"
                    value={Email}
                    placeholder="Enter Email Address"
                    onChange={handleOnchangeInput(`Email`)}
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
                  {Email ? (
                    EmailValid !== 2 ? (
                      ""
                    ) : (
                      <p className="errMsg mt-1">Email is not valid</p>
                    )
                  ) : (
                    ""
                  )}
                </div>
              </div>
              <div className="row m-0 mt-3 align-items-center">
                <div className="col-6 pl-0">
                  <p className="label">
                    Country/Region <span className="RedClr">*</span>
                  </p>
                  <SelectInput
                    personalInfo="true"
                    placeholder="Select City"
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
                    value={city}
                    onChange={handleOnSelectInput(`city`)}
                  />
                </div>
              </div>
              <div className="row m-0 mt-3 align-items-center">
                <div className="col-6 pl-0">
                  <p className="label">
                    Your Birthday <span className="RedClr">*</span>
                  </p>
                  <div className="dateInput">
                    <MuiPickersUtilsProvider
                      utils={DateFnsUtils}
                      InputLabelProps={{ shrink: true }}
                    >
                      <DatePicker
                        value={this.state.selectedDate}
                        format={moment(this.state.selectedDate).format(
                          "DD/MM/YYYY"
                        )}
                        onChange={this.handleDateChange}
                        disableFuture={true}
                      />
                    </MuiPickersUtilsProvider>

                    {!this.state.dateValid ? (
                      <p className="dob_error">
                        You must be 18 years or above to create an account with
                        us.
                      </p>
                    ) : (
                      ""
                    )}
                  </div>
                </div>
                <div className="col-6 pr-0">
                  <p className="label">
                    Gender <span className="RedClr">*</span>
                  </p>
                  <FormControl component="fieldset">
                    <RadioGroup
                      classes={{
                        root: classes.radiogrouRoot,
                      }}
                      aria-label="genderValue"
                      name="genderValue"
                      value={genderValue}
                      key={genderValue}
                      onChange={handleRadioInputChange}
                    >
                      <FormControlLabel
                        classes={{
                          root: classes.radioLabelRoot,
                          label: classes.radioLabel,
                        }}
                        value="Female"
                        control={
                          <Radio
                            classes={{
                              root: classes.rootRadio,
                              checked: classes.checked,
                            }}
                            size="small"
                          />
                        }
                        label="Female"
                      />
                      <FormControlLabel
                        classes={{
                          root: classes.radioLabelRoot,
                          label: classes.radioLabel,
                        }}
                        value="Male"
                        control={
                          <Radio
                            classes={{
                              root: classes.rootRadio,
                              checked: classes.checked,
                            }}
                            size="small"
                          />
                        }
                        label="Male"
                      />
                      <FormControlLabel
                        classes={{
                          root: classes.radioLabelRoot,
                          label: classes.radioLabel,
                        }}
                        value="Others"
                        control={
                          <Radio
                            classes={{
                              root: classes.rootRadio,
                              checked: classes.checked,
                            }}
                            size="small"
                          />
                        }
                        label="Others"
                      />
                    </RadioGroup>
                  </FormControl>
                </div>
              </div>
              <div className="row m-0 mt-3 align-items-center">
                <div className="col-6 pl-0">
                  <p className="label">
                    Password <span className="RedClr">*</span>
                  </p>
                  <InputBox
                    type="password"
                    className="formInputBox "
                    name="Password"
                    value={Password}
                    placeholder="Enter Password"
                    onChange={handleOnchangeInput(`Password`)}
                  />
                </div>
                <div className="col-6 pr-0">
                  <p className="label">
                    Confirm Password <span className="RedClr">*</span>
                  </p>
                  <InputBox
                    type="password"
                    className="formInputBox "
                    name="confirmPassword"
                    value={confirmPassword}
                    placeholder="Enter Confirm Password"
                    disabled={!Password ? true : false}
                    onChange={handleOnchangeInput(`confirmPassword`)}
                  />
                </div>
              </div>
              <div className="row m-0 align-items-center">
                <div className="col-6 pl-0">
                  {Password ? (
                    PasswordValid === 1 ? (
                      ""
                    ) : (
                      <p className="errMsg mt-1">
                        Your password must be at least 4 characters.
                      </p>
                    )
                  ) : (
                    ""
                  )}
                </div>
                <div className="col-6 pr-0">
                  {confirmPassword ? (
                    confirmPasswordValid ? (
                      ""
                    ) : (
                      <p className="errMsg mt-1">
                        Password and Confirm Password must match
                      </p>
                    )
                  ) : (
                    ""
                  )}
                </div>
              </div>
              <div className="row m-0 mt-4 align-items-center">
                <h4 className="heading">YOUR Driving Licence DETAILS</h4>
              </div>
              <div className="row m-0 mt-1 align-items-center">
                <div className="col-6 pl-0">
                  <p className="label">
                    License Expiry Date <span className="RedClr">*</span>
                  </p>
                  <div className="dateInput">
                    <MuiPickersUtilsProvider
                      utils={DateFnsUtils}
                      InputLabelProps={{ shrink: true }}
                    >
                      <DatePicker
                        value={this.state.selectedlicenceDate}
                        format={moment(this.state.selectedlicenceDate).format(
                          "DD/MM/YYYY"
                        )}
                        onChange={this.handleLienceChange}
                      />
                    </MuiPickersUtilsProvider>
                  </div>
                </div>
                <div className="col-6 pr-0"></div>
              </div>
              <div className="row m-0 mt-3 align-items-center">
                <div className="col-6 pl-0">
                  <p className="label">
                    License Front and Back Images{" "}
                    <span className="RedClr">*</span>
                  </p>
                  <div className="row m-0">
                    <div className="col-3 p-0">
                      {frontImgs && frontImgs.length > 0 ? (
                        frontImgs.map((data, index) => (
                          <div key={index}>
                            <div className="banner_file">
                              <img
                                src={data.image || data.image || data.thumbnail} 
                                alt=""
                              />
                              <label for="frontfiles" className="topEditIcon">
                                <img src={EDIT_ICON}></img>
                                <input
                                  id="frontfiles"
                                  type="file"
                                  name="frontImgs"
                                  onChange={handleUploadPic}
                                  style={{ display: "none" }}
                                  accept="image/.jpeg, .png, .jpg"
                                  alt=""
                                />
                              </label>
                            </div>
                          </div>
                        ))
                      ) : (
                        <div className="new_logo">
                          <label for="frontfiles" className="upload_file">
                            <img src={ADD_IMG_ICON} alt=""></img>
                            <span>Upload Front</span>
                            <input
                              id="frontfiles"
                              type="file"
                              name="frontImgs"
                              onChange={handleUploadPic}
                              style={{ display: "none" }}
                              accept="image/.jpeg, .png, .jpg"
                            />
                          </label>
                        </div>
                      )}
                    </div>
                    <div className="col-3 p-0">
                      {backImgs && backImgs.length > 0 ? (
                        backImgs.map((data, index) => (
                          <div key={index}>
                            <div className="banner_file">
                              <img
                                src={data.image || data.image || data.thumbnail}
                                alt=""
                              />
                              <label for="backfiles" className="topEditIcon">
                                <img src={EDIT_ICON} alt=""></img>
                                <input
                                  id="backfiles"
                                  type="file"
                                  name="backImgs"
                                  onChange={handleUploadPic}
                                  style={{ display: "none" }}
                                  accept="image/.jpeg, .png, .jpg"
                                />
                              </label>
                            </div>
                          </div>
                        ))
                      ) : (
                        <div className="new_logo">
                          <label for="backfiles" className="upload_file">
                            <img src={ADD_IMG_ICON} alt=""></img>
                            <span>Upload Back</span>
                            <input
                              id="backfiles"
                              type="file"
                              name="backImgs"
                              onChange={handleUploadPic}
                              style={{ display: "none" }}
                              accept="image/.jpeg, .png, .jpg"
                            />
                          </label>
                        </div>
                      )}
                    </div>
                  </div>
                  <div className="row m-0">
                    <div className="col-12">
                      <p className="errMsg">
                        {isDocValid == null || isDocValid
                          ? ""
                          : frontImgsErr || backImgsErr}
                      </p>
                    </div>
                  </div>
                </div>
                <div className="col-6 pr-0"></div>
              </div>

              <div className="row m-0 mt-3 align-items-center justify-content-center">
                <div className="col-5 p-0">
                  <div className={!isFormValid ? "inactive_btn" : "active_btn"}>
                    <CircularProgressButton
                      buttonText={"Next"}
                      // disabled={!isFormValid}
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

        {/* Img Cropper Module */}
        <Model open={cropModal} onClose={CloseModal}>
          <ImageCropper
            currentImg={currentImg}
            handleUploadMedia={handleUploadMedia}
            onClose={CloseModal}
          />
        </Model>

        <style jsx>
          {`
            .PersonalInfoPage {
              background: ${WHITE_COLOR};
            }

            .RedClr,
            .errMsg {
              color: red;
              font-size: 0.805vw;
              margin: 0;
              text-transfrom: capitalized;
            }

            .infoIcon {
              width: 0.658vw;
              margin-bottom: 0.146vw;
              cursor: pointer;
            }

            .label {
              font-size: 0.805vw;
              color: #B3B5CB;
              margin: 0px;
              //font-weight: 600;
            }

            :global(.passHitsContent) {
              padding: 0.732vw;
            }
            :global(.passHitsContent li) {
              font-size: 0.732vw;
              color: ${RED_COLOR};
              font-family: "Open Sans" !important;
              letter-spacing: 0.0219vw !important;
              text-transform: capitalize;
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
              border-radius: 24px;
              padding: 0;
              height: 2.489vw;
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
              background-color: ${WHITE_COLOR};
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
              background: ${WHITE_COLOR} !important;
              height: 100%;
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

            .dob_error {
              font-size: 15px;
              color: red;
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

            .banner_file {
              margin: 0.585vw 0px;
              margin-right: 1.098vw;
            }

            :global(.css-b1oeib-SingleValue) {
              font-weight: normal !important;
            }

            :global(.css-i4inn9) {
              font-weight: normal !important;
            }

            .banner_file img {
              width: 100%;
              height: 90px;
              object-fit: cover;
              box-shadow: 0px 3px 6px #00000012;
              border-radius: 6px;
              position: relative;
            }
            .upload_file {
              display: flex;
              justify-content: center;
              align-items: center;
              height: 90px;
              margin: 0.585vw 0px;
              margin-right: 1.098vw;
              flex-direction: column;
              cursor: pointer;
              background: #f8f8f8;
              border-radius: 6px;
              box-shadow: 0px 3px 6px #00000012;
            }

            .upload_file img {
              width: 30px;
            }

            .upload_file span {
              color: #999999;
              font-size: 10px;
              margin-top: 10px;
            }

            .calenderIcon {
              width: 11px;
            }

            .heading {
              color: #000000;
              font-family: ${FONT_FAMILY};
              font-size: 16px;
              letter-spacing: 0.0263vw;
              margin-bottom: 0.585vw;
              text-transform: uppercase;
            }

            :global(.dateInput > div) {
              width: 100% !important;
            }

            :global(.dateInput > div > div:after) {
              border-bottom: none !important;
            }

            :global(.dateInput > div > div:before) {
              border-bottom: none !important;
            }

            :global(.dateInput > div > div input) {
              height: 1.489vw;
              padding: 0.375rem 0.75rem;
              line-height: 1.5;
              background-color: rgb(255, 255, 255);
              background-clip: padding-box;
              border: 0.021vw solid rgb(162, 162, 162);
              border-radius: 0.25rem;
              transition: border-color 0.15s ease-in-out 0s,
                box-shadow 0.15s ease-in-out 0s;
              margin: 0.366vw 0px;
              font-size: 0.878vw;
              color: rgb(0, 0, 0);
            }

            .upload_photo,
            .profile_file {
              width: 100px;
              margin: 0 auto;
              position: relative;
            }
            .profile_file img {
              border-radius: 50%;
              padding: 10px;
            }
            .upload_photo img,
            .profile_file img {
              width: 100%;
              height: 100px;
              cursor: pointer;
              object-fit: cover;
            }
            .editIcon {
              position: absolute;
              bottom: 10px;
              right: 15px;
              box-shadow: 0px 3px 6px #00000029;
              background: ${WHITE_COLOR};
              border-radius: 50%;
              width: 20px;
              height: 20px;
              display: flex;
              align-items: center;
              justify-content: center;
            }

            .bottomEditIcon {
              position: absolute;
              bottom: 0px;
              right: 9px;
              width: 28px;
              height: 28px;
              margin: 0px;
            }

            .bottomEditIcon img {
              width: 100%;
              height: 100%;
              object-fit: cover;
              box-shadow: none;
              margin: 0;
              border-radius: 0;
              cursor: pointer;
              padding: 0;
            }

            .topEditIcon {
              position: absolute;
              top: -3px;
              left: -15px;
              width: 28px;
              height: 28px;
              margin: 0px;
            }

            .topEditIcon img {
              width: 100%;
              height: 100%;
              object-fit: cover;
              box-shadow: none;
              margin: 0;
              border-radius: 0;
              cursor: pointer;
            }
          `}
        </style>
      </Wrapper>
    );
  }
}

const mapStateToProps = (state) => {
  return {
    driverDetails: state.driverDetails,
  };
};

export default withStyles(styles)(connect(mapStateToProps)(PersonalInfo));
