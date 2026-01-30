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
  PDF_FILE,
  DOC_FILE,
} from "../../lib/config";
import { withStyles } from "@material-ui/core/styles";
import TextField from "@material-ui/core/TextField";
import GetAppIcon from '@material-ui/icons/GetApp';
import DateFnsUtils from "@date-io/date-fns";
import {
  MuiPickersUtilsProvider,
  KeyboardDatePicker
} from "@material-ui/pickers";
import InfoOutlinedIcon from '@material-ui/icons/InfoOutlined';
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
import { getDubaiCountries, getEmirateCity, getEmirateRegion } from "../../services/generic";
import fileUploaderSingle from "../../lib/file-manager/signle-file-manager";
import CustomSnackbars from "../../components/snackbar/snackbar";
import { SHOW_SNACKBAR } from "../../redux/actions/actionTypes";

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

const VATOptions = [
  { value: 1, label: "Registered" },
  { value: 2, label: "Unregistered" },
];

const countryOptions = [
  { value: 1, label: "UAE" },
  { value: 2, label: "India" },
];

const emirateOptions = [
  { value: 1, label: "Dubai" },
  { value: 2, label: "Abu Dhabi" },
];

const regionOptions = [
  { value: 1, label: "Abu Hall" },
  { value: 2, label: "Jumeirah" },
];

const AuthorityNameOptions = [
  { value: 1, label: "Federal Tax authority" },
  { value: 2, label: "commercial tax department" },
];

class vatInfo extends Component {
  state = {
    registrationVat: [],
    registrationVatFile: [],
    registrationForm: [],
    registrationFormFile: [],
    cropModal: false,
    currentImg: "",
    logoImgsNew: false,
    BillingAddress: {},
    isFormValid: false,
    registerType: { value: 1, label: "Registered" },
    country: '',
    emirate: '',
    region: '',
    apiLoading: false,
    AuthorityName: '',
    registrationCountry: 'UAE',
    registrationIssueDate: new Date(),
  };

  componentDidMount() {
    const { storeDetails } = this.props;
    if (storeDetails && storeDetails.uae_vat_info) {
      this.setState(
        {
          registrationVat: storeDetails.uae_vat_info.registrationVat,
          registrationForm: storeDetails.uae_vat_info.registrationForm,
          registrationVatFile: storeDetails.uae_vat_info.registrationVatFile,
          registrationFormFile: storeDetails.uae_vat_info.registrationFormFile,
          isDocValid: storeDetails.uae_vat_info.registrationVatFile ? true : false,
          logoImgsValid: storeDetails.uae_vat_info.registrationVatFile ? true : false,
          isDocValid: storeDetails.uae_vat_info.registrationFormFile ? true : false,
          logoImgsValid: storeDetails.uae_vat_info.registrationFormFile ? true : false,
          storeName: storeDetails.uae_vat_info.storeName,
          registrationNumber: storeDetails.uae_vat_info.registrationNumber,
          registrationCountry: storeDetails.uae_vat_info.registrationCountry,
          registrationIssueDate: storeDetails.uae_vat_info.registrationIssueDate,
          registerType: storeDetails.uae_vat_info.registerType,
          registrationAuthorityName: storeDetails.uae_vat_info.registrationAuthorityName,
          BusinessLocationAddress:storeDetails.BillingAddress,
          isBusinessAddressSelected: storeDetails.BillingAddress
            .address
            ? true
            : false,
          emirate: storeDetails.BillingAddress.emirate,
          country: storeDetails.BillingAddress.country,
          region: storeDetails.BillingAddress.region,
          postCode: storeDetails.BillingAddress.postCode,
          locality : storeDetails.BillingAddress.landmark,
          // BillingAddress: storeDetails.BillingAddress.BillingAddress,
          isBillingAddressSelected: storeDetails.BillingAddress.BillingAddress
            ? true
            : false,
          sameAsBussinessAddress:
            storeDetails.uae_vat_info.sameAsBussinessAddress,
        },
        () => {
          this.checkIfFormValid();
        }
      );
    }
    this.handleGetCountries()
  }

