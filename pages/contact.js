import React from "react";
import _JSXStyle from "styled-jsx/style";
import { connect } from "react-redux";
import CustomHead from "../components/html/head";
import Head from "next/head";

// Imported  Components
import SubFooter from "../components/subfooter/home-subFooter";
import MobileSubFooter from "../containers/HomePage/SubFooter";
import Footerbottom from "../components/Footer/footer";
import CircularProgressButton from "../components/loader/progress-loader";
import InputBox from "../components/input-box/input-box";
import RoomIcon from "@material-ui/icons/Room";
import {
  EMAIL,
  PASSWORD,
  CONF_PASS,
  NAME,
} from "../lib/input-control-data/input-definitions";
import MobileHeader from "../components/mobile-header/header";
import { getMyIP } from "../lib/platform/user-platform-data";
import { detectDevice } from "../lib/platform/detect-device";
import EcomNewHeader from "../containers/header/Ecom-header";
import NewMegaMenuComp  from "../containers/mega-menu/home-megaMenu.jsx";
// Imges
import {
  ABOUT_MOBILE_IMG,
  APP_NAME,
  DEFAULT_HEADER_PADDING,
  THEME_COLOR,
  WHITE_COLOR,
  FONTGREY_COLOR,
  LIGHTGREY_COLOR,
  BLACK_COLOR,
  Purple_Color,
  Contate_girl,
  contactUsBanner,
  Location_icon,
  MOBILE_SIZE,
  GREY_VARIANT_1,
  FONT_FAMILY3_REGULAR,
  FONT_FAMILY_LIGHT,
} from "../lib/config";

// Utilities
import {
  getContactAddress,
  getContactFiled,
  postContactFrom,
} from "../services/userAuth";

// Actions
import { getAppConfig } from "../redux/actions/config/config";

// Content Components
import Wrapper from "../hoc/wrapper";
import Model from "../components/model/model";
import dynamic from "next/dynamic";
const Header = dynamic(
  () => import("../containers/header/home-header"),
  {
    ssr: false,
  }
);

// Validations
import {
  PureTextValidator,
  requiredValidator,
  matchPasswordValidator,
  validatePhoneNumber,
  emailValidator,
} from "../lib/validation/validation";

// International-Tel-Input
import IntlTelInput from "react-intl-tel-input";

// Service components
import { getMegaMenu } from "../services/menu";
import { getLocalStorage } from "../lib/session";
import { RESIZE } from "../listeners/listener";
import { attachListener, removeListener } from "../lib/eventManagement";
import { GoBackURL } from "../lib/redirection/redirection";
import { withStyles } from "@material-ui/core/styles";
import MenuItem from "@material-ui/core/MenuItem";
import TextField from "@material-ui/core/TextField";
import Subfooter from "../components/subfooter/home-subFooter";
import { SET_MEGA_MENU_DATA } from "../redux/actions/actionTypes";

let payloadarr = [];

const styles = (theme) => ({
  container: {
    display: "flex",
    flexWrap: "wrap",
    width: "100%"
  },
  textField: {
    marginLeft: 0,
    marginRight: theme.spacing.unit,
    width: '100%',
  },
  dense: {
    marginTop: 16,
  },
  menu: {
    width: 200,
  },
});

const TextFields = withStyles({
  root: {
    width: '100%',
      "& label.Mui-focused": {
        color: "#C9CBDD !important",
        borderRadius: "5px",
        fontFamily: 'clanpro-narrnews',
      },
      "& .MuiFormLabel-root": {
        color: "#C9CBDD !important",
        borderRadius: "5px",
        fontFamily: 'clanpro-narrnews',
      },
      '&::placeholder': {
        textOverflow: 'ellipsis !important',
        color: 'blue'
      },
  
      "& .MuiInput-underline:after": {
        borderBottomColor: "#C9CBDD !important",
        borderRadius: "5px",
      },
      "& .Mui-focused": {
        color: "#9599B9 !important",
      },
      "& .MuiOutlinedInput-root": {
        "& .MuiInputBase-input": {
          padding: "15px",
        },
      "& fieldset": {
        borderColor: "#C9CBDD !important",
        border: "1px solid",
        borderRadius: "5px",
      },
      "&:hover fieldset": {
        borderColor: "#C9CBDD !important",
        borderRadius: "5px",
      },
      "&.Mui-focused fieldset": {
        borderColor: "#C9CBDD !important",
        borderRadius: "5px",
        border: "1px solid",
      },    
    },
  },
})(TextField);

