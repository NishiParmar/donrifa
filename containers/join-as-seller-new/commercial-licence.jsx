// React Component
import React, { Component } from "react";
import { connect } from "react-redux";

// wrapper hoc
import Wrapper from "../../hoc/wrapper";

// jsx style component
import _JSXStyle from "styled-jsx/style";

// Config components
import {
  WHITE_COLOR,
  ADD_IMG_ICON,
  FILE_UPLOAD_SIZE,
  BLACK_COLOR,
  THEME_COLOR,
  THEME_COLOR_OPACITY,
  YelloW_Color_1,
  BG_LightGREY_COLOR_2,
  EDIT_ICON,
  GREY_VARIANT_9,
} from "../../lib/config";
import Model from "../../components/model/model";
import ImageCropper from "../CroppingTool/ImageCropper";
import moment from "moment";
import InputBox from "../../components/input-box/input-box";
import LocationSearchInput from "../location/location-search-box";
import NormalCheckbox from "../../components/checkbox/normal-checkbox";
import { isEmpty, isUndefined } from "lodash";
import CircularProgressButton from "../../components/button-loader/button-loader";
import { setStoreDetails } from "../../redux/actions/join-as-seller/join-as-seller";
import SelectInput from "../../components/selectInput/selectInput";
import TextField from "@material-ui/core/TextField";
import { withStyles } from "@material-ui/core/styles";
import DateFnsUtils from "@date-io/date-fns";
import {
  MuiPickersUtilsProvider,
  KeyboardDatePicker
} from "@material-ui/pickers";
import fileUploaderSingle from "../../lib/file-manager/signle-file-manager";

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

const KeyboardDatePickers = withStyles({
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
})(KeyboardDatePicker);
const commercialLicenseOptions = [
  { value: 1, label: "Dubai Economy" },
];

class CommercialLicense extends Component {
  state = {
    licenseDocument1: [],
    licenseDocument1File: [],
    licenseDocument2: [],
    licenseDocument2File: [],
    cropModal: false,
    currentImg: "",
    BillingAddress: {},
    commercialLicense: { value: 1, label: "Dubai Economy" },
    isFormValid: false,
    logoImgsNew: false,
    apiLoading: false,
    licenseIssueDate: new Date(),
    licenseExpiryDate: new Date(),
  };

  componentDidMount() {
    const { storeDetails } = this.props;
    if (storeDetails && storeDetails.commercialLicence) {
      this.setState(
        {
          licenseNumber: storeDetails.commercialLicence.licenseNumber,
          licenseIssueDate: storeDetails.commercialLicence.licenseIssueDate,
          licenseExpiryDate: storeDetails.commercialLicence.licenseExpiryDate,
          commercialLicense: storeDetails.commercialLicence.licenseIssuedAuthorityName,
          licenseActivities: storeDetails.commercialLicence.licenseActivities,
          PartnerEmiratesIdNumber: storeDetails.commercialLicence.licensePartnerEmiratesIdNumber,
          licenseDocument1: storeDetails.commercialLicence.licenseDocument1,
          licenseDocument2: storeDetails.commercialLicence.licenseDocument2,
          licenseDocument1File: storeDetails.commercialLicence.licenseDocument1File,
          licenseDocument2File: storeDetails.commercialLicence.licenseDocument2File,
          isDocValid: storeDetails.commercialLicence.licenseDocument1File ? true : false,
          logoImgsValid: storeDetails.commercialLicence.licenseDocument1File ? true : false,
          storeName: storeDetails.commercialLicence.storeName,
          BusinessLocationAddress:
            storeDetails.commercialLicence.BusinessLocationAddress,
          isBusinessAddressSelected: storeDetails.commercialLicence
            .BusinessLocationAddress
            ? true
            : false,
          BillingAddress: storeDetails.commercialLicence.BillingAddress,
          isBillingAddressSelected: storeDetails.commercialLicence.BillingAddress
            ? true
            : false,
          sameAsBussinessAddress:
            storeDetails.commercialLicence.sameAsBussinessAddress,
        },
        () => {
          this.checkIfFormValid();
        }
      );
    }
  }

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
  handleLocality = (e) => {

    this.setState({ locality: e.target.value })
  }
  handlePostCode = (e) => {
    this.setState({ postCode: e.target.value })
  }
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

  handleCommercialLicense = (value) => {
    this.setState({
      commercialLicense: value,
    });
  };


  // Function for User inputpayload
  handleOnchangeInput = (name) => (event) => {
    let inputControl = event.target;

    let tempPayload = { ...this.state.inputpayload };
    tempPayload[name] = inputControl.value;
    this.setState(
      {
        // inputpayload: { ...tempPayload },
        [name]: inputControl.value,
        FormEdit: true,
      },
      () => {
        this.checkIfFormValid();
      }
    );
  };

