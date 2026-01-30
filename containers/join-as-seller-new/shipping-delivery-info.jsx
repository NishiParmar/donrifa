// React Component
import React, { Component } from "react";
import { connect } from "react-redux";

// wrapper hoc
import Wrapper from "../../hoc/wrapper";

// jsx style component
import _JSXStyle from "styled-jsx/style";
import { isEmpty, isUndefined } from "lodash";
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
import SelectInput from "../../components/selectInput/selectInput";
import MaterialUISelect from "../../components/selectInput/materialUISelect";
import TextField from "@material-ui/core/TextField";
import { withStyles } from "@material-ui/core/styles";
import DateFnsUtils from "@date-io/date-fns";
import {
  MuiPickersUtilsProvider,
  KeyboardDatePicker
} from "@material-ui/pickers";
import { getDubaiCountries, getEmirateCity, getEmirateRegion } from "../../services/generic";
import LocationSearchInput from "../location/location-search-box";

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

const countryOptions = [
  { value: 1, label: "UAE" },
  { value: 2, label: "India" },
];
const Region = [
  { value: 1, label: "Abu Hall" },
  { value: 2, label: "Abu Road" },
];
const Emirate = [
  { value: 1, label: "Duabai" },
  { value: 2, label: "Maskat" },
];

class Shippingdelivery extends Component {
  state = {
    inputpayload: {},
    isFormValid: false,
    apiLoading: false,
  };