class ContactUs extends React.Component {
  static async getInitialProps(ctx) {
    let isMobileViewServer = detectDevice(ctx.ctx); //returns boolean, true for mobile view.
    return {
      isMobileViewServer: Boolean(isMobileViewServer),
    };
  }

  state = {
    ContactAddress: [],
    isFormValid: false,
    userip: "",
    inputpayload: {},
    loading: false,
    formData: [],
    open: false,
    reset: false,
    isMobileView: this.props.isMobileViewServer,
    menu: [],
    windowSize: this.props.isMobileViewServer ? 570 : 1200,
    phoneValid:false ,
    emailValue:""
  };

  componentDidMount = async () => {
    this.props.dispatch(getAppConfig());
    attachListener(window, RESIZE, this.handleResize);

    this.setState({
      header: JSON.parse(getLocalStorage("header")) || {},
    });

    this.handleUserAddress(); // Get User Contact Address API Call
    this.handleContactForm(); // Get Contact Filed API Call
    this.handleGetMegaMenu(); // Mega Menu API Call

    let myIp = await getMyIP();
    this.setState({ userip: myIp && myIp });
  };

  setCurrentWindowSize = () => {
    this.setState({ windowSize: window.outerWidth });
  };

  // remove resources in this life cycle
  componentWillUnmount = () => {
    removeListener(window, RESIZE, this.handleResize);
  };

  // update the window size in state
  handleResize = () => {
    this.setState({ windowSize: window.outerWidth });
  };

  // Mega Menu API Call
  handleGetMegaMenu = () => {
    if(this.props.megaMenu && this.props.megaMenu.length > 0){
      this.setState({
        menu: this.props.megaMenu,
      });
    } else {
      getMegaMenu()
        .then((data) => {
          let response = data && data.data && data.data.data;
          this.props.dispatch({type: SET_MEGA_MENU_DATA, data: response});
          this.setState({
            menu: response,
          });
        })
        .catch((err) => {
          this.setState({
            menu: [],
          });
        });
    }
  };

  // API Call to get Contact Filed
  handleContactForm = () => {
    getContactFiled()
      .then((data) => {
        // console.log("getContactFiled", data);
        this.setState({ Contactdata: data && data.data && data.data.data });
      })
      .catch((err) => {
        // console.log("getContactFilederroe", err);
        this.setState({ Contactdata: [] });
      });
  };

  // To Get User Contact Address
  handleUserAddress = () => {
    getContactAddress()
      .then((data) => {
        // console.log("UserAddress", data);
        this.setState({
          ContactAddress: data && data.data && data.data.data,
          bannerImage:
            data &&
            data.data &&
            data.data.bannerImage &&
            data.data.bannerImage.bannerWebUrl,
        });
      })
      .catch((err) => {
        // console.log("UserAddressErroe", err);
        this.setState({ ContactAddress: [] });
      });
  };

  // Start loader
  Startloader = () => {
    this.setState({ loading: true });
  };

  // Stop Loader
  Stoploader = () => {
    this.setState({ loading: false });
  };

  // Function for the Notification (Snakbar)
  handleSnackbarClose = () => {
    this.setState({ open: false });
  };

  debounce(func, timeout = 1000){
    let timer;
    return (...args) => {
      clearTimeout(timer);
      timer = setTimeout(() => { func.apply(this, args); }, timeout);
    };
  }
  // Funtion for Name Payload
  handleOnchangeInput = (name, userdata) => (event) => {

    let inputControl = event.target;
    if(name == "Email"){
      const validEmail = emailValidator(inputControl.value.trim());
      this.setState({emailValid: validEmail ,emailValue:inputControl.value})
    } else if(name == "Name"){
        inputControl.value.trim()
        ? this.setState({nameValid: true})
        : this.setState({nameValid: false});
    } else if(name === "Query"){
      inputControl.value.trim()
      ? this.setState({queryValid: true})
      : this.setState({queryValid: false});
    }
     let stateObject = [...this.state.formData];
    // let validate = requiredValidator(inputControl);
       let ApiPayload = {
        fieldId: userdata._id,
        title: userdata.title,
        value: inputControl.value.trim(),
        titleLan: {
          en: userdata && userdata.titleLan ? userdata.titleLan.en : "",
        },
      };

      let index = this.checkFormData(userdata._id);

      if (index == -1) {
        stateObject.push(ApiPayload);
      } else {
        stateObject[index] = ApiPayload;
      }
      this.setState({ formData: stateObject }, () => { });
    // this.setState({ [inputControl.name]: validate }, () => {
    //   this.checkIfFormValid(name);

    //   let ApiPayload = {
    //     fieldId: userdata._id,
    //     title: userdata.title,
    //     value: inputControl.value,
    //     titleLan: {
    //       en: userdata && userdata.titleLan ? userdata.titleLan.en : "",
    //     },
    //   };

    //   let index = this.checkFormData(userdata._id);

    //   if (index == -1) {
    //     stateObject.push(ApiPayload);
    //   } else {
    //     stateObject[index] = ApiPayload;
    //   }
    //   this.setState({ formData: stateObject }, () => { });
    // });
  };

