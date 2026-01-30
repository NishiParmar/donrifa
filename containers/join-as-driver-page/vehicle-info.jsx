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
  FONT_FAMILY,
  GREY_VARIANT_9,
  THEME_COLOR,
  THEME_COLOR_OPACITY,
  WHITE_COLOR,
  YelloW_Color_1,
} from "../../lib/config";
import Model from "../../components/model/model";
import ImageCropper from "../CroppingTool/ImageCropper";
import InputBox from "../../components/input-box/input-box";
import SelectInput from "../../components/selectInput/selectInput";
import NormalCheckbox from "../../components/checkbox/normal-checkbox";
import CircularProgressButton from "../../components/loader/progress-loader";
import moment from "moment";
import {
  getVehicleType,
  getYears,
  getMakeTypes,
  getModelTypes,
  postDriver,
} from "../../services/join-as-driver";
import { setDriverDetails } from "../../redux/actions/join-as-driver/join-as-driver";
import { getCookie } from "../../lib/session";
import fileUploaderSingle from "../../lib/file-manager/signle-file-manager";
import platform from "platform";
import { getMyIP } from "../../lib/platform/user-platform-data";
import { getDeviceId } from "../../lib/platform/device-data";
import { formatDate } from "../../lib/date-operation/date-operation";
import Snackbar from "../../components/snackbar-new/snackbar";

const colorArr = [
  "Black",
  "Blue",
  "Green",
  "Red",
  "Orange",
  "Violet",
  "Indigo",
  "Yellow ",
];
class VehicleInfo extends Component {
  state = {
    vehicleImgs: [],
    cropModal: false,
    currentImg: "",
    vehicleImgsFile: [],
    vehicleImgsNew: false,
    isFormValid: false,
    inputpayload: {},
    VehicleTypeArr: [],
    yearArr: [],
    makeArr: [],
    modelArr: [],
  };

  handleSlidetoTop = () => {
    document.body.scrollTop = 0; // For Safari
    document.documentElement.scrollTop = 0; // For Chrome, Firefox, IE and Opera
  };

  componentDidMount() {
    this.handleSlidetoTop();
    this.handleGetVehicleType();
    this.handleGetYears();
    const { driverDetails } = this.props;
    if (driverDetails && driverDetails.vehicleInfo) {
      let payload = {
        platNum: driverDetails.vehicleInfo.platNum,
        vehicleType: driverDetails.vehicleInfo.vehicleType,
        vehicleYear: driverDetails.vehicleInfo.vehicleYear,
        vehicleMake: driverDetails.vehicleInfo.vehicleMake,
        vehicleModel: driverDetails.vehicleInfo.vehicleModel,
        color: driverDetails.vehicleInfo.color,
        termsConditions: driverDetails.vehicleInfo.termsConditions,
      };
      this.setState(
        {
          inputpayload: { ...payload },
          vehicleImgs: driverDetails.vehicleInfo.vehicleImgs,
          vehicleImgsFile: driverDetails.vehicleInfo.vehicleImgsFile,
          vehicleImgsValid: driverDetails.vehicleInfo.vehicleImgs
            ? true
            : false,
          isDocValid: driverDetails.vehicleInfo.vehicleImgs ? true : false,
        },
        () => {
          this.checkIfFormValid();
        }
      );
    }
  }

  // Function to get vehicle model type
  handleGetVehicleModelTypes = (makeValue) => {
    let payload = {
      year: this.state.inputpayload.vehicleYear.value,
      makeId: makeValue,
    };
    getModelTypes(payload)
      .then((res) => {
        this.setState({
          modelArr: res && res.data && res.data.data,
        });
      })
      .catch((err) => {
      });
  };

  // Function to get vehicle make type
  handleGetVehicleMakeTypes = (yearValue) => {
    getMakeTypes(yearValue)
      .then((res) => {
        this.setState({
          makeArr: res && res.data && res.data.data,
        });
      })
      .catch((err) => {
      });
  };

  // Function to get year values
  handleGetYears = () => {
    getYears()
      .then((res) => {
        this.setState({
          yearArr: res && res.data && res.data.data,
        });
      })
      .catch((err) => {
      });
  };