  // Function for User inputpayload
  handleOnchangeDatePicker = (name) => (event) => {
    // let inputControl = event;
    let tempPayload = { ...this.state.inputpayload };
    tempPayload[name] = event;
    this.setState(
      {
        // inputpayload: { ...tempPayload },
        [name]: event,
        FormEdit: true,
      },
      () => {
        this.checkIfFormValid();
      }
    );
  };

  // used to create inputpayload for selection inputs
  handleOnSelectInput = (name) => (e) => {
    if (name === "commercialLicense") {
      this.handleCommercialLicense(e);
    }
    let tempPayload = { ...this.state.inputpayload };
    tempPayload[name] = e;
    this.setState(
      {
        // inputpayload: { ...tempPayload },
        [name]: e,
        FormEdit: true,
      },
      () => {

        this.checkIfFormValid();
      }
    );
  };

  // Update Billing Address
  updateBillingAddress = (data) => {
    if (data) {
      let locationObject = {
        address: data.address,
        addressLine1: "",
        city: data.city,
        country: data.country,
        state: data.stateName,
        postCode: data.zipCode,
        lat: data.lat,
        long: data.lng,
        addressArea: data.area,
      };
      this.setState(
        {
          isBillingAddressSelected: true,
          BillingAddress: { ...locationObject },
          FormEdit: true,
        },
        () => {
          this.checkIfFormValid();
        }
      );
    } else {
      this.setState({ isBillingAddressSelected: false }, () => {
        this.checkIfFormValid();
      });
    }
  };

  // Update Business Address
  updateBusinessAddress = (data) => {
    if (data) {
      let locationObject = isEmpty(data)
        ? {}
        : {
          address: data.address,
          addressLine1: "",
          city: data.city,
          country: data.country,
          state: data.stateName,
          postCode: data.zipCode,
          lat: data.lat,
          long: data.lng,
          addressArea: data.area,
        };
      this.setState(
        {
          isBusinessAddressSelected: true,
          BusinessLocationAddress: { ...locationObject },
          FormEdit: true,
          BillingAddress: this.state.sameAsBussinessAddress
            ? { ...locationObject }
            : this.state.BillingAddress,
        },
        () => {
          this.checkIfFormValid();
        }
      );
    } else {
      this.setState(
        {
          isBusinessAddressSelected: false,
          BusinessLocationAddress: {},
        },
        () => {
          this.checkIfFormValid();
        }
      );
    }
  };

  // Function for checkbox inputpayload
  handleOnchangeCheckbox = (name) => (event) => {
    this.setState(
      {
        [name]: event.target.checked,
        BillingAddress:
          event.target.checked == true
            ? { ...this.state.BusinessLocationAddress }
            : {},
      },
      () => {
        this.checkIfFormValid();
      }
    );
  };

  // Function to Validate form
  checkIfFormValid = () => {
    const {
      licenseNumber,
      licenseIssueDate,
      licenseExpiryDate,
      commercialLicense,
      licenseActivities,
      PartnerEmiratesIdNumber,
      licenseDocument1,
      licenseDocument2,
      isDocValid,
      logoImgsValid,
      storeName,
      isBusinessAddressSelected,
      isBillingAddressSelected,
      sameAsBussinessAddress,
      BusinessLocationAddress,
      BillingAddress,
    } = this.state;
    let isFormValid = false;
    isFormValid =
        licenseNumber &&
        licenseIssueDate &&
        licenseExpiryDate &&
        !isEmpty(commercialLicense) &&
        licenseActivities &&
        licenseDocument1.length > 0 &&
        licenseDocument2.length > 0 &&
        PartnerEmiratesIdNumber
        // isDocValid &&
        // logoImgsValid &&
        // storeName &&
        // isBusinessAddressSelected &&
        // !isEmpty(BusinessLocationAddress) &&
        // !isEmpty(BillingAddress) &&
        // (sameAsBussinessAddress ? true : isBillingAddressSelected)
        ? true
        : false;

    this.setState({
      isFormValid,
    });
  };

  handleUploadDocument = async () => {
    const { licenseDocument1File } = this.state;
    this.setState({
      apiLoading: true,
    });
    
    let ImgLink = await fileUploaderSingle(
      [...licenseDocument1File]
    );
    this.setState({
      licenseDocument1link: [ImgLink],
    });

    this.handlelicenseDocument2();
  };
  
  // Uploind Imges Via API Call
  handlelicenseDocument2 = async () => {
    const { licenseDocument2File } = this.state;
    this.setState({
      apiLoading: true,
    });
    
    let ImgLink = await fileUploaderSingle(
      [...licenseDocument2File]
    );
    this.setState({
      licenseDocument2link: [ImgLink],
    }, () => {
      this.hanldeScrrenChange(this.state.licenseDocument2link);
    });

  };

