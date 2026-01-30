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

class GeneralInfo extends Component {
  state = {
    logoImgs: [],
    cropModal: false,
    currentImg: "",
    logoImgsFile: [],
    logoImgsNew: false,
    BillingAddress: {},
    isFormValid: false,
  };

  componentDidMount() {
    const { storeDetails } = this.props;
    if (storeDetails && storeDetails.generalInfo) {
      this.setState(
        {
          logoImgs: storeDetails.generalInfo.logoImgs,
          logoImgsFile: storeDetails.generalInfo.logoImgsFile,
          isDocValid: storeDetails.generalInfo.logoImgsFile ? true : false,
          logoImgsValid: storeDetails.generalInfo.logoImgsFile ? true : false,
          storeName: storeDetails.generalInfo.storeName,
          BusinessLocationAddress:
            storeDetails.generalInfo.BusinessLocationAddress,
          isBusinessAddressSelected: storeDetails.generalInfo
            .BusinessLocationAddress
            ? true
            : false,
          BillingAddress: storeDetails.generalInfo.BillingAddress,
          isBillingAddressSelected: storeDetails.generalInfo.BillingAddress
            ? true
            : false,
          sameAsBussinessAddress:
            storeDetails.generalInfo.sameAsBussinessAddress,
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

  // Function for User inputpayload
  handleOnchangeInput = (name) => (event) => {
    let inputControl = event.target;
    this.setState(
      {
        [name]: inputControl.value,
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
      isDocValid &&
        logoImgsValid &&
        storeName &&
        isBusinessAddressSelected &&
        !isEmpty(BusinessLocationAddress) &&
        !isEmpty(BillingAddress) &&
        (sameAsBussinessAddress ? true : isBillingAddressSelected)
        ? true
        : false;

    this.setState({
      isFormValid,
    });
  };

  // Screen Change
  hanldeScrrenChange = () => {
    const {
      logoImgs,
      logoImgsFile,
      storeName,
      BusinessLocationAddress,
      BillingAddress,
      sameAsBussinessAddress,
    } = this.state;
    let generalInfo = {
      logoImgs: [...logoImgs],
      logoImgsFile: [...logoImgsFile],
      storeName: storeName,
      BusinessLocationAddress: BusinessLocationAddress,
      BillingAddress: BillingAddress,
      sameAsBussinessAddress: sameAsBussinessAddress,
    };
    this.props.dispatch(setStoreDetails("generalInfo", { ...generalInfo }));
    this.props.handleNext();
  };

  render() {
    const {
      logoImgs,
      currentImg,
      cropModal,
      isDocValid,
      logoImgsErr,
      storeName,
      BusinessLocationAddress,
      BillingAddress,
      sameAsBussinessAddress,
      isFormValid,
    } = this.state;
    const {
      handleUploadPic,
      handleUploadMedia,
      CloseModal,
      handleOnchangeInput,
      updateBusinessAddress,
      updateBillingAddress,
      handleOnchangeCheckbox,
      hanldeScrrenChange,
    } = this;
    return (
      <Wrapper>
        <div className="GeneralInfoPage my-3 py-4">
          <div className="row m-0">
            <div className="col-10 p-0 mx-auto">
              <div className="row m-0 mt-3">
                <div className="col-6 pl-0">
                  <p className="label">
                    Upload Logo <span className="RedClr">*</span>
                  </p>
                  <div className="row m-0">
                    <div className="col-3 p-0">
                      {logoImgs && logoImgs.length > 0 ? (
                        logoImgs.map((data, index) => (
                          <div key={index}>
                            <div className="banner_file">
                              <img
                                src={data.image || data.image || data.thumbnail}
                                alt=""
                              />
                              <label for="logofiles" className="bottomEditIcon">
                                <img src={EDIT_ICON} alt=""></img>
                                <input
                                  id="logofiles"
                                  type="file"
                                  name="logoImgs"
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
                          <label for="logofiles" className="upload_file">
                            <img src={ADD_IMG_ICON} alt=""></img>
                            <span>Upload Image</span>
                            <input
                              id="logofiles"
                              type="file"
                              name="logoImgs"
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
                <div className="col-6 pr-0">
                  <p className="label">
                  Brand Name <span className="RedClr">*</span>
                  </p>
                  <InputBox
                    type="text"
                    className="formInputBox "
                    name="storeName"
                    value={storeName}
                    placeholder="Enter Brand Name"
                    onChange={handleOnchangeInput(`storeName`)}
                  />
                </div>
              </div>

              <div className="row m-0 mt-3 align-items-center">
                <div className="col-6 pl-0">
                  <p className="label">
                    Business Address <span className="RedClr">*</span>
                  </p>
                  <LocationSearchInput
                    id="user-address-box"
                    sellerProfile={true}
                    updateLocation={updateBusinessAddress}
                    handleChange={updateBusinessAddress}
                    showOnlyAddress={true}
                    showAddressFromProps={true}
                    address={
                      BusinessLocationAddress && BusinessLocationAddress.address
                    }
                  ></LocationSearchInput>
                </div>
                <div className="col-6 pr-0 position-relative">
                  <div className="checkBox">
                    <NormalCheckbox
                      key={sameAsBussinessAddress}
                      checked={sameAsBussinessAddress}
                      onChange={handleOnchangeCheckbox(
                        "sameAsBussinessAddress"
                      )}
                      disabled={isEmpty(BusinessLocationAddress) ? true : false}
                      label={<span>Same As Business Address</span>}
                    />
                  </div>
                  <p className="label">Billing Address</p>
                  {sameAsBussinessAddress ? (
                    <InputBox
                      type="text"
                      className="formInputBox noFocus"
                      value={
                        sameAsBussinessAddress
                          ? !isEmpty(
                            BusinessLocationAddress &&
                            BusinessLocationAddress.address
                          )
                            ? BusinessLocationAddress &&
                            BusinessLocationAddress.address
                            : ""
                          : !isEmpty(BillingAddress && BillingAddress.address)
                            ? BillingAddress && BillingAddress.address
                            : ""
                      }
                      readOnly
                      disabled={sameAsBussinessAddress}
                    />
                  ) : (
                    <LocationSearchInput
                      id="user-address-box"
                      sellerProfile={true}
                      updateLocation={updateBillingAddress}
                      handleChange={updateBillingAddress}
                      showOnlyAddress={true}
                      showAddressFromProps={true}
                      disabled={sameAsBussinessAddress}
                      address={BillingAddress && BillingAddress.address}
                    ></LocationSearchInput>
                  )}
                </div>
              </div>

              <div className="row m-0 mt-1 align-items-center">
                <div className="col-6 pl-0">
                  <div className="row m-0 align-items-center">
                    <div className="col-6 pl-0 pr-2">
                      <InputBox
                        type="text"
                        className="formInputBox noFocus"
                        name="locality"
                        onChange={this.handleLocality}
                        value={
                          isEmpty(
                            BusinessLocationAddress &&
                            BusinessLocationAddress.address
                          )
                            ? ""
                            : this.state.locality || BusinessLocationAddress &&
                            BusinessLocationAddress.locality
                        }
                        placeholder="Locality"
                      // readOnly
                      />
                    </div>
                    <div className="col-6 pr-0 pl-2">
                      <InputBox
                        type="text"
                        className="formInputBox noFocus"
                        name="city"
                        value={
                          isEmpty(
                            BusinessLocationAddress &&
                            BusinessLocationAddress.address
                          )
                            ? ""
                            : BusinessLocationAddress &&
                            BusinessLocationAddress.city
                        }
                        placeholder="City"
                        readOnly
                      />
                    </div>
                  </div>
                </div>
                <div className="col-6 pr-0">
                  <div className="row m-0 align-items-center">
                    <div className="col-6 pl-0 pr-2">
                      <InputBox
                        type="text"
                        className="formInputBox noFocus"
                        name="locality"
                        value={
                          sameAsBussinessAddress
                            ? !isEmpty(
                              BusinessLocationAddress &&
                              BusinessLocationAddress.address
                            )
                              ? this.state.locality || BusinessLocationAddress &&
                              BusinessLocationAddress.locality
                              : ""
                            : !isEmpty(BillingAddress && BillingAddress.address)
                              ? BillingAddress && BillingAddress.locality
                              : ""
                        }
                        placeholder="Locality"
                        readOnly
                        disabled={sameAsBussinessAddress}
                      />
                    </div>
                    <div className="col-6 pr-0 pl-2">
                      <InputBox
                        type="text"
                        className="formInputBox noFocus"
                        name="city"
                        value={
                          sameAsBussinessAddress
                            ? !isEmpty(
                              BusinessLocationAddress &&
                              BusinessLocationAddress.address
                            )
                              ? BusinessLocationAddress &&
                              BusinessLocationAddress.city
                              : ""
                            : !isEmpty(BillingAddress && BillingAddress.address)
                              ? BillingAddress && BillingAddress.city
                              : ""
                        }
                        placeholder="City"
                        readOnly
                        disabled={sameAsBussinessAddress}
                      />
                    </div>
                  </div>
                </div>
              </div>

              <div className="row m-0 mt-1 align-items-center">
                <div className="col-6 pl-0">
                  <div className="row m-0 align-items-center">
                    <div className="col-6 pl-0 pr-2">
                      <InputBox
                        type="text"
                        className="formInputBox noFocus"
                        name="country"
                        value={
                          isEmpty(
                            BusinessLocationAddress &&
                            BusinessLocationAddress.address
                          )
                            ? ""
                            : BusinessLocationAddress &&
                            BusinessLocationAddress.country
                        }
                        placeholder="Country"
                        readOnly
                      />
                    </div>
                    <div className="col-6 pr-0 pl-2">
                      <InputBox
                        type="text"
                        className="formInputBox noFocus"
                        name="postCode"
                        onChange={this.handlePostCode}
                        value={
                          isEmpty(
                            BusinessLocationAddress &&
                            BusinessLocationAddress.address
                          )
                            ? ""
                            : this.state.postCode || BusinessLocationAddress &&
                            BusinessLocationAddress.postCode
                        }
                        placeholder="PostCode"
                      // readOnly
                      />
                    </div>
                  </div>
                </div>
                <div className="col-6 pr-0">
                  <div className="row m-0 align-items-center">
                    <div className="col-6 pl-0 pr-2">
                      <InputBox
                        type="text"
                        className="formInputBox noFocus"
                        name="country"
                        value={
                          sameAsBussinessAddress
                            ? !isEmpty(
                              BusinessLocationAddress &&
                              BusinessLocationAddress.address
                            )
                              ? BusinessLocationAddress &&
                              BusinessLocationAddress.country
                              : ""
                            : !isEmpty(BillingAddress && BillingAddress.address)
                              ? BillingAddress && BillingAddress.country
                              : ""
                        }
                        placeholder="Country"
                        readOnly
                        disabled={sameAsBussinessAddress}
                      />
                    </div>
                    <div className="col-6 pr-0 pl-2">
                      <InputBox
                        type="text"
                        className="formInputBox noFocus"
                        name="postCode"
                        value={
                          sameAsBussinessAddress
                            ? !isEmpty(
                              BusinessLocationAddress &&
                              BusinessLocationAddress.address
                            )
                              ? this.state.postCode || BusinessLocationAddress &&
                              BusinessLocationAddress.postCode
                              : ""
                            : !isEmpty(BillingAddress && BillingAddress.address)
                              ? this.state.postCode || BillingAddress && BillingAddress.postCode
                              : ""
                        }
                        placeholder="PostCode"
                        readOnly
                        disabled={sameAsBussinessAddress}
                      />
                    </div>
                  </div>
                </div>
              </div>

              {/* btn Module */}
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
            .GeneralInfoPage {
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

export default connect(mapStateToProps)(GeneralInfo);