  // Function to get Vehicle type
  handleGetVehicleType = () => {
    const { driverDetails } = this.props;
    let payload = {
      cityId:
        driverDetails &&
        driverDetails.personalInfo &&
        driverDetails.personalInfo.city &&
        driverDetails.personalInfo.city.value,
      serviceType: 3, // 1-Ride, 2-Delivery, 3-Both
    };
    getVehicleType(payload)
      .then((res) => {
        if (res.status == 200) {
          this.setState({
            VehicleTypeArr: res && res.data && res.data.data,
          });
        }
      })
      .catch((err) => {
      });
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

  // used to create inputpayload for selection inputs
  handleOnSelectInput = (name) => (e) => {
    if (name === "vehicleYear") {
      this.handleGetVehicleMakeTypes(e.value);
    }
    if (name === "vehicleMake") {
      this.handleGetVehicleModelTypes(e.value);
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
    const { inputpayload, isDocValid, vehicleImgsValid } = this.state;
    let isFormValid = false;
    isFormValid =
      isDocValid &&
      vehicleImgsValid &&
      inputpayload.platNum &&
      inputpayload.vehicleType &&
      inputpayload.vehicleYear &&
      inputpayload.vehicleMake &&
      inputpayload.vehicleModel &&
      inputpayload.color &&
      inputpayload.termsConditions
        ? true
        : false;
    this.setState({
      isFormValid,
    });
  };

  hanldeScrrenChange = () => {
    this.setState({
      apiLoading: true,
    });
    const { inputpayload, vehicleImgs, vehicleImgsFile } = this.state;
    let vehicleInfo = {
      vehicleImgs: vehicleImgs,
      vehicleImgsFile: vehicleImgsFile,
      platNum: inputpayload.platNum,
      vehicleType: inputpayload.vehicleType,
      vehicleYear: inputpayload.vehicleYear,
      vehicleMake: inputpayload.vehicleMake,
      vehicleModel: inputpayload.vehicleModel,
      color: inputpayload.color,
      termsConditions: inputpayload.termsConditions,
    };
    this.props.dispatch(setDriverDetails("vehicleInfo", { ...vehicleInfo }));
    this.handleUploadpersonalInfoImgs();
  };

  handleUploadpersonalInfoImgs = async () => {
    let ImgLink = await fileUploaderSingle(
      this.props.driverDetails.personalInfo.profileImgsFile
    );
    let temppersonalInfo = { ...this.props.driverDetails.personalInfo };
    temppersonalInfo.profileImgsLink = ImgLink;

    let FrontImgLink = await fileUploaderSingle(
      this.props.driverDetails.personalInfo.frontImgsFile
    );
    temppersonalInfo.frontImgsLink = FrontImgLink;

    let BackImgLink = await fileUploaderSingle(
      this.props.driverDetails.personalInfo.backImgsFile
    );
    temppersonalInfo.backImgsLink = BackImgLink;

    this.props.dispatch(
      setDriverDetails("personalInfo", { ...temppersonalInfo })
    );
    this.handleUploadVehicleInfoImgs();
  };

  // Uploading Fileswith API Call
  handleUploadVehicleInfoImgs = async () => {
    let ImgLink = await fileUploaderSingle(
      this.props.driverDetails.vehicleInfo.vehicleImgsFile
    );
    let tempvehicleInfo = { ...this.props.driverDetails.vehicleInfo };
    tempvehicleInfo.vehicleImgsLink = ImgLink;
    this.props.dispatch(
      setDriverDetails("vehicleInfo", { ...tempvehicleInfo })
    );

    // Post Driver API Call
    this.handlePostDeriver();
  };

  // Post Driver API Call
  handlePostDeriver = async () => {
    const { driverDetails } = this.props;
    let myIp = await getMyIP();

    let payload = {
      firstName: driverDetails.personalInfo.firstName,
      lastName: driverDetails.personalInfo.lastName,
      email: driverDetails.personalInfo.Email,
      password: driverDetails.personalInfo.Password,
      countryCode: driverDetails.personalInfo.countryCode,
      mobile: driverDetails.personalInfo.mobile,
      latitude: getCookie("lat"),
      longitude: getCookie("long"),
      profilePic: driverDetails.personalInfo.profileImgsLink,
      // shoppingAvailable: 0, // 0 - false ,1- true
      gender:
        driverDetails.personalInfo.genderValue === "Others"
          ? 0
          : driverDetails.personalInfo.genderValue === "Male"
          ? 1
          : 2, // 0 - Other , 1 - Male,2- Female
      driverType: 2, // 1 - store Driver ,2- App Manage Driver,3 - Operator Driver
      deviceType: 3, // 1 - IOS,2 - Android 3-web
      deviceId: getDeviceId(),
      deviceOsVersion: platform.os.family + "-" + platform.os.version,
      appVersion: platform.version,
      deviceMake: platform.name,
      deviceModel: platform.version,
      ipAddress: myIp,
      // driverLicenseNumber: "1231232131",
      driverLicenseExpiry: driverDetails.personalInfo.LicenseExpiryDate,
      driverLicense: `${driverDetails.personalInfo.frontImgsLink}, ${driverDetails.personalInfo.backImgsLink}`,
      countryId: driverDetails.personalInfo.country.value,
      countryName: driverDetails.personalInfo.country.label,
      cityId: driverDetails.personalInfo.city.value,
      storeId: "",
      storeName: "",
      // operatorId: "",
      // operatorName: "",
      cityName: driverDetails.personalInfo.city.label,
      dateOfBirth: driverDetails.personalInfo.dob,
      planID: "",
      planName: "",
      storeTypeId: 0, // 0-FreeLanceDriver 1- food ,2- grocery, 3- fashion, 4- sendPackages ,5- laundry,6- pharmacy,7- e-commerceAffiliate,8- e-CommercePartner 9- orderAnything
      storeType: "FreeLanceDriver",
      categoryName: {
        en: "",
      },
      categoryId: "",
      serviceType: 3, // 1-Ride, 2-Delivery, 3-Both
      storeFrontTypeId: 0, // 0-Freelancer Driver,1-singleLocation,2-Store front for parent store,3-promoter(Re-seller or Affililiate),4-full-fillmentCenter(FC),5-distributionCenter(DC),6-distributor,7-retailer
      storeFrontType: "Freelancer Driver",
      supportedDeliveryType: 1,
      type: 2, // 1-admin 2-app
      vehicleYear: driverDetails.vehicleInfo.vehicleYear.value,
      platNo: driverDetails.vehicleInfo.platNum,
      colour: driverDetails.vehicleInfo.color.value,
      vehicleImage: driverDetails.vehicleInfo.vehicleImgsLink,
      typeId: driverDetails.vehicleInfo.vehicleType.value,
      makeId: driverDetails.vehicleInfo.vehicleMake.value,
      modelId: driverDetails.vehicleInfo.vehicleModel.value,
      attributes: [],
      vehiclePreference: "",

      motorInsuImage:
        "https://shoppd.s3.ap-south-1.amazonaws.com/VehicleDocuments/1593165406102.pdf", // --?
      motorInsuImageDate: "2021-12-31", // --?
      registrationCert:
        "https://shoppd.s3.ap-south-1.amazonaws.com/VehicleDocuments/1593165406102.pdf", // --?
      registrationDate: "2021-12-31", // --?
      inspectionReport:
        "https://shoppd.s3.ap-south-1.amazonaws.com/VehicleDocuments/1593165406102.pdf", // --?
      inspectionReportDate: "2021-12-31", // --?
      goodsInTransit:
        "https://shoppd.s3.ap-south-1.amazonaws.com/VehicleDocuments/1593165406102.pdf", // --?
      goodsInTransitDate: "2021-12-31", // --?

      referralCode: "",
    };

    postDriver(payload)
      .then((res) => {
        this.setState(
          {
            open: true,
            variant: "success",
            usermessage: res.data.message,
            apiLoading: false,
          },
          () => {
            window.location.assign("/");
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
      handleUploadPic,
      handleUploadMedia,
      CloseModal,
      handleOnchangeInput,
      handleOnSelectInput,
      handleOnchangeCheckbox,
      hanldeScrrenChange,
    } = this;
    const {
      currentImg,
      cropModal,
      isDocValid,
      vehicleImgs,
      vehicleImgsErr,
      isFormValid,
      VehicleTypeArr,
      yearArr,
      makeArr,
      modelArr,
      apiLoading,
    } = this.state;
    const {
      vehicleType,
      platNum,
      vehicleMake,
      vehicleYear,
      vehicleModel,
      color,
      termsConditions,
    } = this.state.inputpayload;

    const VehicleTypeOptions =
      VehicleTypeArr &&
      VehicleTypeArr.map((data) => ({
        value: data.id,
        label: data.Name,
      }));

    const YearsOptions =
      yearArr &&
      yearArr.map((data) => ({
        value: data,
        label: data,
      }));

    const MakeOptions =
      makeArr &&
      makeArr.map((data) => ({
        value: data.makeId,
        label: data.makeName,
      }));

    const modelOptions =
      modelArr &&
      modelArr.map((data) => ({
        value: data.modelId,
        label: data.modelName,
      }));

    const colorsOtions =
      colorArr &&
      colorArr.map((data) => ({
        value: data,
        label: data,
      }));
    return (
      <Wrapper>
        <div className="VehicleInfoPage my-3 py-4">
          <div className="row m-0">
            <div className="col-10 p-0 mx-auto">
              <div className="row m-0 mt-3 align-items-center">
                <h4 className="heading">Vehicle Information</h4>
              </div>
              <div className="row m-0">
                <div className="col-6 pl-0">
                  <p className="label">
                    Vehicle Image <span className="RedClr">*</span>
                  </p>
                  <div className="row m-0">
                    <div className="col-3 p-0">
                      {vehicleImgs && vehicleImgs.length > 0 ? (
                        vehicleImgs.map((data, index) => (
                          <div key={index}>
                            <div className="banner_file">
                              <img
                                src={data.image || data.image || data.thumbnail}
                                alt=""
                              />
                              <label for="profilefiles" className="topEditIcon">
                                <img src={EDIT_ICON} alt=""></img>
                                <input
                                  id="profilefiles"
                                  type="file"
                                  name="vehicleImgs"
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
                          <label for="vehiclefiles" className="upload_file">
                            <img src={ADD_IMG_ICON} alt=""></img>
                            <span className="text-center">Upload Image</span>
                            <input
                              id="vehiclefiles"
                              type="file"
                              name="vehicleImgs"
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
                        {isDocValid == null || isDocValid ? "" : vehicleImgsErr}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
              <div className="row m-0 mt-3 align-items-center">
                <div className="col-6 pl-0">
                  <p className="label">
                    Plate Number <span className="RedClr">*</span>
                  </p>
                  <InputBox
                    type="text"
                    className="formInputBox"
                    name="platNum"
                    value={platNum}
                    placeholder="Enter Plate Number"
                    onChange={handleOnchangeInput(`platNum`)}
                  />
                </div>
                <div className="col-6 pr-0">
                  <p className="label">
                    Vehicle Type <span className="RedClr">*</span>
                  </p>
                  <SelectInput
                    personalInfo="true"
                    placeholder="Select Vehicle Type"
                    options={VehicleTypeOptions}
                    value={vehicleType}
                    onChange={handleOnSelectInput(`vehicleType`)}
                  />
                </div>
              </div>

              <div className="row m-0 mt-3 align-items-center">
                <div className="col-6 pl-0">
                  <p className="label">
                    Year <span className="RedClr">*</span>
                  </p>
                  <SelectInput
                    personalInfo="true"
                    placeholder="Select Year"
                    options={YearsOptions}
                    value={vehicleYear}
                    onChange={handleOnSelectInput(`vehicleYear`)}
                  />
                </div>
                <div className="col-6 pr-0">
                  <p className="label">
                    Make <span className="RedClr">*</span>
                  </p>
                  <SelectInput
                    personalInfo="true"
                    placeholder="Select Make"
                    options={MakeOptions}
                    value={vehicleMake}
                    onChange={handleOnSelectInput(`vehicleMake`)}
                  />
                </div>
              </div>

              <div className="row m-0 mt-3 align-items-center">
                <div className="col-6 pl-0">
                  <p className="label">
                    Model <span className="RedClr">*</span>
                  </p>
                  <SelectInput
                    personalInfo="true"
                    placeholder="Select Model"
                    options={modelOptions}
                    value={vehicleModel}
                    onChange={handleOnSelectInput(`vehicleModel`)}
                  />
                </div>
                <div className="col-6 pr-0">
                  <p className="label">
                    Color <span className="RedClr">*</span>
                  </p>
                  <SelectInput
                    personalInfo="true"
                    placeholder="Select Color"
                    options={colorsOtions}
                    value={color}
                    onChange={handleOnSelectInput(`color`)}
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
                        I accept the{" "}
                        <a
                          href="/customer-service/static/pages/Terms-Conditions"
                          target="_blank"
                        >
                          Terms & conditions
                        </a>{" "}
                        and{" "}
                        <a
                          href="/customer-service/static/pages/Privacy-Policy"
                          target="_blank"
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
                      onClick={hanldeScrrenChange}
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
            handleUploadMedia={handleUploadMedia}
            onClose={CloseModal}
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
            .VehicleInfoPage {
              background: ${WHITE_COLOR};
            }

            .RedClr,
            .errMsg {
              color: red;
              font-size: 0.805vw;
              margin: 0;
              text-transfrom: capitalized;
            }

            .heading {
              color: #000000;
              font-family: ${FONT_FAMILY};
              font-size: 1.171vw;
              letter-spacing: 0.0263vw;
              margin-bottom: 0.585vw;
              text-transform: uppercase;
            }

            .banner_file {
              margin: 0.585vw 0px;
              margin-right: 1.098vw;
            }

            .banner_file img {
              width: 100px;
              height: 100px;
              object-fit: cover;
              box-shadow: 0px 3px 6px #00000012;
              border-radius: 6px;
              position: relative;
            }

            :global(.css-b1oeib-SingleValue) {
              font-weight: normal !important;
            }

            .upload_file {
              display: flex;
              justify-content: center;
              align-items: center;
              height: 100px;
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

export default connect(mapStateToProps)(VehicleInfo);