  // Screen Change
  hanldeScrrenChange = (licenseDocument2links) => {
    const {
      licenseDocument1,
      licenseDocument2,
      licenseDocument2File,
      licenseDocument1File,
      storeName,
      BusinessLocationAddress,
      BillingAddress,
      sameAsBussinessAddress,
      licenseDocument1link,
    } = this.state;
    let commercialLicence = {
      licenseNumber: this.state.licenseNumber,
      licenseIssueDate: this.state.licenseIssueDate,
      licenseExpiryDate: this.state.licenseExpiryDate,
      licenseIssuedAuthorityName: this.state.commercialLicense,
      licenseActivities: this.state.licenseActivities,
      licensePartnerEmiratesIdNumber: this.state.PartnerEmiratesIdNumber,
      licenseDocument1: [...licenseDocument1],
      licenseDocument1File: [...licenseDocument1File],
      licenseDocument1link: licenseDocument1link,
      licenseDocument2: [...licenseDocument2],
      licenseDocument2File: [...licenseDocument2File],
      licenseDocument2link: licenseDocument2links,
      storeName: storeName,
      BusinessLocationAddress: BusinessLocationAddress,
      BillingAddress: BillingAddress,
      sameAsBussinessAddress: sameAsBussinessAddress,
    };
    this.props.dispatch(setStoreDetails("commercialLicence", { ...commercialLicence }));
    this.props.handleNext();
    this.setState({
      apiLoading: false,
    });
  };