  componentDidMount() {
    this.handleGetCountries()
    const { storeDetails } = this.props;
    if (storeDetails && storeDetails.shippingInfo) {
      this.setState(
        {
          BusinessLocationAddress: { address: storeDetails.shippingInfo?.address },
          isBusinessAddressSelected: storeDetails.shippingInfo?.address ? true : false,
          addressArea: storeDetails.shippingInfo.BusinessLocationAddress?.addressArea,
          emirate: storeDetails.shippingInfo.city,
          country: storeDetails.shippingInfo.country,
          region: storeDetails.shippingInfo.region,
          lat: storeDetails.shippingInfo.BusinessLocationAddress?.lat,
          long: storeDetails.shippingInfo.BusinessLocationAddress?.long,
          pinCode: storeDetails.shippingInfo.postCode,
          landmark: storeDetails.shippingInfo.landmark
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
    const { inputpayload, isBusinessAddressSelected, country, emirate, region, landmark, pinCode } = this.state;
    let isFormValid = false;
    isFormValid =
      isBusinessAddressSelected &&
      !isEmpty(country) &&
      !isEmpty(emirate) &&
      !isEmpty(region)
      // landmark &&
      // pinCode
      // inputpayload.companyName &&
      // inputpayload.companyDesc &&
      // inputpayload.companyWebsite &&
      // inputpayload.FBLink &&
      // inputpayload.instLink &&
      // inputpayload.twitterLink &&
      // inputpayload.googleLink &&
      // inputpayload.termsConditions
        ? true
        : false;
    this.setState({
      isFormValid,
    });

    this.handleDispatchData();
  };

  handleUploadVATDocument = async () => {
    let ImgLink = await fileUploaderSingle(
      this.props.storeDetails.uae_vat_info.registrationVatFile
    );
    let tempObject = {
      ImgLink: ImgLink,
      // thumbnail: ImgLink,
      // altText: "",
      // mobile: ImgLink,
    };
    let tempuae_vat_info = { ...this.props.storeDetails.uae_vat_info };
    tempuae_vat_info.registrationVatlink = [tempObject];
    this.props.dispatch(setStoreDetails("uae_vat_info", { ...tempuae_vat_info }));

    this.RegistrationForm();
  };

  // Uploind Imges Via API Call
  RegistrationForm = async () => {
    let ImgLink = await fileUploaderSingle(
      this.props.storeDetails.uae_vat_info.registrationFormFile
    );

    let tempuae_vat_info = { ...this.props.storeDetails.uae_vat_info };
    tempuae_vat_info.registrationFormFileLink = [{ImgLink}];
    this.props.dispatch(
      setStoreDetails("uae_vat_info", { ...tempuae_vat_info })
    );

    // Post Store API Call
    this.handlePostStore();
  };

  handleDispatchData = () => {
    const { BusinessLocationAddress } = this.state;
    let bussinesspayload = {
      address: BusinessLocationAddress?.address,
      addressArea: BusinessLocationAddress?.addressArea,
      city: this.state.emirate,
      country: this.state.country,
      RegionId: parseFloat(this.state.region?.value),
      region: this.state.region,
      lat: BusinessLocationAddress?.lat,
      long: BusinessLocationAddress?.long,
      postCode: this.state.pinCode,
      landmark: this.state.landmark
    }
    this.props.dispatch(setStoreDetails("shippingInfo", { ...bussinesspayload }));
  }

  // Post Store API Call
  handlePostStore = async () => {
    this.setState({
      apiLoading: true,
    });

    let myIp = await getMyIP();
    const { storeDetails } = this.props;
    const { BusinessLocationAddress } = this.state;

    let bussinesspayload = {
      address: BusinessLocationAddress?.address,
      addressArea: BusinessLocationAddress?.addressArea,
      city: this.state.emirate.label,
      country: this.state.country.label,
      RegionId: parseFloat(this.state.region.value),
      region: this.state.region.label,
      lat: BusinessLocationAddress?.lat,
      long: BusinessLocationAddress?.long,
      postCode: this.state.pinCode,
      landmark: this.state.landmark
    }
    
    let finalpayload = {
      firstName: storeDetails.generalInfo.firstName,
      lastName: storeDetails.generalInfo.lastName,
      designation: storeDetails.generalInfo.designation.label,
      storeFrontTypeId: 2, //number 0- Operator, 1-singleLocation , 2-Store front for parent store(ParentStore),3-promoter(Re-seller or Affililiate) , 4-full-fillmentCenter(FC) ,5-distributionCenter(DC),6-Store front for parent store
      cityId: storeDetails.generalInfo.cityId,
      cityName:storeDetails.generalInfo.cityName,
      
      userType: storeDetails.generalInfo.userType.value,
      isSwitchingToSeller: true,
      storeTypeId: 8, // 1- food ,2- grocery, 3- fashion, 4- sendPackages ,5- laundry,6- pharmacy,7- e-commerceAffiliate,8- e-CommercePartner 9- orderAnything
      termsAndCond: 1,
      reSellerType: 1, // 1-seller 2-reSeller
      storeManagedBy: 1, // 1-app 2-self
      parentStore: 0, // 0-false 1-true
      multipleStoreFronts: 0, // 0-false 1-true
      signUpType: 1, // 1-normal login 2-facebook 3-google
      email: storeDetails.generalInfo.email,
      countryCode: storeDetails.generalInfo.countryCode,
      storeName: { en: storeDetails.generalInfo.displayName },
      companyName: storeDetails.generalInfo.companyName,
      mobile: storeDetails.generalInfo.mobile,
      categoryName: { en: storeDetails.generalInfo.storeCategory.label },
      categoryId: storeDetails.generalInfo.storeCategory.value,
      latitude: getCookie("lat"),
      longitude: getCookie("long"),
      deviceType: 3, // 1- IOS , 2- Android 3- web
      browserName: platform.name,
      browserVersion: platform.version,
      appVersion: platform.version,
      deviceOsVersion: platform.os.family + "-" + platform.os.version,
      deviceMake: platform.name,
      deviceModel: platform.version,
      deviceTime: formatDate(new Date(), "YYYY-MM-DD HH:MM:SS"),
      ipAddress: myIp,
      uae_vat_info: {
        registerType: storeDetails?.uae_vat_info?.registerType?.label,
        registration_form:  storeDetails?.uae_vat_info?.registrationFormlink || "",
        registrationNumber: storeDetails?.uae_vat_info?.registrationNumber,
        registrationCountry: storeDetails?.uae_vat_info?.registrationCountry,
        registrationAuthorityName: storeDetails?.uae_vat_info?.registrationAuthorityName?.label,
        registrationIssueDate: storeDetails?.uae_vat_info?.registrationIssueDate,
        registrationVatDocument:storeDetails?.uae_vat_info?.registrationVatlink || "",
        //
      },
      billingaddress: {
        address:  storeDetails.BillingAddress.address,
        addressArea:  storeDetails.BillingAddress.addressArea,
        city: storeDetails.BillingAddress.emirate.label,
        country: storeDetails.BillingAddress.country.label,
        RegionId : parseFloat(storeDetails.BillingAddress.region.value),
        region: storeDetails.BillingAddress.region.label,
        lat: storeDetails.BillingAddress.lat,
        long: storeDetails.BillingAddress.long,
        postCode: storeDetails.BillingAddress?.postCode,
        landmark : storeDetails.BillingAddress?.landmark
      },
      uae_commercial_license_info: {
        licenseNumber: storeDetails.commercialLicence.licenseNumber,
        licenseIssueDate: storeDetails.commercialLicence.licenseIssueDate,
        licenseExpiryDate: storeDetails.commercialLicence.licenseExpiryDate,
        licenseIssuedAuthorityName: storeDetails.commercialLicence.licenseIssuedAuthorityName.label,
        licenseActivities: storeDetails.commercialLicence.licenseActivities,
        licensePartnerEmiratesIdNumber: storeDetails.commercialLicence.licensePartnerEmiratesIdNumber,
        licenseDocument: [
          storeDetails.commercialLicence.licenseDocument1link?.[0],
          storeDetails.commercialLicence.licenseDocument2link?.[0],
        ],
      },
      uae_bank_info: {
        paymentCurrency: storeDetails.bankInfo.paymentCurrency.label,
        paymentMode: storeDetails.bankInfo.paymentMode,
        beneficiaryName: storeDetails.bankInfo.beneficiaryName,
        bankName: storeDetails.bankInfo.bankName,
        iban: storeDetails.bankInfo.iban,
        accountNumber: storeDetails.bankInfo.accountNumber,
        swissCode: storeDetails.bankInfo.swissCode,
        bankDocument: [
          storeDetails.bankInfo.ProofDocument1link?.[0],
          storeDetails.bankInfo.ProofDocument2link?.[0],
        ]
      },
      // sameAsBussinessAddress,
      pickupAddress: bussinesspayload,
      businessaddress: bussinesspayload,
      countryId: storeDetails.generalInfo?.country?.value,
      countryName: storeDetails.generalInfo?.country?.label,
      // firstName: storeDetails.generalInfo.firstName,
      // lastName: storeDetails.generalInfo.lastName,
      // designation: storeDetails.contactDetails.roleManager.label,
      // profilePic: storeDetails.contactDetails.profilePicImgsLink,
      // facebookId: storeDetails.companyInfo.FBLink,
      // googleId: storeDetails.companyInfo.googleLink,
      // termsAndCond: storeDetails.generalInfo.termsConditions ? 1 : 0,
      // websiteUrl: storeDetails.companyInfo.companyWebsite,
      // storeFrontTypeId: storeDetails.generalInfo.frontType.value,
      // categoryName: storeDetails.generalInfo.storeCategory.label,

      // logoImages: { ...storeDetails.generalInfo.logoImgsLink },
      // about: storeDetails.companyInfo.companyDesc,
      // billingaddress: { ...storeDetails.generalInfo.BillingAddress },
      // cityId: storeDetails.generalInfo.city.value,
      // cityName: storeDetails.generalInfo.city.label,
      // google: storeDetails.companyInfo.googleLink,
      // facebook: storeDetails.companyInfo.FBLink,
      // twitter: storeDetails.companyInfo.twitterLink,
      // instagram: storeDetails.companyInfo.instLink,
      // youtube: storeDetails.companyInfo.youtubeLink,
      // companyName: storeDetails.companyInfo.companyName,
      // contactPersonName: storeDetails.contactDetails.Name,
      // contactPersonMobile: storeDetails.contactDetails.mobile,
      // contactPersonCountryCode: storeDetails.contactDetails.countryCode,
      // contactPersonEmail: storeDetails.contactDetails.Email,
      // priceVideoCallSlot: 0,
      // priceVideoShoutout: 0,
      // officeNumber: {
      //   Phone: storeDetails.contactDetails.mobile,
      //   countryCode: storeDetails.contactDetails.countryCode,
      // },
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
            window.location.href = "/";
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
  handleGetCountries = () => {
    getDubaiCountries()
      .then((res) => {
        if (res.status == 200) {
          this.setState(
            {
              CountriesArr: res && res.data && res.data.data,
            },
            () => {
              this.handleGetemirateCity();
            }
          );
        }
      })
      .catch((err) => {

      });
  };
  handleGetemirateCity = () => {
    getEmirateCity()
      .then((res) => {
        if (res.status == 200) {
          this.setState(
            {
              emirateCities: res && res.data && res.data.data,
            },
            () => {
              //  this.handleSetCountry(this.state.CountriesArr);
            }
          );
        }
      })
      .catch((err) => {

      });
  }

  handleCountry = (value) => {
    this.setState({
      country: value,
    },
    () => {
      this.checkIfFormValid();
    });
    // let locationObject = { 
    //   country : value.label,
    //   emiratesCountryId : value.value
    // }
    // this.setState({
    //   BusinessLocationAddress: { ...locationObject }
    // })

  };

  handleemirate = (value) => {
    this.setState({
      emirate: value,
    }, () => {
      this.handleGetRegion();
      this.checkIfFormValid();
    });

    // let locationObject = { 
    //   country : value.label,
    //   emiratesCityId : value.value
    // }
    // this.setState({
    //   BusinessLocationAddress: { ...locationObject }
    // })
  };
  handleGetRegion = () => {
    let payload = {
      emirateId: this.state.emirate.value,

    }
    getEmirateRegion(payload).then((data) => {
      this.setState({ emirateRegion: data?.data?.data })
    })
  }
  handleregion = (value) => {
    this.setState({
      region: value,
    },
    () => {
      this.checkIfFormValid();
    });

    // let locationObject = { 
    //   country : value.label,
    //   RegionId : value.value
    // }
    // this.setState({
    //   BusinessLocationAddress: { ...locationObject }
    // })
  };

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
  handleSetLandMark = (e) => {
    this.setState({ 
      landmark: e.target.value
   },
   () => {
     this.checkIfFormValid();
   })
  }
  handleSetPinCode = (e) => {
    this.setState({ 
      pinCode: e.target.value
    },
    () => {
      this.checkIfFormValid();
    })
  }
  render() {
    const {
      handleOnchangeInput,
      handleOnchangeCheckbox,
      handleSubmitData,
      handlePostStore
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
    const countriesOptions =
      this.state.CountriesArr &&
      this.state.CountriesArr.map((data) => ({
        value: data.CountryId,
        label: data.CountryName,
      }));

    const EmirateOptions = this.state.emirateCities &&
      this.state.emirateCities.map((data) => ({
        value: data.EmirateID,
        label: data.EmirateName,
      }));

    const RegionOptions = this.state.emirateRegion &&
      this.state.emirateRegion.map((data) => ({
        value: data.RegionID,
        label: data.RegionName,
      }));
    return (
      <Wrapper>
        <div className="Delivery_Information  my-3 py-4">
          <div className="row m-0">
            <div className="col-10 p-0 mx-auto">
              <div className="sectionTitle">Shipping / Delivery Information</div>
              <div className="row m-0 mt-3 align-items-center">
                <div className="col-6 pl-0">
                  <div className="sellerLocationFind">
                    <LocationSearchInput
                      id="user-address-box"
                      sellerProfile={true}
                      updateLocation={this.updateBusinessAddress}
                      handleChange={this.updateBusinessAddress}
                      showOnlyAddress={true}
                      // placeHolder="Search address"
                      showAddressFromProps={true}
                      address={
                        this.state.BusinessLocationAddress && this.state.BusinessLocationAddress.address
                      }
                    ></LocationSearchInput>
                  </div>
                </div>


                {/* <div className="col-6 pl-0">
                  <TextFields
                    type="text"
                    name="address"
                    placeholder="Address*"
                    onChange={this.handleChange("address")}
                    label={`Address*`}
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
                </div> */}
                <div className="col-6 pl-0">
                  <SelectInput
                    sellerInfo="true"
                    placeholder="Country"
                    options={countriesOptions}
                    value={this.state.country}
                    onChange={this.handleCountry}
                  />
                </div>
              </div>
              <div className="row m-0 mt-3 align-items-center">
                <div className="col-6 pl-0 ">
                  <SelectInput
                    sellerInfo="true"
                    placeholder="Emirate"
                    options={EmirateOptions}
                    value={this.state.emirate}
                    onChange={this.handleemirate}
                  />

                </div>
                <div className="col-6 pl-0 ">
                  <SelectInput
                    sellerInfo="true"
                    placeholder="Region"
                    options={RegionOptions}
                    value={this.state.region}
                    onChange={this.handleregion}
                  />

                </div>
              </div>
              <div className="row m-0 mt-3 align-items-center">
                <div className="col-6 pl-0">
                  <TextFields
                    type="text"
                    placeholder="Landmark"
                    value={this.state.landmark}
                    label={`Landmark`}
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
                    onChange={this.handleSetLandMark}
                  />
                </div>
                <div className="col-6 pl-0">
                  <TextFields
                    type="text"
                    name="locality"
                    placeholder="Post Code / Zip Code"
                    value={this.state.pinCode}
                    label={`Post Code / Zip Code`}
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
                    onChange={this.handleSetPinCode}
                  />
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
                      buttonText={"Finish"}
                      disabled={!isFormValid}
                      onClick={handlePostStore}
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
            .Delivery_Information {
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
  
              .RedClr {
                color: red;
              }
            .sectionTitle{
              font-size: 15px;
              //font-weight: 700;
          }

            .termCondtionDocText{
              font-size: 14px;
            }
  
              .RedClr {
                color: red;
              }
            .sectionTitle{
              font-size: 15px;
              //font-weight: 700;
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
            .sellerLocationFind :global(.sellerlocationSearchBox input) {
              border-radius: 7px;
              padding-right: 31px;
              height: 3vw;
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
    storeDetails: state.storeDetails,
  };
};

export default connect(mapStateToProps)(Shippingdelivery);