  handleOnchangePhone = (feild, userdata) => (valid, val) => {
    const filteredVal = val.replace(/\D/g,'');
     let stateObject = [...this.state.formData];
       let ApiPayload = {
        fieldId: userdata._id,
        title: userdata.title,
        value: filteredVal,
        titleLan: {
          en: userdata && userdata.titleLan ? userdata.titleLan.en : "",
        },
      };

      let index = this.checkFormData(userdata._id);

      if (index == -1) {
        stateObject.push(ApiPayload);
      } else {
        stateObject[index] = ApiPayload;
      }
      this.setState({ Number: filteredVal, formData: stateObject, phoneValid: valid ,phoneValid:valid }, () => { });
  };

  // Finding the Index to Push the data in Array
  checkFormData = (_id) => {
    let formData = [...this.state.formData];
    let index = formData.findIndex((data) => {
      return data.fieldId == _id;
    });
    return index;
  };

  // Funtion for form validation
  checkIfFormValid = (name) => {
    // console.log("name", name);
    let isFormValid = false;
    isFormValid =
      this.state[NAME] == true && this.state[EMAIL] == true ? true : false;
    this.setState({ isFormValid: isFormValid });
  };

  // Function for the Phone Number Flag
  handleflag = (data, num, country, fullNum, status) => {
    // console.log("onSelectFlag", num, country.dialCode, fullNum, status);
    this.handlePhoneNum(data, status, num, country);
  };

  // Function for Mobile Number
  handlePhoneNum = (data, status, valuenumber, dialInfo) => {
    // console.log("PhoneNumber", data, status, valuenumber, dialInfo);
    this.setState(
      {
        UserNumber: valuenumber,
        cCode: dialInfo && dialInfo.dialCode,
        isPhoneValid: status,
      },
      () => {
        let inputControl = this.state.UserNumber;
        let stateObject = [...this.state.formData];

        let ApiPayload = {
          fieldId: data._id,
          title: data.title,
          value: inputControl,
          titleLan: {
            en: data && data.titleLan ? data.titleLan.en : "",
          },
        };

        let index = this.checkFormData(data._id);

        if (index == -1) {
          stateObject.push(ApiPayload);
        } else {
          stateObject[index] = ApiPayload;
        }
        this.setState({ formData: stateObject });
      }
    );
  };