  // used to upload image from local storage
  handleUploadPic = (name) => (event) => {
    let fileData = event.target.files;
    let imageName = name;
    let filetypeArr = fileData[0]?.type?.split("/");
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
    } else if(
        fileData && fileData[0] && fileData[0].type == "application/pdf" ||
        fileData && fileData[0] && fileData[0].type == "application/vnd.openxmlformats-officedocument.wordprocessingml.document"
      ) {
        if (this.isFileSizeValid(fileData[0].size)) {
          this.setState(
            {
              [`${imageName}fileErr`]: null,
              isDocValid: true,
            },
            () => {
              this.checkIfFormValid();
              let reader = new FileReader();
              reader.onload = (e) => {
                this.setState({
                  currentPdf: fileData[0],
                  imageName,
                }, () => {
                  this.handleUploadDocuments(fileData[0]);
                });
              };
              reader.readAsDataURL(fileData[0]);
            }
          );
        } else {
          
         
            this.props.dispatch({
              type:SHOW_SNACKBAR,
              data:{
                message: "File size should be less than 20MB!",
                variant: "error",
                timeout: 3000,
                horizontal: "left",
                vertical: "bottom",
                open:true,
              }
              
            });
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
      this.props.dispatch({
        type:SHOW_SNACKBAR,
        data:{
          message: "File format is invalid!",
          variant: "error",
          timeout: 3000,
          horizontal: "left",
          vertical: "bottom",
          open:true,
        }
      });
      this.setState(
        {
          [`${imageName}fileErr`]:
          filetypeArr && filetypeArr[0] == "image"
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

  handleUploadDocuments = async (Files) => {
    // let imagFileArr = [...this.state[`${this.state.imageName}File`]];
    let imageName = [...this.state[this.state.imageName]];
    const fileType = Files.type == 'application/pdf'
    let imgObject = {
      image: fileType ? PDF_FILE : DOC_FILE,
      mobile: fileType ? PDF_FILE : DOC_FILE,
      thumbnail: fileType ? PDF_FILE : DOC_FILE,
    };
    imageName[0] = imgObject;
    this.setState(
      {
        [`${this.state.imageName}Valid`]: true,
        [this.state.imageName]: [...imageName],
        [`${this.state.imageName}File`]: [Files],
        [`${this.state.imageName}New`]: true,
        FormEdit: true,
        currentPdf: "",
      },
      () => {
        this.checkIfFormValid();
      }
    );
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

  // used to check file-size validation
  isFileSizeValid = (size) => {
    return size <= FILE_UPLOAD_SIZE;
  };
  handleLandmark = (e) => {
    this.setState({ 
      locality: e.target.value
    },
    () => {
      this.checkIfFormValid();
    })
  }
  handlePostCode = (e) => {
    this.setState({ 
      postCode: e.target.value
    },
    () => {
      this.checkIfFormValid();
    })
  }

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
    if (name === "registerType") {
      this.handleVat(e);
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
      BillingAddress,
      locality,
      region,
      emirate,
      country,
      postCode,
      BusinessLocationAddress,

      // registrationVat &&
      registrationNumber,
      registrationCountry,
      registrationIssueDate,
      registrationForm,
      registrationVat,
      registerType,
      registrationAuthorityName
    } = this.state;
    let isFormValid = false;
    if(this.state.registerType.label === 'Unregistered'){
      isFormValid =
          registrationForm && registrationForm.length > 0 &&
          registrationVat && registrationVat.length > 0 &&
          !isEmpty(registerType) &&
          isBusinessAddressSelected &&
          // !isEmpty(locality) &&
          !isEmpty(region) &&
          !isEmpty(emirate) &&
          !isEmpty(country) 
          // (postCode || BusinessLocationAddress?.postCode)
          // isDocValid &&
          // storeName &&
          // !isEmpty(BillingAddress) &&
          // (sameAsBussinessAddress ? true : isBillingAddressSelected)
          ? true
          : false;
    } else {
      isFormValid =
          registrationNumber &&
          registrationCountry &&
          registrationIssueDate &&
          !isEmpty(registrationAuthorityName) &&
          registrationVat && registrationVat.length > 0 &&
          !isEmpty(registerType) &&
          isBusinessAddressSelected &&
          // !isEmpty(locality) &&
          !isEmpty(region) &&
          !isEmpty(emirate) &&
          !isEmpty(country) 
          // (postCode || BusinessLocationAddress?.postCode)
          // isBusinessAddressSelected &&
          // isDocValid &&
          // storeName &&
          // !isEmpty(BillingAddress) &&
          // (sameAsBussinessAddress ? true : isBillingAddressSelected)
          ? true
          : false;
    }

    this.setState({
      isFormValid,
    });
  };

  handleUploadVATDocument = async () => {
    const { registrationVatFile, registrationFormFile } = this.state;
    this.setState({
      apiLoading: true,
    });
    
    let ImgLink = await fileUploaderSingle(
      [...registrationVatFile]
    );
    this.setState({
      registrationVatlink: [ImgLink],
    }, () => {
      if(registrationFormFile && registrationFormFile?.length > 0){
        this.RegistrationForm();
      } else {
        this.hanldeScrrenChange(this.state.registrationVatlink, 'registrationVatlink');
      }
    });
  };
  
  // Uploind Imges Via API Call
  RegistrationForm = async () => {
    const { registrationFormFile } = this.state;
    this.setState({
      apiLoading: true,
    });
    
    let ImgLink = await fileUploaderSingle(
      [...registrationFormFile]
    );
    this.setState({
      registrationFormlink: [ImgLink],
    }, () => {
      this.hanldeScrrenChange(this.state.registrationFormlink, 'registrationFormlink');
    });
  };

  // Screen Change
  hanldeScrrenChange = (documentlinks, type) => {
    const {
      registrationVat,
      registrationVatFile,
      registrationForm,
      registrationFormFile,
      registrationFormlink,
      storeName,
      BusinessLocationAddress,
      sameAsBussinessAddress,
      registrationVatlink
    } = this.state;

    let BillingAddressNew = {
      address: BusinessLocationAddress.address,
      addressArea: BusinessLocationAddress.addressArea,
      emirate: this.state.emirate,
      country: this.state.country,
      region: this.state.region,
      lat: BusinessLocationAddress.lat,
      long: BusinessLocationAddress.long,
      postCode: this.state.postCode,
      landmark : this.state.locality
    }
    let BillingAddress = BillingAddressNew;
    let uae_vat_info = {
      registrationVat: [...registrationVat],
      registrationVatFile: [...registrationVatFile],
      registrationVatlink: type == 'registrationVatlink' ? documentlinks : registrationVatlink,
      registrationForm: [...registrationForm],
      registrationFormFile: [...registrationFormFile],
      registrationFormlink: type == 'registrationFormlink' && documentlinks,
      storeName: storeName,
      // BusinessLocationAddress: BusinessLocationAddress,
      sameAsBussinessAddress: sameAsBussinessAddress,
      registrationNumber: this.state.registrationNumber,
      registrationCountry: this.state.registrationCountry,
      registrationIssueDate: this.state.registrationIssueDate,
      registerType: this.state.registerType,
      registrationAuthorityName: this.state.registrationAuthorityName,
    };
    this.props.dispatch(setStoreDetails("uae_vat_info", { ...uae_vat_info }));
    this.props.dispatch(setStoreDetails("BillingAddress", { ...BillingAddress }));
    
    // next page Call
    this.props.handleNext();
    this.setState({
      apiLoading: false,
    });
  };

  handleVat = (value) => {
    this.setState({
      registerType: value,
    });
  };

  handleAuthorityName = (value) => {
    this.setState({
      AuthorityName: value,
    });
  };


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

  render() {
    const {
      registrationVat,
      currentImg,
      cropModal,
      registrationForm,
      isDocValid,
      logoImgsErr,
      storeName,
      BusinessLocationAddress,
      BillingAddress,
      sameAsBussinessAddress,
      isFormValid,
      apiLoading,
      isBusinessAddressSelected,
      emirate,
      region,
      locality,
      postCode,
      country,

      registerType,
      registrationNumber,
      registrationCountry,
      registrationAuthorityName,
      registrationIssueDate
    } = this.state;
    const {
      handleUploadPic,
      handleUploadMedia,
      handleOnSelectInput,
      CloseModal,
      handleOnchangeInput,
      handleOnchangeDatePicker,
      updateBusinessAddress,
      updateBillingAddress,
      handleOnchangeCheckbox,
      hanldeScrrenChange,
      handleUploadVATDocument
    } = this;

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
        <div className="GeneralInfoPage my-3 py-4">
          <div className="row m-0">
            <div className="col-10 p-0 mx-auto">
              <div className="sectionTitle">VAT information</div>

              <div className="row m-0 mt-3 align-items-center">
                <div className="col-6 pl-0">
                  <SelectInput
                    sellerInfo="true"
                    placeholder="VAT Registration Status"
                    options={VATOptions}
                    value={registerType}
                    onChange={handleOnSelectInput('registerType')}
                  />
                </div>
                {this.state.registerType.label === 'Unregistered' ? (
                  <div className="col-6 position-relative">
                    <div className="downloadOption cursor-pointer ml-auto">
                      <GetAppIcon style={{ fontSize: '18px' }} />
                      <label className="m-0 cursor-pointer px-2">Download register form</label>
                      <InfoOutlinedIcon style={{ fontSize: '14px', color: "#bfc1d4" }} />
                    </div>
                  </div>
                ) : ""}
              </div>
              {this.state.registerType.label === 'Registered' ? (
                <Wrapper>
                  <div className="row m-0 mt-3 align-items-center">
                    <div className="col-6 pl-0">
                      <TextFields
                        type="text"
                        name="registrationNumber"
                        value={registrationNumber}
                        onChange={handleOnchangeInput(`registrationNumber`)}

                        placeholder="Tax Registration Number"

                        label={`Tax Registration Number`}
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
                        type="text"
                        name="registrationCountry"
                        value={registrationCountry}
                        onChange={handleOnchangeInput(`registrationCountry`)}
                        placeholder="Tax Registration Country"
                        disabled={true}
                        label={`Tax Registration Country`}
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
                      <SelectInput
                        sellerInfo="true"
                        placeholder="Tax Registration Issuing Authority Name"
                        options={AuthorityNameOptions}
                        value={registrationAuthorityName}
                        onChange={handleOnSelectInput('registrationAuthorityName')}
                      />
                    </div>
                    <div className="col-6 pl-0">
                      <MuiPickersUtilsProvider utils={DateFnsUtils}>
                        <KeyboardDatePickers
                          // disableToolbar
                          inputVariant="outlined"
                          format="dd/MM/yyyy"
                          margin="normal"
                          id="date-picker-inline"
                          label="Tax Registration Issue Date"
                          name="registrationIssueDate"
                          value={registrationIssueDate}
                          onChange={this.handleOnchangeDatePicker('registrationIssueDate')}
                          KeyboardButtonProps={{
                            "aria-label": "change date"
                          }}
                        />
                      </MuiPickersUtilsProvider>
                    </div>
                  </div>
                </Wrapper>
              ) : (
                ""
              )}


              <div className="row m-0 mt-3">
                <div className="col-6 pl-0">
                  <p className="label">
                    VAT Proof Document <span className="RedClr">*</span>
                  </p>
                  <div className="row m-0">
                    <div className="col-3 p-0">
                    {registrationVat && registrationVat.length > 0 ? (
                        registrationVat.map((data, index) => (
                          <div key={index}>
                            <div className="banner_file">
                              <img
                                src={data.image || data.image || data.thumbnail}
                                alt=""
                              />
                              <label for="logofiles11" className="bottomEditIcon">
                                <img src={EDIT_ICON} alt=""></img>
                                <input
                                  id="logofiles11"
                                  type="file"
                                  name="registrationVat"
                                  onChange={handleUploadPic('registrationVat')}
                                  style={{ display: "none" }}
                                  accept="image/.jpeg, .png, .jpg, .pdf, .docx"
                                />
                              </label>
                            </div>
                          </div>
                        ))
                      ) : (
                        <div className="new_logo">
                          <label for="logofiles11" className="upload_file">
                            <img src={ADD_IMG_ICON} alt=""></img>
                            <span>Upload Image</span>
                            <input
                              id="logofiles11"
                              type="file"
                              name="registrationVat"
                              onChange={handleUploadPic('registrationVat')}
                              style={{ display: "none" }}
                              accept="image/.jpeg, .png, .jpg, .pdf, .docx"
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
                {this.state.registerType.label === 'Unregistered' ? (
                  <Wrapper>
                    <div className="col-6 pl-0">
                      <p className="label">
                        Upload Registration Form <span className="RedClr">*</span>
                      </p>
                      <div className="row m-0">
                        <div className="col-3 p-0">
                          {registrationForm && registrationForm.length > 0 ? (
                            registrationForm.map((data, index) => (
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
                                      name="registrationForm"
                                      onChange={handleUploadPic('registrationForm')}
                                      style={{ display: "none" }}
                                      accept="image/.jpeg, .png, .jpg, .pdf, .docx"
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
                                  name="registrationForm"
                                  onChange={handleUploadPic('registrationForm')}
                                  style={{ display: "none" }}
                                  accept="image/.jpeg, .png, .jpg, .pdf, .docx"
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
                  </Wrapper>
                ) : ""}
              </div>

              <div className=" mt-3 align-items-center">
                <p className="label">
                  Business Address Linked With VAT<span className="RedClr">*</span>
                </p>
                <div className="row mx-0 mb-3">
                  <div className="col-6 pl-0 sellerLocationFind">
                    <LocationSearchInput
                      id="user-address-box"
                      sellerProfile={true}
                      updateLocation={updateBusinessAddress}
                      handleChange={updateBusinessAddress}
                      showOnlyAddress={true}
                      // placeHolder="Search address"
                      showAddressFromProps={true}
                      address={
                        BusinessLocationAddress && BusinessLocationAddress.address
                      }
                    ></LocationSearchInput>
                  </div>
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
              </div>

              <div className="row m-0 mt-1 align-items-center">
                <div className="col-12 pl-0">
                  <div className="row mx-0 mb-3 align-items-center">
                    <div className="col-6 pl-0 pr-2">
                      <SelectInput
                        sellerInfo="true"
                        placeholder="Emirate"
                        options={EmirateOptions}
                        value={this.state.emirate}
                        onChange={this.handleemirate}
                      />
                      {/* <InputBox
                        type="text"
                        className="formInputBox noFocus"
                        name="locality"
                        onChange={this.handleLandmark}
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
                      /> */}
                    </div>
                    <div className="col-6 pr-0 pl-2">
                      <SelectInput
                        sellerInfo="true"
                        placeholder="Region"
                        options={RegionOptions}
                        value={this.state.region}
                        onChange={this.handleregion}
                      />
                      {/* <InputBox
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
                      /> */}
                    </div>
                  </div>
                </div>
              </div>

              <div className="row m-0 mt-1 align-items-center">
                <div className="col-12 pl-0">
                  <div className="row m-0 align-items-center">
                    <div className="col-6 pl-0 pr-2">
                      <TextFields
                        type="text"
                        name="landmark"
                        onChange={this.handleLandmark}
                        value={
                          isEmpty(
                            BusinessLocationAddress &&
                            BusinessLocationAddress.address
                          )
                            ? ""
                            : this.state.locality || BusinessLocationAddress &&
                            BusinessLocationAddress.landmark
                        }
                        placeholder="Landmark"

                        label={`Landmark`}
                        autofocus={false}
                        variant="outlined"
                        id="filled-text-input"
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
                    <div className="col-6 pr-0 pl-2">
                      <TextFields
                        type="text"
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
                        placeholder="Post Code / Zip Code"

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
                      />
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
                      onClick={handleUploadVATDocument}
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
            aspectRatioFree={true}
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

            .clickhereText{
                border-bottom: 1px solid ${THEME_COLOR};
                color: ${THEME_COLOR};
                cursor: pointer;
              }
  
              .termCondtionDocText{
                font-size: 14px;
              }

            .sellerLocationFind :global(.sellerlocationSearchBox input) {
              border-radius: 7px;
              height: 3vw;
              padding-right: 30px;
            }

            :global(.MuiDialog-paperScrollPaper) {
                display: initial!important;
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
              // width: 100px;
              width: 100%;
              height: 90px;
              object-fit: contain;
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

            .sectionTitle{
                font-size: 15px;
                //font-weight: 700;
            }

            .downloadOption{
                width: fit-content;
                border-radius: 7px;
                border: 1px dashed #b68150;
                padding: 11px;
                color: #b68150;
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
              right: -11px;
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

export default connect(mapStateToProps)(vatInfo);
