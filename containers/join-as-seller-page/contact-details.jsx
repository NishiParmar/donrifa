// React Component
import React, { Component } from "react";
import { connect } from "react-redux";

// wrapper hoc
import Wrapper from "../../hoc/wrapper";

// jsx style component
import _JSXStyle from "styled-jsx/style";

// Config components
import {
  ADD_IMG_ICON,
  BG_LightGREY_COLOR_2,
  BLACK_COLOR,
  EDIT_ICON,
  FILE_UPLOAD_SIZE,
  GREY_VARIANT_9,
  THEME_COLOR,
  THEME_COLOR_OPACITY,
  WHITE_COLOR,
  YelloW_Color_1,
} from "../../lib/config";
import InputBox from "../../components/input-box/input-box";
import IntlTelInput from "react-intl-tel-input";

import {
  COUNTRY_CODE,
  MOBILE,
} from "../../lib/input-control-data/input-definitions";
import Model from "../../components/model/model";
import ImageCropper from "../CroppingTool/ImageCropper";
import CircularProgressButton from "../../components/button-loader/button-loader";
import moment from "moment";
import {
  requiredValidator,
  validatePhoneNumber,
} from "../../lib/validation/validation";
import { setStoreDetails } from "../../redux/actions/join-as-seller/join-as-seller";
import SelectInput from "../../components/selectInput/selectInput";

class ContactDetails extends Component {
  state = {
    inputpayload: {
      preferredCountries: ["in"],
    },
    profilePicImgs: [],
    cropModal: false,
    currentImg: "",
    profilePicImgsFile: [],
    profilePicImgsNew: false,
    isFormValid: false,
  };