  // Rendring data Accroding to the Name
  handleContent = (data) => {
    const { classes,locale} = this.props;

    console.log(data && data.title , "Srtrtjrstjdtryd" ,locale?.EnterYour)

    switch (data.type) {
      case 1:
        let inputBox = (
          <form className={`user-data col-12 ${classes.container}`} noValidate autoComplete="off">
            <IntlTelInput
              defaultCountry={"BR"}
              css={["intl-tel-input", "form-control"]}
              utilsScript={"libphonenumber.js"}
              onPhoneNumberChange={this.handleOnchangePhone("Number", data)}
              value={this.state.Number}
              formatOnInit={true}
              format={true}
              separateDialCode
              placeholder={locale?.enterPhoneNumber}
              fieldId={"regPhoneInput"}
            />

              {!this.state.phoneValid &&this.state.Number && this.state.Number.length >0 && <p className="errMessage">please enter number</p>}
          </form>
        );
        return inputBox;

      case 2:
        let inputBoxEmail = (
          <form className={`col-12 ${classes.container}`} noValidate autoComplete="off">
            <TextFields
              id="standard-name"
              type="email"
              label={`${data && data.title}`}
              className={classes.textField}
              onChange={this.debounce(this.handleOnchangeInput("Email", data))}
              margin="normal"
              autofocus={false}
              placeholder={`${locale?.EnterYour}${" "}${data && data.title}`}
              variant="outlined"
              required
            />
              {this.state.emailValue&& this.state.emailValue.length >0 && !this.state.emailValid && <p className="errMessage">please enter Email</p>}
          </form>
        );
        return inputBoxEmail;

      case 5:
        let inputBoxTextarea = (
          <form className={`col-12 ${classes.container}`} noValidate autoComplete="off">
            <TextFields
              id="standard-name"
              type="text"
              label={`${locale?.EnterYour} ${data && data.title}`}
              className={`${classes.textField} textarea_input`}
              onChange={this.debounce(this.handleOnchangeInput("Query", data))}
              margin="normal)"
              autofocus={true}
              placeholder={`Ask ${data && data.title}`}
              variant="outlined"
              required
            />
          </form>
        );
        return inputBoxTextarea;

      case 6:
        let inputBoxFiled = (
          <form className={`${!this.state.isMobileView ? "col-6" : "col-12"} ${classes.container}`} noValidate autoComplete="off">
            <TextFields
              id="standard-name"
              type="text"
              label={` ${data && data.title}`}
              className={classes.textField}
              onChange={this.debounce(this.handleOnchangeInput("Name", data), 500)}
              margin="normal)"
              autofocus={true}
              placeholder={`${locale?.EnterYour} ${data && data.title}`}
              variant="outlined"
              required
              name="Name"
            />
          </form>
        );
        return inputBoxFiled;

      default:
        let inputBoxDefault = (
          <form className={`col-12 ${classes.container}`} noValidate autoComplete="off">
            <TextFields
              id="standard-name"
              type="text"
              label={`${data && data.title}`}
              className={classes.textField}
              value={this.state.name}
              onChange={this.debounce(this.handleOnchangeInput("Name", data))}
              margin="normal)"
              autofocus={true}
              placeholder={`${data && data.title}`}
              variant="outlined"
              required
            />
          </form>
        );
        return inputBoxDefault;
    }
  };

  // Post From API Call
  handleForm = () => {
    this.Startloader();
    let payload = {
      userIP: this.state.userip,
      storeId: "0",
      form: this.state.formData,
    };

    // console.log("payload", payload);
    postContactFrom(payload)
      .then((data) => {
        // console.log("adada", data);
        this.Stoploader();
        this.setState({ open: true, reset: true });
        let from = document.getElementById("contactform").reset();
        let from1 = document.getElementById("intelinputField").reset();
      })
      .catch((err) => {
        this.Stoploader();
        // console.log("err", err);
      });
  };

  handleCloseSubscribe = () => {
    this.setState({ open: false }, () => {
      window.location.reload();
    });
  };