  render() {
    const {
      licenseDocument1,
      licenseDocument2,
      currentImg,
      cropModal,
      isDocValid,
      logoImgsErr,
      storeName,
      BusinessLocationAddress,
      BillingAddress,
      sameAsBussinessAddress,
      isFormValid,

      licenseNumber,
      licenseIssueDate,
      licenseExpiryDate,
      commercialLicense,
      licenseActivities,
      PartnerEmiratesIdNumber,
      apiLoading
    } = this.state;
    const {
      handleUploadPic,
      handleUploadMedia,
      CloseModal,
      handleOnchangeInput,
      handleOnchangeDatePicker,
      handleOnSelectInput,
      updateBusinessAddress,
      updateBillingAddress,
      handleOnchangeCheckbox,
      hanldeScrrenChange,
      handleUploadDocument,
    } = this;
    return (
      <Wrapper>
        <div className="GeneralInfoPage my-3 py-4">
          <div className="row m-0">
            <div className="col-10 p-0 mx-auto">
              <div className="sectionTitle">Commercial License</div> 

              <div className="row m-0 mt-3">
                {/* Licence No */}
                <div className="col-6 pl-0">
                  <TextFields
                    type="text"
                    placeholder="License Number*"

                    name="licenseNumber"
                    value={licenseNumber}
                    onChange={handleOnchangeInput(`licenseNumber`)}

                    label={`License Number*`}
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
                 {/* Licence Date */}
                 <div className="col-6 pl-0">
                    <MuiPickersUtilsProvider utils={DateFnsUtils}>
                        <KeyboardDatePickers
                            // disableToolbar
                            name="licenseIssueDate"
                            value={licenseIssueDate}
                            onChange={this.handleOnchangeDatePicker('licenseIssueDate')}
                            inputVariant="outlined"
                            format="dd/MM/yyyy"
                            margin="normal"
                            id="date-picker-inline"
                            label="License Issue Date*"
                            KeyboardButtonProps={{
                                "aria-label": "change date"
                            }}
                        />
                    </MuiPickersUtilsProvider>
                  </div>
              </div>

              <div className="row m-0 mt-3 align-items-center">
                <div className="col-6 pl-0">
                  <MuiPickersUtilsProvider utils={DateFnsUtils}>
                    <KeyboardDatePickers
                        // disableToolbar
                        inputVariant="outlined"
                        format="dd/MM/yyyy"
                        margin="normal"
                        id="date-picker-inline"
                        label="Commercial License Expiry Date*"
                        name="licenseExpiryDate"
                        value={licenseExpiryDate}
                        onChange={this.handleOnchangeDatePicker('licenseExpiryDate')}
                        KeyboardButtonProps={{
                            "aria-label": "change date"
                        }}
                    />
                  </MuiPickersUtilsProvider>
                </div>

                <div className="col-6 pl-0">
                  <SelectInput
                    sellerInfo="true"
                    placeholder="Commercial License Issuing Authority*"
                    options={commercialLicenseOptions}
                    value={commercialLicense}
                    onChange={handleOnSelectInput('commercialLicense')}
                  />
                </div>
              </div>

              <div className="row m-0 mt-3 align-items-center">
                <div className="col-6 pl-0">
                <TextFields
                    type="text"
                    placeholder="Commercial License Activities*"

                    name="licenseActivities"
                    value={licenseActivities}
                    onChange={handleOnchangeInput(`licenseActivities`)}

                    label={`Commercial License Activities*`}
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
                <div className="col-6 pl-0">
                  <TextFields
                    type="number"
                    placeholder="Commercial License Partner Emirates Id Number*"
                    
                    name="PartnerEmiratesIdNumber"
                    value={PartnerEmiratesIdNumber}
                    onChange={handleOnchangeInput(`PartnerEmiratesIdNumber`)}

                    label={`Commercial License Partner Emirates Id Number*`}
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
                <div className="col-6 p-0">
                  <p className="label">
                    Commercial License Scan* <span className="RedClr">*</span>
                  </p>
                    <div className="row col-8 m-0 pl-0 align-items-center">
                      <div className="col-6 pr-2 pl-0">
                        {licenseDocument1 && licenseDocument1.length > 0 ? (
                          licenseDocument1.map((data, index) => (
                            <div key={index}>
                              <div className="banner_file">
                                <img
                                  src={data.image || data.image || data.thumbnail}
                                  alt=""
                                />
                                <label for="licenseDocument1" className="bottomEditIcon">
                                  <img src={EDIT_ICON} alt=""></img>
                                  <input
                                    id="licenseDocument1"
                                    type="file"
                                    name="licenseDocument1"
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
                            <label for="licenseDocument1" className="upload_file">
                              <img src={ADD_IMG_ICON} alt=""></img>
                              <span>Upload Image</span>
                              <input
                                id="licenseDocument1"
                                type="file"
                                name="licenseDocument1"
                                onChange={handleUploadPic}
                                style={{ display: "none" }}
                                accept="image/.jpeg, .png, .jpg"
                              />
                            </label>
                          </div>
                        )}
                      </div>
                      <div className="col-6 pl-2 pr-0">
                        {licenseDocument2 && licenseDocument2.length > 0 ? (
                          licenseDocument2.map((data, index) => (
                            <div key={index}>
                              <div className="banner_file">
                                <img
                                  src={data.image || data.image || data.thumbnail}
                                  alt=""
                                />
                                <label for="licenseDocument2" className="bottomEditIcon">
                                  <img src={EDIT_ICON} alt=""></img>
                                  <input
                                    id="licenseDocument2"
                                    type="file"
                                    name="licenseDocument2"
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
                            <label for="licenseDocument2" className="upload_file">
                              <img src={ADD_IMG_ICON} alt=""></img>
                              <span>Upload Image</span>
                              <input
                                id="licenseDocument2"
                                type="file"
                                name="licenseDocument2"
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
                          {isDocValid == null || isDocValid ? "" : logoImgsErr}
                        </p>
                      </div>
                    </div>
                </div>
              </div>

              {/* btn Module */}
              <div className="row m-0 mt-5  align-items-center justify-content-between">
                <div className="termCondtionDocText">
                    <label className="clickhereText" onClick={this.props.handleTermCondition}>Click here</label>
                    <label className="pl-1">to read seller Terms & Conditions.</label>
                </div>
                <div className="col-5 p-0">
                  <div className={!isFormValid ? "inactive_btn" : "active_btn"}>
                    <CircularProgressButton
                      buttonText={"Next"}
                      disabled={!isFormValid}
                      onClick={handleUploadDocument}
                      loading={apiLoading}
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
            aspectRatioFree={true}
            handleUploadMedia={handleUploadMedia}
            onClose={CloseModal}
          />
        </Model>

        <style jsx>
          {`
            .GeneralInfoPage {
              background: ${WHITE_COLOR};
            }
            .sectionTitle{
              font-size: 15px;
              //font-weight: 700;
          }
          .clickhereText{
            border-bottom: 1px solid ${THEME_COLOR};
            color: ${THEME_COLOR};
            cursor: pointer;
          }

          .termCondtionDocText{
            font-size: 14px;
          }

          :global(input[type=number]::-webkit-inner-spin-button, 
          input[type=number]::-webkit-outer-spin-button) { 
            -webkit-appearance: none; 
            margin: 0; 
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

            :global(.MuiDialog-paperScrollPaper) {
              display: initial!important;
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

            :global(.formInputBox:disabled) {
              color: ${BLACK_COLOR};
              opacity: 0.5;
            }

            :global(.noFocus:focus) {
              background-color: #fff;
              outline: 0;
              border: 0.021vw solid #a2a2a2;
              box-shadow: none;
            }

            :global(.formInputBox::placeholder) {
              color: #bfbfbf;
              font-weight: lighter;
            }

            .checkBox {
              position: absolute;
              right: 0;
              top: -12px;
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
              bottom: -4px;
              right: 0px;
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
    storeDetails: state.storeDetails,
  };
};

export default connect(mapStateToProps)(CommercialLicense);