  componentDidMount() {
    this.validatePhoneInput();
    const { storeDetails } = this.props;
    if (storeDetails && storeDetails.contactDetails) {
      let payload = {
        Name: storeDetails.contactDetails.Name,
        Email: storeDetails.contactDetails.Email,
        mobile: storeDetails.contactDetails.mobile,
        preferredCountries: storeDetails.contactDetails.preferredCountries,
        countryCode: storeDetails.contactDetails.countryCode,
        roleManager: storeDetails.contactDetails.roleManager,
      };
      this.setState(
        {
          profilePicImgs: storeDetails.contactDetails.profilePicImgs,
          profilePicImgsFile: storeDetails.contactDetails.profilePicImgsFile,
          isDocValid: storeDetails.contactDetails.profilePicImgs ? true : false,
          profilePicImgsValid: storeDetails.contactDetails.profilePicImgs
            ? true
            : false,
          inputpayload: { ...payload },
          EmailValid: 1,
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

  // Function for User inputpayload
  handleOnchangeInput = (name) => (event) => {
    let inputControl = event.target;
    if (name === "Email") {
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

  // Function to Validate form
  checkIfFormValid = () => {
    const {
      inputpayload,
      EmailValid,
      isPhoneValid,
      profilePicImgsValid,
      isDocValid,
    } = this.state;
    let isFormValid = false;
    isFormValid =
      inputpayload.Name &&
      inputpayload.Email &&
      EmailValid == 1 &&
      isPhoneValid &&
      inputpayload.mobile &&
      isDocValid &&
      profilePicImgsValid &&
      inputpayload.roleManager
        ? true
        : false;
    this.setState({
      isFormValid,
    });
  };

  // Screen Change
  hanldeScrrenChange = () => {
    const { inputpayload, profilePicImgs, profilePicImgsFile } = this.state;
    let contactDetails = {
      Name: inputpayload.Name,
      Email: inputpayload.Email,
      mobile: inputpayload.mobile,
      preferredCountries: inputpayload.preferredCountries,
      countryCode: inputpayload.countryCode,
      roleManager: inputpayload.roleManager,
      profilePicImgs: profilePicImgs,
      profilePicImgsFile: profilePicImgsFile,
    };
    this.props.dispatch(setStoreDetails("contactDetails", contactDetails));
    this.props.handleNext();
  };

  // used to create inputpayload for selection inputs
  handleOnSelectInput = (name) => (e) => {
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

  render() {
    const {
      handleOnchangeInput,
      handleOnchangeflag,
      handleOnchangePhone,
      handleUploadPic,
      handleUploadMedia,
      CloseModal,
      hanldeScrrenChange,
      handleOnSelectInput,
    } = this;
    const {
      Name,
      Email,
      mobile,
      preferredCountries,
      roleManager,
    } = this.state.inputpayload;
    const {
      currentImg,
      cropModal,
      isDocValid,
      profilePicImgs,
      profilePicImgsErr,
      isFormValid,
      EmailValid,
      isPhoneValid,
    } = this.state;

    const roleManagerOptions = [
      { value: 1, label: "Dispatcher" },
      { value: 2, label: "Admin" },
      { value: 3, label: "Manager" },
      { value: 4, label: "Picker" },
      { value: 5, label: "Packer" },
      { value: 6, label: "Comptroller" },
      { value: 7, label: "Blog Manager" },
      { value: 8, label: "Analytics" },
    ];
    return (
      <Wrapper>
        <div className="ContactDetailsPage my-3 py-4">
          <div className="row m-0">
            <div className="col-10 p-0 mx-auto">
              <div className="row m-0 mt-3 align-items-center">
                <div className="col-6 pl-0">
                  <p className="label">
                    Name <span className="RedClr">*</span>
                  </p>
                  <InputBox
                    type="text"
                    className="formInputBox"
                    name="Name"
                    value={Name}
                    placeholder="Enter Name"
                    onChange={handleOnchangeInput(`Name`)}
                  />
                </div>
                <div className="col-6 pr-0">
                  <p className="label">
                    Email <span className="RedClr">*</span>
                  </p>
                  <InputBox
                    type="email"
                    className="formInputBox "
                    name="Email"
                    value={Email}
                    placeholder="Enter Email"
                    onChange={handleOnchangeInput(`Email`)}
                  />
                </div>
              </div>
              <div className="row m-0 align-items-center">
                <div className="col-6 pl-0"></div>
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
                    Role Manager <span className="RedClr">*</span>
                  </p>
                  <SelectInput
                    personalInfo="true"
                    placeholder="Select Role Manager"
                    options={roleManagerOptions}
                    value={roleManager}
                    onChange={handleOnSelectInput(`roleManager`)}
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
                <div className="col-6 pr-0"></div>
              </div>
              <div className="row m-0 mt-3">
                <div className="col-6 pl-0">
                  <p className="label">
                    Upload Profile Picture <span className="RedClr">*</span>
                  </p>
                  <div className="row m-0">
                    <div className="col-3 p-0">
                      {profilePicImgs && profilePicImgs.length > 0 ? (
                        profilePicImgs.map((data, index) => (
                          <div key={index}>
                            <div className="banner_file">
                              <img
                                src={data.image || data.image || data.thumbnail}
                                alt=""
                              />
                              <label
                                for="profilePicfiles"
                                className="bottomEditIcon"
                              >
                                <img src={EDIT_ICON} alt=""></img>
                                <input
                                  id="profilePicfiles"
                                  type="file"
                                  name="profilePicImgs"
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
                          <label for="profilePicfiles" className="upload_file">
                            <img src={ADD_IMG_ICON} alt=""></img>
                            <span>Upload Image</span>
                            <input
                              id="profilePicfiles"
                              type="file"
                              name="profilePicImgs"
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
                          : profilePicImgsErr}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
              <div className="row m-0 mt-3 align-items-center justify-content-center">
                <div className="col-5 p-0">
                  <div className={!isFormValid ? "inactive_btn" : "active_btn"}>
                    <CircularProgressButton
                      buttonText={"Next"}
                      disabled={!isFormValid}
                      onClick={hanldeScrrenChange}
                      // loading={loading}
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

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
            .ContactDetailsPage {
              background: ${WHITE_COLOR};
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

            :global(.ContactDetailsPage .PhoneInput) {
              position: relative;
              margin-top: 0.366vw;
              width: 100%;
            }

            :global(.ContactDetailsPage .PhoneInput > div > .intl-tel-input) {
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

            :global(.ContactDetailsPage
                .PhoneInput
                > div
                > .intl-tel-input
                > #phoneNum) {
              width: 100%;
              line-height: 1 !important;
              color: ${BLACK_COLOR};
              background-color: ${"transparent"};
              background-clip: padding-box;
              transition: border-color 0.15s ease-in-out,
                box-shadow 0.15s ease-in-out;
              font-size: 0.878vw;
              padding: 0 0.366vw !important;
              margin-left: 0.366vw !important;
              flex-grow: 1;
              border: none;
             
            }

            :global(.ContactDetailsPage
                .PhoneInput
                > div
                > .intl-tel-input
                .flag-container
                .country-list) {
              width: 21.961vw !important;
              margin: 0.219vw 0 0 0;
            }

            :global(.ContactDetailsPage
                .PhoneInput
                > div
                > .intl-tel-input
                .flag-container
                .country-list
                .country) {
              font-size: 0.878vw;
            }

            :global(.ContactDetailsPage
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

            :global(.ContactDetailsPage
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

            :global(.ContactDetailsPage
                .PhoneInput
                > div
                > .intl-tel-input
                .flag-container
                .selected-flag) {
              width: 100% !important;
              background: transparent !important;
              height: 100%;
              margin-left: 6px;
            }

            :global(.ContactDetailsPage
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

            :global(.ContactDetailsPage
                .PhoneInput
                > div
                > .intl-tel-input
                .flag-container
                .selected-flag:focus) {
              box-shadow: none !important;
            }

            :global(.ContactDetailsPage
                .PhoneInput
                > div
                > .intl-tel-input
                .flag-container
                .selected-flag
                .selected-dial-code:focus) {
              border: none !important;
              box-shadow: none !important;
            }

            :global(.ContactDetailsPage
                .PhoneInput
                > div
                > .intl-tel-input
                .flag-container
                .selected-flag) {
              background: ${WHITE_COLOR};
              width: fit-content !important;
              padding: 0;
            }

            :global(.ContactDetailsPage
                .PhoneInput
                > div
                > .intl-tel-input
                .flag-container
                .selected-flag:hover) {
              background: ${WHITE_COLOR};
            }

            :global(.ContactDetailsPage
                .PhoneInput
                > div
                > .intl-tel-input
                .flag-container
                .selected-flag
                .iti-flag) {
              display: none;
            }

            :global(.ContactDetailsPage
                .PhoneInput
                > div
                > .intl-tel-input
                .flag-container
                .selected-flag
                .iti-arrow) {
              display: none;
            }

            .banner_file img {
              width: 100px;
              height: 90px;
              object-fit: cover;
              box-shadow: 0px 3px 6px #00000012;
              border-radius: 6px;
              margin: 10px 0;
              position: relative;
            }

            .upload_file {
              display: flex;
              justify-content: center;
              align-items: center;
              height: 90px;
              margin: 10px 0;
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

            :global(.deleteImg_btn) {
              width: fit-content;
              text-transform: capitalize;
              font-size: 11px;
              color: red;
              border: none;
              margin: 0;
              padding: 0;
              cursor: pointer;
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

            .bottomEditIcon {
              position: absolute;
              bottom: -5px;
              right: -22px;
              width: 28px;
              height: 28px;
              margin: 0;
            }

            .bottomEditIcon img {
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
    storeDetails: state.storeDetails,
  };
};

export default connect(mapStateToProps)(ContactDetails);