  render() {
    const { appConfig,locale } = this.props;
    const { contactUs } = appConfig ? appConfig : [];
    const {
      ContactAddress,
      Contactdata,
      loading,
      isFormValid,
      isMobileView,
      menu,
      header,
      windowSize,
      formData,
      
    } = this.state;
    return (
      <Wrapper>
        <Head>
          <link rel="stylesheet" href="/css/other/phone-input.css" />
        </Head>

        <CustomHead
          description={"Need help? Contact Us. Company Information. Email - support@donrifa.com. Phone No. – 8904079263. All your needs under one roof – curated by us for you. Learn more here! "}
          title={"Contact Us"}
          ogTitle={"Contact Us For Special Queries And Offers - DONRIFA"}
        />

       
          {/* Header Module */}
          {windowSize < MOBILE_SIZE ? (
            <div>
              <MobileHeader
                Headername="Contact Us"
                icon="fa fa-arrow-left"
                onClose={() => GoBackURL()}
              />
              <div className="p-2">
                <div className="col-12 p-0">
                  <img
                    src={contactUsBanner}
                    className="img-fluid"
                    width="100%"
                    height={"auto"}
                    alt=""
                  />
                </div>
              </div>
              <div>
                {/* Contact Us Module */}
                <div
                  className={
                    isMobileView ? `col-12 py-3 border-bottom col-lg-6 py-lg-0` : `col-6`
                  }
                >
                  <div className="m-0 row">
                    <div
                      className={
                        isMobileView
                          ? `col-12 ContactUs_Form p-0 px-lg-2`
                          : "col-12 ContactUs_Form"
                      }
                    >
                      <h6 className=" pl-3">{locale?.SendMessage}</h6>
                      <form id="contactform" className="m-0">
                        {Contactdata && Contactdata.length > 0
                          ? Contactdata.map((data, index) => (
                            <div key={index} className="py-2 row">
                              {this.handleContent(data)}
                            </div>
                          ))
                          : ""}

                        {/* btn Module */}
                        <div
                          className={
                            isMobileView
                              ? `row d-flex justify-content-center px-3`
                              : `col-12 p-0 mt-3`
                          }
                        >
                          <div
                            className={`row button_css ${isMobileView ? `w-100` : `m-0`}`}
                          >
                            <CircularProgressButton
                              buttonText={"Submit"}
                              disabled={ !this.state.nameValid || !this.state.queryValid || !this.state.phoneValid || !this.state.emailValid}
                              loading={loading}
                              btnCss={`${isMobileView ? `mobileSubmit` : `webSubmit`}`}
                              onClick={this.handleForm}
                            />
                          </div>
                        </div>
                      </form>
                    </div>
                  </div>
                </div>

                <div className="col-12 px-0 py-4 border-bottom">
                  {/* Contact Address Module */}
                  <div className={isMobileView ? `col-12` : `col-5`}>
                    <div className="row contact_data">
                      <div
                        className={
                          isMobileView
                            ? `col-12 pr-0 Contact_InfoSec`
                            : `col-12 p-0 Contact_InfoSec`
                        }
                      >
                        
                      </div>

                      {ContactAddress && ContactAddress.length > 0
                        ? ContactAddress.map((data, index) => (
                          <div
                            className={
                              isMobileView ? `col-12 d-flex` : `p-0 col-12`
                            }
                            key={index}
                          >
                            {isMobileView && (
                              <div className="py-1">
                                <RoomIcon style={{ color: THEME_COLOR }} />
                              </div>
                            )}
                            <div className={isMobileView ? `pb-3` : `pb-4`}>
                              <h6 className="m-0 py-2 contact_dec">
                                Company Information :
                              </h6>
                              <h6
                                className={
                                  isMobileView
                                    ? `pb-2 m-0 pr-0 contact_moredata`
                                    : `pb-4 m-0 contact_moredata`
                                }
                              >
                                {ContactAddress && ContactAddress[0]
                                  ? ContactAddress[0].detail
                                  : ""}
                              </h6>
                              <p
                                className={
                                  isMobileView
                                    ? `Company_Address_Mobile`
                                    : "m-0 Company_Address"
                                }
                              >
                                {data.address},{data.title}
                              </p>
                              <p className="m-0 Company_Address">
                                {data.city} {data.state},{""} {data.zipCode}
                              </p>
                              <p className="m-0 Company_Address">
                                Email -{" "}
                                <a href={"mailto:" + data.email}>
                                  {data.email}
                                </a>
                              </p>
                              <p className="m-0 Company_Address">
                                Phone No. -{" "}
                                <a href={"tel:" + data.phone}>{data.phone}</a>
                              </p>
                            </div>
                          </div>
                        ))
                        : ""}
                    </div>
                  </div>
                </div>
              </div>
              <div className="pt-2">
                <Subfooter isMobileView={isMobileView} />
              </div>
            </div>
          ) : (
            <div>
              <Header
                profile={true}
                HomeBtn={true}
                newEcom={true}
                ecomheader={header}
                tabwidth={windowSize}
                menu={menu}
                userProfileData={this.props.userProfileData}
              />
              <NewMegaMenuComp menu={menu} newEcom={true}  isMobile={isMobileView}/>

              {/* Contact Data Module */}
              <div className={`col-12 ${!isMobileView ? `webPadding` : `mobilePadding`}`}>
                <div className="row">
                  <div className="col-md-4 col-xl-3">
                    <div className="contact_text">
                      {!isMobileView && <p className="m-0">{locale?.contactUs}</p>}
                      <img src={Contate_girl} width="250px" height={"auto"} alt=""/>
                    </div>
                  </div>
                  <div className="col-md-8 col-xl-9">
                    <div
                      className={isMobileView ? `row pt-3 pb-4` : `row pb-4`}
                    >
                      {/* Contact Address Module */}
                      <div className={isMobileView ? `col-12 col-lg-5` : `col-5`}>
                        <div className="row contact_data">
                          {/* <div
                            className={
                              isMobileView
                                ? `col-12 Contact_InfoSec`
                                : `col-12 p-0 Contact_InfoSec`
                            }
                          >
                            <h1 className="m-0 contact_header">{locale?.contactUs}</h1>
                            <h6
                              className={
                                isMobileView
                                  ? `pb-2 m-0 contact_moredata`
                                  : `pb-4 m-0 contact_moredata`
                              }
                            >
                              {ContactAddress && ContactAddress[0]
                                ? ContactAddress[0].detail
                                : ""}
                            </h6>
                          </div> */}

                          {ContactAddress && ContactAddress.length > 0
                            ? ContactAddress.map((data, index) => (
                              <div
                                className={
                                  isMobileView ? `col-12` : `p-0 col-12`
                                }
                                key={index}
                              >
                                <div
                                  className={isMobileView ? `pb-3` : `pb-4`}
                                >
                                  <h6 className="m-0 py-2 contact_dec">
                                    {locale?.CompanyInfo}
                                  </h6>
                                  <p
                                    className={
                                      isMobileView
                                        ? `Company_Address_Mobile`
                                        : "m-0 Company_Address"
                                    }
                                  >
                                    {data.address},{data.title}
                                  </p>
                                  <p className="m-0 Company_Address">
                                    {data.city} {data.state},{""}{" "}
                                    {data.zipCode}
                                  </p>
                                  <p className="m-0 Company_Address">
                                    {locale?.email} -{" "}
                                    <a href={"mailto:" + data.email}>
                                      {data.email}
                                    </a>
                                  </p>
                                  <p className="m-0 Company_Address">
                                    {locale?.phoneNumber}. -{" "}
                                    <a href={"tel:" + data.phone}>
                                      {data.phone}
                                    </a>
                                  </p>
                                </div>
                              </div>
                            ))
                            : ""}
                        </div>
                      </div>

                      {/* Contact Us Module */}
                      <div className={isMobileView ? `col-12 col-lg-7` : `col-5 ml-5`}>
                        <div className="m-0 row">
                          <div
                            className={
                              isMobileView
                                ? `col-12 ContactUs_Form`
                                : "col-12 ContactUs_Form"
                            }
                          >
                            <h6 className="row m-0 mb-3">{locale?.SendMessage}</h6>
                            <form id="contactform" className="w-100 row">
                              {Contactdata && Contactdata.length > 0
                                ? Contactdata.map((data, index) => (

                                  this.handleContent(data)

                                ))
                                : ""}                                 

                              {/* btn Module */}
                              <div
                                className={
                                  isMobileView
                                    ? `row m-0 d-flex justify-content-center`
                                    : `col-12 p-0 mt-3`
                                }
                              >
                                
                                <div className= {`m-0 button_css ${isMobileView ? "row" : "col-12"}`}>
                                  <CircularProgressButton
                                    buttonText={locale?.SEND}
                                    disabled={ !this.state.nameValid || !this.state.queryValid || !this.state.phoneValid || !this.state.emailValid}
                                    btnCss={`${isMobileView ? `mobileSubmit` : `webSubmit`}`}
                                    loading={loading}
                                    onClick={this.handleForm}
                                  />
                                </div>
                              </div>
                            </form>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              {/* <div className="row justify-content-end" style={{paddingTop:"120px"}}>
                  <div className="col-11 col-sm-11 col-md-11 col-lg-11 col-xl-9">
                    
                  </div>
                </div> */}

              <div className="pt-2">
                {/* <MobileSubFooter /> */}
              </div>

              {/* Footer Module */}
              {(
                <div className="pt-3">
                  <SubFooter />
                </div>
              )}

              {/* Footer Module */}
              {<Footerbottom />}
            </div>
          )}

          {/* Thanxs Contact Model */}
          <Model open={this.state.open} isScroll={true}>
            <div className="Chart_cotainer">
              <div className="col-12 text-center p-4">
                <h5 className="sucess_text">
                  {locale?.ContactUsMsg}
                </h5>
                <button
                  onClick={this.handleCloseSubscribe}
                  className="email_close mt-3"
                >
                  {locale?.Ok}
                </button>
              </div>
            </div>
          </Model>
       

        <style jsx>{`
          p,
          h1,
          h2,
          h3,
          h4,
          h5,
          h6 {
            margin-bottom: 0px;
          }
          :global(.user-data .intl-tel-input .selected-flag) {
            // position: relative;
            // width: 100%;
          }
          :global(.user-data .intl-tel-input) {
            position: relative;
            width: 100%;
          }

          :global(.user-data .intl-tel-input input::placeholder) { 
            font-size: 1rem;
            color: #C9CBDD;
          }
          
          :global(.user-data .intl-tel-input input) { 
            padding: 17px 0 15px 75px!important;
            border-radius: 4px !important;
            border: 1px solid ${GREY_VARIANT_1}63 !important;
            color: currentcolor;
            width: 100% !important;
          }
          :global(.user-data .intl-tel-input.allow-dropdown.separate-dial-code .selected-flag){
            border-radius: 33px;
          }
          .webPadding {
            padding-top: 30px;
          }

          .mobilePadding {
            padding-top: 126px;
          }

          :global(.mobileSubmit) {
            width: 100%;
            border-radius: 31px !important;
          }
          :global(#contactform > form > div){
            margin: 10px 0px !important;
          }
          :global(.webSubmit) {
            border-radius: 4px !important;
            width:100% !important;
            color:#85868F !important;
          }

          .button_css > :global(div > div > .Mui-disabled) {
            color:#85868F!important;
          }

          .button_css > :global(div > div > button) {
            color:#2F2F2F!important;
          }

          .bannerSection {
            background: url(${this.state.bannerImage
            ? this.state.bannerImage
            : ""});
            box-shadow: rgba(0, 0, 0, 0.12) 0px 1px 6px,
              rgba(0, 0, 0, 0.12) 0px 1px 4px;
            height: 250px;
            margin-top: ${DEFAULT_HEADER_PADDING};
            background-size: cover;
            background-repeat: no-repeat;
            background-position: center;
          }

          .border-bottom {
            border-bottom: 1px solid #c9cbdd;
          }

          :global(.button_css > div) {
            width: 100% !important;
          }

          :global(.MuiOutlinedInput-root) {
            border-radius: 20px;
          }

          .bannerSection_Mobile {
            box-shadow: rgba(0, 0, 0, 0.12) 0px 1px 6px,
              rgba(0, 0, 0, 0.12) 0px 1px 4px;
            height: 165px;
            margin-top: ${DEFAULT_HEADER_PADDING};
          }

          .bannerImage_mobile {
            background-color: ${Purple_Color};
            background-size: cover;
            background-repeat: no-repeat;
            height: 100%;
            width: 100%;
          }

          .contact_dec {
            font-size: 18px;
            font-family:${FONT_FAMILY3_REGULAR};
            text-transform: uppercase;
          }
          .contact_text p {
            width: 250px;
            height: 61px;
            background: ${THEME_COLOR};
            color: ${BLACK_COLOR};
            display: flex;
            justify-content: center;
            align-items: center;
            font-size: 20px;
            text-transform: uppercase;
            //font-weight: 600;
          }
          .contact_text {
            display: flex;
            flex-direction: column;
            align-items: center;
          }
          .sucess_text {
            font-size: 27px;
            font-weight: 400;
            font-family:${FONT_FAMILY3_REGULAR};
          }

          .about_loader {
            height: 90vh;
          }

          .contact_moredata {
            font-size: 14px;
            max-width: 545px;
            opacity: 0.8;
            line-height: 21px;
          }

          .contact_data > div > div > p {
            font-size: 14px;
            font-family:${FONT_FAMILY_LIGHT};
            opacity: 0.9;
            line-height: 20px;
          }

          .contact_header {
            font-size: 16px !important;
            //font-weight: 600 !important;
          }

          :global(.form-control) {
            display: block;
            width: 100%;
            padding: 0.375rem 0.75rem;
            font-size: 13px;
            line-height: 1.5;
            color: rgb(73, 80, 87);
            background-color: rgb(255, 255, 255);
            background-clip: padding-box;
            border: 1px solid rgb(206, 212, 218);
            border-radius: 24px;
            transition: border-color 0.15s ease-in-out 0s,
              box-shadow 0.15s ease-in-out 0s;
            margin-bottom: 5px;
            height: 38px;
          }

          .form-control:focus,
          .form-control:active {
            border: 1px solid ${THEME_COLOR};
          }
          .email_close {
            border: 1px solid ${THEME_COLOR};
            background: ${THEME_COLOR};
            padding: 6px;
            width: 50%;
            color: ${BLACK_COLOR};
            margin-top: 10px;
            font-family:${FONT_FAMILY3_REGULAR};
            font-size: 27px;
            // font-weight: 500;
          }

          :global(.intl-tel-input) {
            margin-bottom: 5px;
          }

          .contact_box {
            width: 100%;
          }

          :global(.contact_box) {
            width: 100%;
          }

          :global(.intl-tel-input) {
            width: 100%;
          }

          :global(.contact_box label) {
            font-size: 13px !important;
            text-align: left;
            //font-weight: 600;
            letter-spacing: 0.36px;
            color: #b6b8ce;
            opacity: 1;
          }

          .bannerHeader {
            color: ${WHITE_COLOR};
            position: relative;
            top: 30px;
            font-size: 3rem;
          }

          .Contact_InfoSec p {
            font-size: 15px;
            //font-weight: 600;
            padding-bottom: 5px;
          }

          .Contact_InfoSec span {
            color: ${THEME_COLOR};
            font-size: 15px;
            //font-weight: 600;
            font-family: "Avenir-Medium" !important;
          }

          .Company_Address {
            max-width: 250px;
          }

          .Company_Address a {
            color: ${BLACK_COLOR};
          }

          :global(.textarea_input > div) {
            height: 75px;
          }

          :global(.MuiOutlinedInput-input) {
            padding: 19px 0 15px 15px !important;
          }

          .Company_Address_Mobile {
            width: 100%;
          }

          .ContactUs_Form h6 {
            font-size: 18px;
            font-family:${FONT_FAMILY3_REGULAR};
            text-transform: uppercase;

          }

          :global(.ContactUs_Form .FormInput .inputBox) {
            display: block;
            width: 100%;
            height: 38px;
            padding: 0.375rem 0.75rem;
            line-height: 1.5;
            background-color: #fff;
            background-clip: padding-box;
            border: 1px solid ${LIGHTGREY_COLOR};
            border-radius: 0.25rem;
            transition: border-color 0.15s ease-in-out,
              box-shadow 0.15s ease-in-out;
            font-size: 12px;
          }

          :global(.ContactUs_Form .FormInput .inputBox::placeholder) {
            font-size: 12px;
            text-transform: capitalize;
          }

          :global(.ContactUs_Form .FormInput .inputBox:focus) {
            color: ${FONTGREY_COLOR};
            background-color: #fff;
            border-color: ${THEME_COLOR};
            outline: 0;
          }

          :global(.ContactUs_Form .FormInput label) {
            float: left;
            font-size: 12px;
            // font-weight: 500;
            color: ${BLACK_COLOR};
            text-transform: uppercase;
          }

          .textarea {
            height: 150px !important;
          }

          .RedClr {
            color: red;
          }

          :global(.submitBtn button) {
            width: 100%;
            font-size: 12px;
            margin: 8px 0;
            border: 1px solid gray;
            text-transform: uppercase;
            background: ${FONTGREY_COLOR};
            color: ${WHITE_COLOR} !important;
          }

          :global(.submitBtn button:hover) {
            background: none;
          }

          :global(.submitBtn button:active, .submitBtn button:focus) {
            outline: none;
          }

          :global(.activeBtn button) {
            width: 100%;
            font-size: 12px;
            margin: 8px 0;
            border: 1px solid ${THEME_COLOR};
            text-transform: uppercase;
            background: ${THEME_COLOR};
            color: ${WHITE_COLOR};
          }

          :global(.activeBtn button:hover) {
            background: ${THEME_COLOR};
          }

          :global(.activeBtn button:active, .activeBtn button:focus) {
            outline: none;
          }

          .errMessage {
            color: red;
            font-size: 12px;
            margin: 0;
            text-align: left;
          }

          @media (min-width: 1500px) {
            .contentLayout {
              width: 75%;
            }
          }

          @media (min-width: 1200px) and (max-width: 1499px) {
            .contentLayout {
              width: 77%;
            }
          }

          @media (min-width: 240px) and (max-width: 991.98px) {
            .mainTitle {
              font-size: 16px;
            }

            .bannerSection {
              background-position: center left;
            }
          }
        `}</style>
      </Wrapper>
    );
  }
}

const mapStateToProps = (state) => {
  return {
    megaMenu: state.megaMenu,
    selectedLang: state.selectedLang,
    locale: state.locale,
    appConfig: state.appConfig,
    cartProducts: state.cartProducts,
    userProfileData: state.userProfileData,
  };
};

export default connect(mapStateToProps)(withStyles(styles)(ContactUs));
