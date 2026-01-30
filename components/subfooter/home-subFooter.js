// Main react Components
import React from "react";
import { connect } from "react-redux";
import Router from "next/router";
import dynamic from "next/dynamic";

// Img && Color
import {
  APP_NAME,
  THEME_COLOR,
  EMAIL,
  RED_COLOR,
  CROSS,
  CDN_IMAGE,
  Mastercard,
  website_footer_logo,
  AppleStoreM,
  GooglePlayM,
  Footer_Email,
  Footer_Mobile,
  Footer_Phone,
  FONT_FAMILY_LIGHT,
  WHITE_COLOR,
} from "../../lib/config";

// Imported Components
const Authmodals = dynamic(() => import("../../containers/authmodals/index"),{ ssr: false });
const Model = dynamic(() => import("../model/model"),{ ssr: false });

// Services Components
import { emailValidatorNew } from "../../lib/validation/validation";
import Wrapper from "../../hoc/wrapper";
import { attachListener } from "../../lib/eventManagement";
import { RESIZE } from "../../listeners/listener";
import { CITIES, HOMEPAGE_SEO, SHOW_SNACKBAR } from "../../redux/actions/actionTypes";

class SubFooter extends React.Component {
  constructor(props) {
    super(props);
    this.myRef = React.createRef();
    this.newRef = React.createRef();
  }
  state = {
    status: false,
    isEmail: '',
    tabwidth: 1200,
    snackbarOpen: false,
  };
  componentWillUnmount = () => {
    attachListener(window, RESIZE, this.handleResize);
    document.removeEventListener("mousedown", this.handleClickOutside);
    document.removeEventListener("mousedown", this.handleoutsideClick);

  };
  handleLangDrawer = (name) => {
    if (name == "Currency") {
      this.setState({
        isLoadCurrency: !this.state.isLoadCurrency,
        isLoad: false,
        showbg: this.state.isLoadCurrency ? false : true,
      });
    } else {
      this.setState({
        isLoad: !this.state.isLoad,
        isLoadCurrency: false,
        showbg: this.state.isLoad ? false : true,
      });
    }
  };

  handlInfoMenu = (status) => {
    this.setState({
        isInfoCurrency: status,
    });
  };

  handleResize = () => {
    this.setState({
      tabwidth: window.outerWidth
    })
  };

  componentDidMount() {
    this.handleCity(); // City API Cal
    if (this.props.footerData && Object.keys(this.props.footerData).length) this.setState({ FooterData: this.props.footerData });
    else this.handleFooterData();
    this.handleResize();
    attachListener(window, RESIZE, this.handleResize);
    document.addEventListener("mousedown", this.handleClickOutside);
    document.addEventListener("mousedown", this.handleoutsideClick);
  }

  handleFooterData = async () => {
    if(this.props.homePageSEO && Object.keys(this.props.homePageSEO).length){
      this.setState({
        FooterData: this.props.homePageSEO,
      });
    } else{
      const getFooterDataServices = await import("../../services/city")
      getFooterDataServices.getFooterData()
        .then((data) => {
          this.props.dispatch({type: HOMEPAGE_SEO, data: data?.data?.data[0]})
          this.setState({
            FooterData: data && data.data && data.data.data[0],
          });
        })
        .catch((err) => {
          this.setState({
            FooterData: {},
          });
        });
    }
  };

  // Get City API Call
  handleCity = async () => {
    if(this.props.cities && Object.keys(this.props.cities).length){
      this.setState({ cities: this.props.cities , loading: false });
    } else{
      const getFooterDataServices = await import("../../services/city");
      getFooterDataServices.getCity()
        .then((response) => {
          this.props.dispatch({type: CITIES, data: response?.data?.data});
          this.setState({
            cities: response && response.data && response.data.data,
            loading: false,
          });
        })
        .catch((err) => {
          this.setState({ loading: false });
        });
    }
  };
  
  handleChange = (name) => (event) => {
    let inputControl = event.target;
    let validate = emailValidatorNew(inputControl);
  
    this.setState(
      { [inputControl.name]: validate, emailValue: inputControl.value, isEmail: inputControl.value },
      () => {
        this.setState({
          loginPayload: inputControl.value,
        });
      }
    );
  };

  handleCross = () => {
    this.setState({ isEmail: "" })
  }

  // Error Toster
  throwError = (errData) => {
    switch (errData ? errData.status : "DEFAULT") {
      case 404:
        this.props.dispatch({
          type: SHOW_SNACKBAR, 
          data:{
            message: "Sorry! We don't serve at your location currently.",
            variant: "error",
            vertical: "bottom",
            horizontal: "left",
            timeout: 3000,
            open: true,
          }
        });
        break;
      case 400:
        this.props.dispatch({
          type: SHOW_SNACKBAR, 
          data:{
            message: errData.data.message,
            variant: "error",
            vertical: "bottom",
            horizontal: "left",
            timeout: 3000,
            open: true,
          }
        });
        break;
      case 412:
        this.props.dispatch({
          type: SHOW_SNACKBAR, 
          data:{
            message: errData.data.message,
            variant: "error",
            vertical: "bottom",
            horizontal: "left",
            timeout: 3000,
            open: true,
          }
        });
        break;
      case 500:
        this.props.dispatch({
          type: SHOW_SNACKBAR, 
          data:{
            message: errData.data.message,
            variant: "error",
            vertical: "bottom",
            horizontal: "left",
            timeout: 3000,
            open: true,
          }
        });
        break;
      default:
    }
  };

  handleOpenSubscribe = () => {
    this.setState({ emailvH: true });
  };

  handleClickOutside = e => {
    if (!this.myRef?.current?.contains(e.target)) {
      this.handlInfoMenu(false);
    }
  };

  handleoutsideClick = e => {
    if (!this.newRef?.current?.contains(e.target)) {
      this.setState({
        isLoad: false,
        isLoadCurrency: false,
        showbg: this.state.isLoad ? false : true,
      });
    }
  }

  handleCloseSubscribe = () => {
    this.setState({ emailvH: false });
  };

  handleNewsletterData = async () => {
    let NewsPayload = {
      emailAddress: this.state.loginPayload,
    };

    // if (!this.state.emailValue || this.state[EMAIL] != 1) return;
    const NewsLetterServices = await import("../../services/newsletter")
    NewsLetterServices.NewsLetter(NewsPayload)
      .then((data) => {
        this.setState({ loginPayload: {}, isEmail: '' });
        this.handleOpenSubscribe();
        let emptyinput = (document.getElementById("newsleteremail").value =
          " ");
      })
      .catch((err) => {
        this.throwError(err.response);
        this.setState({ isEmail: '' });
        let emptyinput = (document.getElementById("newsleteremail").value =
          " ");
      });
  };
  // Handle Route Module
  handleLogoRoute = (window) => {
    if (window.location.pathname == `/`) {
      window.scrollTo({
        top: 0,
        behavior: "smooth",
      });
    } else {
      Router.push(`/`);
    }
  };

  // Function to open a Model
  handleAuthOpen = () => {
    this.AuthRef.openAuthmodal();
  };

  // Function to close a Model
  handleAuthClose = () => {
    this.AuthRef.closeAuthmodal();
  };

  render() {
    const { FooterData } = this.state;
    const { newEcom, classes, isMobileView,locale} = this.props;
    return (
      <div>
        {isMobileView ? (""
          // <Wrapper>
          //   {/* Icon Module */}
          //   <div
          //     className="col-12"
          //     style={{ padding: "20px 30px", background: "#b6815040" }}
          //   >
          //     <div className="d-flex align-items-center justify-content-center">
          //       <img src={MobileIcon} width="22px" height="22px" />
          //       <p className="text_wrapper m-0">
          //         {locale.Download} {APP_NAME}  {locale.onyourmobiledevice}
          //       </p>
          //     </div>
          //     <div className="d-flex pt-3 justify-content-center">
          //       {FooterData?.homepage?.androidAppLink?.trim() && <a
          //         target="_blank"
          //         href={FooterData?.homepage?.androidAppLink||PLAYSTORE_LINK}
                 
          //       >
          //         <img
          //           src={AppleStoreM}
          //           width="150px"
          //           className="appIconClass"
          //         />
          //       </a>}
          //       { FooterData?.homepage?.iosAppLink?.trim() && <a
          //         target="_blank"
          //         href={FooterData?.homepage?.iosAppLink||APPSTORE_LINK}
          //       >
          //         <img
          //           src={GooglePlayM}
          //           width="150px"
          //           className="appIconClass ml-2"
          //         />
          //       </a>}
          //     </div>
          //   </div>

          //   <div className="container-fluid p-0 border-bottom">
          //     <div className="col-12" style={{ padding: "10px 30px" }}>
          //       <div className="row">
          //         <div className="col-12 col-md-4 text-center pl-0 pr-2">
          //           <div className="">
          //             <img src={BRANDS_100} width="100px" height="100px" />
          //             <div className="">
          //               <h5
          //                 className="m-0"
          //                 style={{
          //                   fontSize: "13px",
          //                   fontWeight: "700",
          //                   textTransform: "uppercase",
          //                 }}
          //               >
          //                 STORES ONLINE
          //               </h5>
          //               <p className="m-0" style={{ color: "#777783" }}>
          //                 100+ DOM stores are now online 
          //               </p>
          //             </div>
          //           </div>
          //         </div>
          //         <div className="col-12 col-md-4 text-center px-2">
          //           <div className="">
          //             <img src={SecondIcon} width="100px" height="100px" />
          //             <div className="">
          //               <h5
          //                 className="m-0"
          //                 style={{ fontSize: "13px", fontWeight: "700" }}
          //               >
          //                 RELIABLE SHIPPING
          //               </h5>
          //               <p className="m-0" style={{ color: "#777783" }}>
          //                 Express shipping from the mall to your doorstep
          //               </p>
          //             </div>
          //           </div>
          //         </div>
          //         <div className="col-12 col-md-4 text-center pl-2 pr-0">
          //           <div className="">
          //             <img src={RELIABLE_SHIPPING} width="100px" height="100px" />
          //             <div className="">
          //               <h5
          //                 className="m-0"
          //                 style={{ fontSize: "13px", fontWeight: "700" }}
          //               >
          //                 GENUINE PRODUCTS
          //               </h5>
          //               <p className="m-0" style={{ color: "#777783" }}>
          //               100% genuine products sourced from top global brands 
          //               </p>
          //             </div>
          //           </div>
          //         </div>
          //       </div>
          //     </div>
          //   </div>

          //   {/* FOLLOW US ON SOCIAL MEDIA */}
          //   <div>
          //     <h6 className="pt-3 text-center">FOLLOW US ON SOCIAL MEDIA</h6>
          //     <div className="pt-2">
          //       <ul className="list-unstyled d-flex justify-content-center">
          //         {FooterData?.homepage?.facebookIcon && FooterData?.homepage?.facebookLink && <li className="SocialLogo facebook_logo">
          //           <a
          //             href={
          //               FooterData &&
          //               FooterData?.homepage &&
          //               FooterData?.homepage?.facebookLink
          //             }
          //             target="_blank"
          //           >
          //             {FooterData &&
          //             FooterData?.homepage &&
          //             FooterData?.homepage?.facebookIcon ? (
          //               <img
          //                 src={
          //                   (FooterData &&
          //                     FooterData?.homepage &&
          //                     FooterData?.homepage?.facebookIcon) ||
          //                   Facebook_icon
          //                 }
          //                 width="35px"
          //                 loading="lazy"
          //               />
          //             ) : (
          //               <i className="fab fa-facebook-square"></i>
          //             )}
          //           </a>
          //         </li>}
          //         {FooterData?.homepage?.instagramIcon && FooterData?.homepage?.instagramLink && <li className="SocialLogo facebook_logo">
          //           <a
          //             href={
          //               FooterData &&
          //               FooterData?.homepage &&
          //               FooterData?.homepage?.instagramLink
          //             }
          //             target="_blank"
          //           >
          //             {FooterData &&
          //             FooterData?.homepage &&
          //             FooterData?.homepage?.instagramIcon ? (
          //               <img
          //                 src={
          //                   (FooterData &&
          //                     FooterData?.homepage &&
          //                     FooterData?.homepage?.instagramIcon) ||
          //                   Facebook_icon
          //                 }
          //                 width="35px"
          //                 loading="lazy"
          //               />
          //             ) : (
          //               <i className="fab fa-facebook-square"></i>
          //             )}
          //           </a>
          //         </li>}
          //         {console.log('dkjbjdbjcbdc ===>',FooterData?.homepage?.linkedInLink && FooterData?.homepage?.linkedInIcon)}
          //         {FooterData?.homepage?.linkedInLink && FooterData?.homepage?.linkedInIcon && <li className="SocialLogo google_logo">
          //           <a
          //             href={
          //               FooterData &&
          //               FooterData?.homepage &&
          //               FooterData?.homepage?.linkedInLink
          //             }
          //             target="_blank"
          //           >
          //             {FooterData &&
          //             FooterData?.homepage &&
          //             FooterData?.homepage?.linkedInIcon ? (
          //               <img
          //                 src={
          //                   (FooterData &&
          //                     FooterData?.homepage &&
          //                     FooterData?.homepage?.linkedInIcon) ||
          //                   Linkedin_icon
          //                 }
          //                 width="35px"
          //                 loading="lazy"
          //               />
          //             ) : (
          //               <i className="fab fa-linkedin"></i>
          //             )}
          //           </a>
          //         </li>}
          //         {FooterData?.homepage?.twitterIcon && FooterData?.homepage?.twitterLink && <li className="SocialLogo google_logo">
          //           <a
          //             href={
          //               FooterData &&
          //               FooterData?.homepage &&
          //               FooterData?.homepage?.twitterLink
          //             }
          //             target="_blank"
          //           >
          //             {FooterData &&
          //             FooterData?.homepage &&
          //             FooterData?.homepage?.twitterIcon ? (
          //               <img
          //                 src={
          //                   (FooterData &&
          //                     FooterData?.homepage &&
          //                     FooterData?.homepage?.twitterIcon) ||
          //                   Instagram_icon
          //                 }
          //                 width="35px"
          //                 loading="lazy"
          //               />
          //             ) : (
          //               <i className="fab fa-instagram"></i>
          //             )}
          //           </a>
          //         </li>}
          //         {FooterData?.homepage?.youtubeIcon && FooterData?.homepage?.youtubeLink && <li className="SocialLogo google_logo">
          //           <a
          //             href={
          //               FooterData &&
          //               FooterData?.homepage &&
          //               FooterData?.homepage?.youtubeLink
          //             }
          //             target="_blank"
          //           >
          //             {FooterData &&
          //             FooterData?.homepage &&
          //             FooterData?.homepage?.youtubeIcon ? (
          //               <img
          //                 src={
          //                   (FooterData &&
          //                     FooterData?.homepage &&
          //                     FooterData?.homepage?.youtubeIcon) ||
          //                   Twitter_icon
          //                 }
          //                 width="35px"
          //                 loading="lazy"
          //               />
          //             ) : (
          //               <i
          //                 className="fab fa-twitter"
          //                 style={{ fontSize: "23px" }}
          //               ></i>
          //             )}
          //           </a>
          //         </li>}
          //       </ul>
          //     </div>
          //   </div>

          //   {/* Icon Module */}
          //   <div
          //     className="col-12"
          //     style={{ padding: "20px 30px", background: "#b6815040" }}
          //   >
          //     <div className="row">
          //       <div className="col-12 border-bottom pb-2">
          //         <div className="d-flex align-items-center">
          //           <img src={EmailIconM} width="22px" height="22px" />
          //           <p className="text_wrapper m-0">
          //           {locale.GetSpecialDiscountsInYourInbox}
          //           </p>
          //         </div>
          //         <div className="d-flex align-items-end">
          //           <div className="d-flex align-items-center position-relative" style={{ width: "100%" }}>
          //             {/* <TextField
          //               id="newsleteremail"
          //               label="Your Email"
          //               className={`emailInputMobile ${classes.textField}`}
          //               type="email"
          //               name="email"
          //               autoComplete="email"
          //               style={{ width: "100%" }}
          //               onChange={this.handleChange("email")}
          //               value={this.state.isEmail}
          //             /> */}
          //             <div className="mt-3" style={{ width: "100%" }}>
          //               <label className="input-label pb-0">
          //                 <input
          //                   style={{ width: "100%" }}
          //                   id="newsleteremail"
          //                   label="Your Email"
          //                   type="email"
          //                   name="email"
          //                   autoComplete="email"
          //                   onChange={this.handleChange("email")}
          //                   value={this.state.isEmail}
          //                   className="input-style pt-3"
          //                   placeholder=" " />
          //                 <span className="span-style">Enter Your Email</span>
          //               </label>
          //             </div>
          //              {this.state.isEmail ?
          //               <div className="Cross_image clearEmail">
          //                 <Image src={CROSS}
          //                   width="11px"
          //                   alt="cross-img"
          //                   style={{
          //                     filter:
          //                       "invert(58%) sepia(47%) saturate(1%) hue-rotate(357deg) brightness(93%) contrast(101%)",
          //                   }}
          //                   onClick={this.handleCross}
          //                 />
          //               </div>
          //               : ""}
          //           </div>
          //           <button
          //             className="button_container"
          //             onClick={this.handleNewsletterData}
          //             disabled={!this.state.email}
          //           >
          //             {locale.sendBTN}
          //           </button>
          //         </div>
          //         {this.state[EMAIL] == 0 || this.state[EMAIL] == 2 ? (
          //           <p className="errMessage">Enter Valid Email</p>
          //         ) : (
          //           ""
          //         )}
          //         {this.state.errMsg ? (
          //           <p className="errMessage">{this.state.errMsg}</p>
          //         ) : (
          //           ""
          //         )}
          //       </div>
          //       <div className="col-12 pt-2">
          //         <div className="d-flex align-items-center">
          //           <img src={PhoneIconM} width="22px" height="22px" />
          //           <p className="text_wrapper m-0">
          //             For any help you may call us at <br />+97144234666, +97143679009
          //           </p>
          //         </div>
          //       </div>
          //     </div>
          //   </div>

          //   {/* Copyright Module */}
          //   <div className="row m-0 bottomfooterbg">
          //     <div className="col-12">
          //       <p className="mb-0 text-center py-3" style={{ color: "white" }}>
          //         {FooterData?.homepage?.copyRight?.en}
          //       </p>
          //     </div>
          //   </div>
          // </Wrapper>
        ) : (
          <Wrapper>
            {/* Icon Module */}
            <div
              className="col-12"
              style={{ padding: "20px 25px", background: "#2F2F2F" }}
            >
              <div className="row m-0">
                <div className="col-4 pl-0 d-flex justify-content-start">
                  <div className="col-12 p-0 d-flex justify-content-between flex-column">
                    <div className="d-flex align-items-center pn-2">
                      <img
                        src={Footer_Email}
                        width="22px"
                        height="22px"
                        loading="lazy"
                        alt=""
                      />
                      <p className="text_wrapper m-0">
                        {locale?.GetSpecialDiscountsInYourInbox}
                      </p>
                    </div>
                    <div className="d-flex align-items-center">
                      <div className="d-flex align-items-center position-relative" style={{ width: "70%" }}>
                        {/* <TextField
                          id="newsleteremail"
                          label="Your Email"
                          className={`emailInput ${classes.textField}`}
                          type="email"
                          name="email"
                          autoComplete="email"
                          style={{ width: "100%" }}
                          onChange={this.handleChange("email")}
                          value={this.state.isEmail}
                        /> */}
                        <div className="mt-3"   style={{width:"100%"}}>
                          <label className="input-label pb-0 mb-0"   style={{width:"100%"}} >
                            <input
                              className="input-style mb-0"
                              placeholder=" "
                              id="newsleteremail"
                              label="Your Email"
                              type="email"
                              name="email"
                              autoComplete="email"
                              onChange={this.handleChange("email")}
                              value={this.state.isEmail}
                              style={{width:"100%"}} />
                            <span className="span-style">{locale?.YourEmail}</span>
                          </label>
                        </div>
                        {this.state.isEmail ?
                          <div className="Cross_image clearEmail">
                            <img src={CROSS}
                              alt=""
                              width="11px"
                              style={{
                                filter:
                                  "invert(58%) sepia(47%) saturate(1%) hue-rotate(357deg) brightness(93%) contrast(101%)",
                              }}
                              onClick={this.handleCross}
                            />
                          </div>
                          : ""}
                      </div>
                      <button
                        className="web_button_section ml-2"
                        onClick={this.handleNewsletterData}
                        disabled={!this.state.email}
                      >
                        {locale?.sendBTN}
                      </button>
                    </div>
                    {this.state[EMAIL] == 0 || this.state[EMAIL] == 2 ? (
                      <p className="errMessage">Enter Valid Email</p>
                    ) : (
                      ""
                    )}
                    {this.state.errMsg ? (
                      <p className="errMessage">{this.state.errMsg}</p>
                    ) : (
                      ""
                    )}
                  </div>
                </div>
                <div className="col-4 d-flex justify-content-center">
                  <div>
                    <div className="d-flex align-items-center">
                      <img
                        src={Footer_Mobile}
                        width="22px"
                        height="22px"
                        loading="lazy"
                        alt=""
                      />
                      <p className="text_wrapper m-0">
                      {locale?.Download} DON<span className="rifa_color">RIFA</span>  {locale?.onyourmobiledevice}
                      </p>
                    </div>
                    <div className="d-flex pt-3">
                      {FooterData?.homepage?.androidAppLink?.trim() && <a
                        target="_blank"
                        href={FooterData?.homepage?.iosAppLink}
                      >
                        <img
                          src={AppleStoreM}
                          className="webAppIconClass"
                          loading="lazy"
                          alt="goole-play"
                        />
                      </a>}
                      { FooterData?.homepage?.iosAppLink?.trim() && <a
                        target="_blank"
                        href={FooterData?.homepage?.androidAppLink}
                      >
                        <img
                          src={GooglePlayM}
                          className="webAppIconClass ml-2"
                          loading="lazy"
                          alt="applestore"
                        />
                      </a>}
                    </div>
                  </div>
                </div>
                <div className="col-4 pl-4 pr-0 d-flex justify-content-end">
                  <div>
                    {/* <div className="d-flex align-items-center">
                      <img
                        src={Footer_Phone}
                        width="22px"
                        height="22px"
                        loading="lazy"
                      />
                      <p className="text_wrapper m-0">
                        {locale?.Foranyhelp} <br />1800-000-0000
                      </p>
                    </div> */}
                    <div className="d-flex align-items-center">
                        <img
                        src={Footer_Phone}
                        width="22px"
                        height="22px"
                        loading="lazy"
                        alt=""
                      />
                      <p className="text_wrapper m-0">
                        {locale?.WhatsAppUs} <br /> 
                        <a href="https://wa.me/message/3W4K2DPCDJV3C1" target="_blank">WhatsApp +1 (787) 302-3322</a>
                      </p>
                    </div>
                    <p className="mt-3 text_wrapper mb-0 pl-0">
                      ({locale?.LiveUpdate})
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Subscribe Module */}
            {/* <Subscribe newEcom={newEcom} /> */}

            {/* SubFooter Module */}
            <div className="container-fluid p-0">
              <div className="col-12 col-md-12 col-lg-12 col-xl-12 px-md-0">
                <div className="row FooterBody py-5 py-md-4 py-lg-4 py-xl-5">
                  <div className="col-lg-4 col-md-5 footerDescription">
                    <div>
                      <img
                        src={website_footer_logo}
                        className="footerLogo"
                        alt="website-logo"
                        onClick={() => this.handleLogoRoute(window)}
                        loading="lazy"
                      ></img>
                      <p className="footer_chance  py-3 py-md-3 py-lg-3 py-xl-3 m-0" dangerouslySetInnerHTML={{ __html: FooterData?.homepage?.about }} />
                    </div>
                  </div>
                  <div className="col-lg-2 col-md-3 pl-5">
                    <h1>{APP_NAME}</h1>
                    <ul className="list-unstyled">
                      <li>
                        <a href="/about">{locale?.About}</a>
                      </li>
                      <li>
                        <a href="/blogs">{locale?.Blogs}</a>
                      </li>
                      <li>
                        <a href="/contact">{locale?.Contact}</a>
                      </li>
                      <li>
                        <a href="/Raffles-Rules">{locale?.Rule}</a>
                      </li>
                      {/* <li>
                        <a href="/join-as-seller">Join as a seller</a>
                      </li> */}
                      {/* <li>
                        <a href="/join-as-driver">Join as a Driver</a>
                      </li> */}
                    </ul>
                  </div>
                  <div className="col-lg-2 col-md-3 p-md-0">
                    <h4>{locale?.QuickLinks}</h4>
                    <ul className="list-unstyled">
                      <li>
                        <a href="/customer-service/static/pages/orders">
                          {locale?.OrderShipping}
                        </a>
                      </li>
                      <li>
                        <a href="/customer-service/static/pages/payment-and-site-security">
                          {locale?.PaymentPricing}
                        </a>
                      </li>
                      <li>
                        <a href="/customer-service/static/pages/returns-and-refund">
                         {locale?.ReturnsRefunds}
                        </a>
                      </li>
                      <li>
                        <a href="/customer-service/static/pages/FAQ">{locale?.FAQs}</a>
                      </li>
                      <li>
                        <a href="/customer-service/static/pages/Privacy-Policy">
                          {locale?.PrivacyPolicy}
                        </a>
                      </li>
                      <li>
                        <a href="/customer-service/static/pages/Terms-Conditions">
                          {locale?.TermsCondition}
                        </a>
                      </li>
                    </ul>
                  </div>

                  <div className="col-lg-4 col-md-3 p-0">
                    {/* <h4 ref={this.myRef} style={{ textTransform: "uppercase" }}>
                      <span>{locale?.CURRENCY}</span>
                      <span className="pl-1 cursor-pointer">
                        <img 
                          src={INFOICON} 
                          width={"auto"} 
                          height={"15px"} 
                          loading="lazy"
                          onClick={()=>this.handlInfoMenu(!this.state.isInfoCurrency)}
                        
                        />
                      </span>
                      {this.state.isInfoCurrency && (
                        <div className="InfoCurrency p-3">
                          <div className="pb-2 popoverTitle">{locale?.Disclaimer}</div>
                          <div className="popoverDetail">
                           {locale?.CurrncyMsg}
                          </div>
                        </div>
                      )}
                    </h4> */}
                    {/* <li className="mr-2 lang_supportmain" ref={this.newRef} >
                      {true ? (
                        <div className="lngBtnSec">
                          <div className="dropdown">
                            <button
                              type="button"
                              onClick={this.handleLangDrawer.bind(this, "Lang")}
                              className={`btn btn-default langBtn ${this.state.isLoad ? `dropdown-toggleUp` : `dropdown-toggle`}`}
                            >
                              <span>
                                <span className="lang_font">
                                  {getCookie(
                                    "currencyCode" || DEFAULT_CURRENCY
                                  ) || "USD"}
                                </span>
                              </span>
                            </button>

                            {this.state.isLoad ? (
                              <div className="langaugeModel">
                                <CurrencySelector />
                              </div>
                            ) : null}
                          </div>
                        </div>
                      ) : (
                        ""
                      )}
                    </li> */}

                    <div className="pt-2">
                      {/* <img
                        src={CDN_IMAGE + "card-1.svg"}
                        width={"auto"}
                        height={"30px"}
                        style={{ paddingRight: "10px", paddingTop: "10px" }}
                      />
                      <img
                        src={CDN_IMAGE + "card-2.svg"}
                        width={"auto"}
                        height={"30px"}
                        style={{ paddingRight: "10px", paddingTop: "10px" }}
                      />
                      <img
                        src={CDN_IMAGE + "card-3.svg"}
                        width={"auto"}
                        height={"30px"}
                        style={{ paddingRight: "10px", paddingTop: "10px" }}
                      /> */}
                      <img
                        src={CDN_IMAGE + "card-4.svg"}
                        width={"auto"}
                        height={"30px"}
                        style={{ paddingRight: "10px", paddingTop: "10px" }}
                        loading="lazy"
                        alt=""
                      />
                      <img
                        src={CDN_IMAGE + "card-6.svg"}
                        width={"auto"}
                        height={"30px"}
                        style={{ paddingRight: "10px", paddingTop: "10px" }}
                        loading="lazy"
                        alt=""
                      />
                      <img
                        src={CDN_IMAGE + "card-7.svg"}
                        width={"auto"}
                        height={"30px"}
                        style={{ paddingRight: "10px", paddingTop: "10px" }}
                        loading="lazy"
                        alt=""
                      />
                      <img
                        src={CDN_IMAGE + "card-8.svg"}
                        width={"auto"}
                        height={"30px"}
                        style={{ paddingRight: "10px", paddingTop: "10px" }}
                        loading="lazy"
                        alt=""
                      />
                      <img
                        src={Mastercard}
                        width={"auto"}
                        height={"30px"}
                        style={{ paddingRight: "10px", paddingTop: "10px" }}
                        loading="lazy"
                        alt=""
                      />
                      {/* <img
                        src={CARD11}
                        width={"auto"}
                        height={"30px"}
                        style={{ paddingRight: "10px", paddingTop: "10px" }}
                      />
                      <img
                        src={CARD10}
                        width={"auto"}
                        height={"30px"}
                        style={{ paddingRight: "10px", paddingTop: "10px" }}
                      /> */}
                    </div>

                    <h4 className="pt-4">{locale?.FollowUSon}</h4>
                    <div className="pt-2">
                      <ul className="list-unstyled d-flex m-0">
                        {FooterData?.homepage?.facebookIcon && FooterData?.homepage?.facebookLink && <li className="SocialLogo facebook_logo">
                          <a
                            href={
                              FooterData &&
                              FooterData?.homepage &&
                              FooterData?.homepage?.facebookLink
                            }
                            target="_blank"
                          >
                            {FooterData &&
                            FooterData?.homepage &&
                            FooterData?.homepage?.facebookIcon ? (
                              <img
                                src={
                                  (FooterData &&
                                    FooterData?.homepage &&
                                    FooterData?.homepage?.facebookIcon) ||
                                  Facebook_icon
                                }
                                className="socialIcons"
                                alt="socialIcons-facebookIcon"
                                loading="lazy"
                              />
                            ) : (
                              <i className="fab fa-facebook-square"></i>
                            )}
                          </a>
                        </li>}
                        {FooterData?.homepage?.instagramIcon && FooterData?.homepage?.instagramLink && <li className="SocialLogo facebook_logo">
                          <a
                            href={
                              FooterData &&
                              FooterData?.homepage &&
                              FooterData?.homepage?.instagramLink
                            }
                            target="_blank"
                          >
                            {FooterData &&
                            FooterData?.homepage &&
                            FooterData?.homepage?.instagramIcon ? (
                              <img
                                src={
                                  (FooterData &&
                                    FooterData?.homepage &&
                                    FooterData?.homepage?.instagramIcon) ||
                                  Facebook_icon
                                }
                                className="socialIcons"
                                alt="socialIcons-instagramIcon"
                                loading="lazy"
                              />
                            ) : (
                              <i className="fab fa-facebook-square"></i>
                            )}
                          </a>
                        </li>}
                        {FooterData?.homepage?.linkedInIcon && FooterData?.homepage?.linkedInLink && <li className="SocialLogo google_logo">
                          <a
                            href={
                              FooterData &&
                              FooterData?.homepage &&
                              FooterData?.homepage?.linkedInLink
                            }
                            target="_blank"
                          >
                            {FooterData &&
                            FooterData?.homepage &&
                            FooterData?.homepage?.linkedInIcon ? (
                              <img
                                src={
                                  (FooterData &&
                                    FooterData?.homepage &&
                                    FooterData?.homepage?.linkedInIcon) ||
                                  Linkedin_icon
                                }
                                className="socialIcons"
                                alt="socialIcons-linkedInIcon"
                                loading="lazy"
                              />
                            ) : (
                              <i className="fab fa-linkedin"></i>
                            )}
                          </a>
                        </li>}
                        {FooterData?.homepage?.twitterIcon && FooterData?.homepage?.twitterLink && <li className="SocialLogo google_logo">
                          <a
                            href={
                              FooterData &&
                              FooterData?.homepage &&
                              FooterData?.homepage?.twitterLink
                            }
                            target="_blank"
                          >
                            {FooterData &&
                            FooterData?.homepage &&
                            FooterData?.homepage?.twitterIcon ? (
                              <img
                                src={
                                  (FooterData &&
                                    FooterData?.homepage &&
                                    FooterData?.homepage?.twitterIcon) ||
                                  Instagram_icon
                                }
                                className="socialIcons"
                                alt="socialIcons-twitterIcon"
                                loading="lazy"
                              />
                            ) : (
                              <i className="fab fa-instagram"></i>
                            )}
                          </a>
                        </li>}
                        {FooterData?.homepage?.youtubeIcon && FooterData?.homepage?.youtubeLink && <li className="SocialLogo google_logo">
                          <a
                            href={
                              FooterData &&
                              FooterData?.homepage &&
                              FooterData?.homepage?.youtubeLink
                            }
                            target="_blank"
                          >
                            {FooterData &&
                            FooterData?.homepage &&
                            FooterData?.homepage?.youtubeIcon ? (
                              <img
                                src={
                                  (FooterData &&
                                    FooterData?.homepage &&
                                    FooterData?.homepage?.youtubeIcon) ||
                                  Twitter_icon
                                }
                                className="socialIcons"
                                alt="socialIcons-youtubeIcon"
                                loading="lazy"
                              />
                            ) : (
                              <i
                                className="fab fa-twitter"
                                style={{ fontSize: "23px" }}
                              ></i>
                            )}
                          </a>
                        </li>}
                      </ul>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            {/* Three Icon */}
            {/* <div className="container-fluid p-0">
              <div className="col-12" style={{ padding: "10px 30px" }}>
                <div className="row">
                  <div className="col-4 pl-0">
                    <div className="d-flex align-items-center justify-content-start">
                      <img
                        src={BRANDS_100}
                        width="90px"
                        height="90px"
                      />
                      <div className="">
                        <h5
                          className="m-0 subFooterTitles"
                        >
                         STORES ONLINE
                        </h5>
                        <p className="m-0 subFooter_SubTitles">
                        100+ DOM stores are now online 
                        </p>
                      </div>
                    </div>
                  </div>
                  <div className="col-4 pl-0">
                    <div className="d-flex align-items-center justify-content-center">
                      <img
                        src={SecondIcon}
                        width="90px"
                        height="90px"
                      />
                      <div className="">
                        <h5
                          className="m-0 subFooterTitles"
                        >
                          RELIABLE SHIPPING
                        </h5>
                        <p className="m-0 subFooter_SubTitles">
                        Express shipping from the mall to your doorstep
                        </p>
                      </div>
                    </div>
                  </div>
                  <div className="col-4 pl-0">
                    <div className="d-flex align-items-center justify-content-end">
                      <img
                        src={RELIABLE_SHIPPING}
                        width="90px"
                        height="90px"
                      />
                      <div className="">
                        <h5
                          className="m-0 subFooterTitles"
                        >
                          GENUINE PRODUCTS
                        </h5>
                        <p className="m-0 subFooter_SubTitles">
                        100% genuine products sourced from top global brands 
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div> */}

            {/* Copyright Module */}
            <div className="row bottomfooterbg">
              <div className="col-12">
                <p className="mb-0 text-center py-3" style={{ color: "white",  }}>
                  {FooterData?.homepage?.copyRight}
                </p>
              </div>
            </div>

          </Wrapper>
        )}

        {/* Email Dialog */}
        {this.state.emailvH &&
        <Model open={this.state.emailvH} onClose={this.handleCloseSubscribe} >
          <div className="Chart_cotainer">
            <div className="col-12 text-center py-3">
              <h5 className="sucess_text">
                {locale?.ThankYouMsg}
              </h5>
              <button
                onClick={this.handleCloseSubscribe}
                className="email_close"
              >
                {locale?.CLOSE_BTN}
              </button>
            </div>
          </div>
        </Model>
        }

        {/* Login Model */}
        <Authmodals onRef={(ref) => (this.AuthRef = ref)} />

        <style>{`
          .input-label {
            position:relative;
            display:inline-block;
            width:100%;
          }
          input:-webkit-autofill,
            input:-webkit-autofill:hover, 
            input:-webkit-autofill:focus, 
            input:-webkit-autofill:active{
              -webkit-box-shadow:none !important;
              -webkit-text-fill-color: ${THEME_COLOR} !important;
              border: none !important;
                
            } 
            
          .span-style {
            pointer-events: none;
            position:absolute;
            left:0;
            bottom:10%;
            transition: 0.2s;
            transition-timing-function: ease;
            transition-timing-function: cubic-bezier(0.25, 0.1, 0.25, 1);
            font-size:16px;
            color:${WHITE_COLOR};
            // opacity:0.6;
          }
          .rifa_color{
            color:#EFCE60;
          }

          .input-style {
            background-color:transparent !important;
            border:none;
            border-bottom: 1px solid #FFFFFF;
            font-size:20px;
          }
        
          .input-style:focus{
            border-bottom: 1px solid #FFFFFF !important;  
            color:${THEME_COLOR} !important;           
          }
          .input-style:hover{
            border-bottom: 1px solid #FFFFFF;
          }        
        
          .input-style:-webkit-autofill,.input-style:-webkit-autofill:focus {
            transition: background-color 600000s 0s;
          }

          .input-style:focus + .span-style, .input-style:not(:placeholder-shown) + .span-style {
            opacity:1;
            transform: scale(0.75) translateY(-120%) translateX(-15px);
            color: ${THEME_COLOR} !important;
            font-weight:600;                   

          }
          // input:-internal-autofill-selected {
          //   background-image: none !important;
          // }
          .webAppIconClass{
            width: 9.8vw; 
          }
          .footerLogo{
            width: 10vw;
          }
          .subFooterTitles{
            font-size: 18px;
            //font-weight: 700;
            text-transform: uppercase;
          }
          .subFooter_SubTitles{
            color: #777783;
            // font-size: 0.82vw;
          }
          .email_close {
            border: 1px solid ${THEME_COLOR};
            background: #fff;
            padding: 6px;
            width: 35%;
            color: ${THEME_COLOR};
            margin-top: 10px;
            // font-weight: 500;
          }

          .border-theme {
            border: 1px solid ${THEME_COLOR};
          }
          .sucess_text {
            font-size: 17px;
            font-weight: 400;
          }
          .errMessage {
            color: ${RED_COLOR};
            margin: 0 0 0 5px;
            font-size: 12px;
          }
          .facebook_logo > a > i:hover {
            color: #4267b2;
          }

          .google_logo > a > i:hover {
            color: red !important;
          }

          .InfoCurrency {
            position: absolute;
            background: white;
            width: 245px;
            top: 30px;
            border-radius: 6px;
            z-index: 999;
            box-shadow: 0 2px 5px rgb(0 0 0 / 20%);
          }

          .popoverTitle {
            text-transform: capitalize;
          }

          .popoverDetail {
            text-transform: capitalize;
            font-weight: 100;
            font-size: 12px;
          }

          .langBtn {
            background-color: transparent;
            width: fit-content;
            color: rgb(51, 51, 51);
            font-size: 0.88vw !important;
            border-radius: 12px !important;
            padding: 0px !important;
            display: flex;
            align-items: center;
            box-shadow:none;
          }
          .btn:focus {
            box-shadow: none !important;
          }
          .list-unstyled {
            cursor: pointer;
          }
          .lang_font {
            // font-weight: 500;
            font-size: 13px;
            padding-left: 0px;
          }

          :global(.emailInputMobile .MuiInputBase-input){
            padding-right: 30px;
          }
          :global(.emailInput .MuiInputBase-input){
            padding-right: 30px;
            // font-size: 0.99vw;
          }
          :global(.emailInput .MuiFormLabel-root){
            padding-right: 30px;
            // font-size: 0.99vw;
          }

          .clearEmail{
            position: absolute;
            right: 10px;
            bottom: 8px;
            cursor: pointer;
          }

          .FooterBody {
            background: #F6CD46;
            margin: 0 auto;
          }
          .FooterBody h1 {
            text-transform: uppercase;
            font-size: 15px;
            color: rgb(0, 0, 0);
            -webkit-box-align: center;
            align-items: center;
            -webkit-box-pack: center;
            justify-content: center;
            margin: 0px auto 10px;
            font-family: clanpro-medium;
          }
          .lngBtnSec {
            position: relative;
          }   
          .langaugeModel {
            position: absolute;
            background: white;
            width: 245px;
            top: 27px;
            z-index: 1;
          }
          .FooterBody h4 {
            text-transform: uppercase;
            font-size: 15px;
            // //font-weight: 700;
            color: rgb(0, 0, 0);
            -webkit-box-align: center;
            align-items: center;
            -webkit-box-pack: center;
            justify-content: center;
            margin: 0px auto 10px;
            // //font-family: sans-serif;
            font-family: clanpro-medium;
          }
          .button_container {
            background: none;
            border: 1px solid #000;
            color: #000;
            text-transform: uppercase;
            padding: 4px 15px;          
            margin-bottom: 6px;
            align-self: flex-end;
            border-radius: 24px;
          }
          .web_button_section{
            // font-size:0.79vw; 
            background: none;
            border: 1px solid ${THEME_COLOR};
            color: #FFFFFF;
            text-transform: uppercase;
            padding: 4px 15px;
            margin-top: auto;
            margin-right: auto;
            // margin-left: auto;
            border-radius: 24px;
          }
          .FooterBody li {
            display: block;
            padding: 4px 0;
            // font-weight: 100;
            text-transform: initial;
          }
          :global(.MuiInput-underline:after) {
            border-bottom: 2px solid ${THEME_COLOR} !important;
          }
          :global(.Mui-focused) {
            color: ${THEME_COLOR} !important;
          }
          .FooterBody li a {
            color: #262626;
            font-family: ${FONT_FAMILY_LIGHT};
            text-decoration: none;
            font-size: 13px;
            // font-weight: 400 !important;
          }
          :global(.FooterBody li a:hover) {
            color: ${THEME_COLOR};
            // font-weight: 600!important;
          }

          .dropdown-toggleUp::after {
            display: inline-block;
            margin-left: 0.255em;
            vertical-align: 0.255em;
            content: "";
            border-top: 0;
            border-right: 0.3em solid transparent;
            border-bottom: 0.3em solid;
            border-left: 0.3em solid transparent;
          }

          .FooterBody p {
            font-size: 13px;
            max-width: 350px;
            text-transform: initial;
            color: #262626;
            font-family: ${FONT_FAMILY_LIGHT};
          }
          .text_wrapper {
            color: #FFFFFF;
            font-size: 13px!important;
            padding-left: 10px;
            font-family: ${FONT_FAMILY_LIGHT};
          }
          .footerDescription {
            padding-left: 38px;
            font-size: .856vw!important;
          }

          @media screen and (max-width: 1025px) {
            .footerDescription {
              padding-left: 25px;
            }
          }

          .SocialLogo {
            margin-right: 10px;
            cursor: pointer;
          }
          .SocialLogo > a > i:hover {
            color: ${THEME_COLOR};
          }
          .SocialLogo > a > i {
            font-size: 27px;
            transform: scale(1);
            -webkit-transition: all 0.6s ease-in-out;
            transition: all 0.6s ease-in-out;
            margin-right: 5px;
            color: rgb(186 186 186);
          }

          .SocialLogo > img:hover {
            font-size: 20px;
            transform: scale(1.08);
          }
          .our_services {
            color: rgb(159, 170, 183);
            font-size: 13px;
            // font-weight: 500;
          }
          .our_services i {
            font-size: 9px;
            color: #474747;
            opacity: 0.8;
          }

          .footer {
            padding: 10px;
            border-top: 1px solid #eeeeee;
            border-bottom: 1px solid #eeeeee;
            margin-bottom: 0;
          }

          .footer .sectionHeader {
            text-align: left;
            margin-bottom: 25px;
            padding-left: 4px;
          }

          .socialIcons{
            width: 3vw;
          }

          .footer .mainSectionsRow .list-group-item {
            border: none;
            padding: 4px;
            text-align: left;
          }

          .footer .mainSectionsRow .list-group-item a {
            color: #161616;
            font-size: 0.88vw;
          }

          .footer .leftSection {
            border-right: 1px solid #eee;
            min-height: 200px;
          }

          .footer .centerSection {
            border-right: 1px solid #eee;
            min-height: 200px;
          }

          .footer .rightSection {
            min-height: 200px;
          }

          .footer .appIconsContainer {
            flex-direction: row;
          }

          .footer .mainSectionsRow .list-group-item {
            border: none;
            padding: 4px;
            text-align: left;
          }

          .list-group-item {
            background-color: transparent !important;
            border: none !important;
          }

          .footer .appIconsContainer {
            flex-direction: row;
          }

          .footer .socialMediaPart li a i {
            font-size: 24px;
            margin-right: 6px;
          }

          .footer .socialMediaPart .fa-facebook-official:hover {
            color: #4267b2;
          }

          .footer .socialMediaPart .fa-twitter-square:hover {
            color: #1da1f2;
          }

          .footer .socialMediaPart .fa-instagram:hover {
            color: #f8ba1a;
          }

          .footer .socialMediaPart .fa-linkedin-square:hover {
            color: #0077b5;
          }

          .clock {
            font-size: 13px;
          }

          .linkHeading {
            color: #000000;
            font-size: 13px;
            margin-bottom: 15px;
          }

          .container {
            /* max-width: 1080px; */
            max-width: 1200px;
            position: relative;
          }
          .bottomfooterbg {
            background-color: #2F2F2F;
          }

          @media (min-width: 992px) and (max-width: 1199.98px) {
            .container {
              /* max-width: 860px; */
              max-width: 100%;
            }
          }

          @media (min-width: 576px) and (max-width: 991.98px) {
            .container {
              max-width: 860px;
            }          
          }
          @media (max-width:600px) {
            .span-style{
              font-size:16px !important;
            }
            .input-style:focus{
              border-bottom: 2px solid ${THEME_COLOR} !important;           
            }
            .input-style{
              font-weight:200;
              font-size:16px !important;
            }

            @media (min-width: 600px) and (max-width: 991.98px) {
              .span-style{
                font-size:16px !important;
              }
              .input-style:focus{
                border-bottom: 2px solid ${THEME_COLOR} !important;           
              }
              .input-style{
                font-weight:200;
                font-size:16px !important;
              }         
            }
          }
          
        `}</style>
      </div>
    );
  }
}

const mapStateToProps = (state) => {
  return {
    cities: state.cities,
    homePageSEO: state.homePageSEO,
    locale: state.locale,
    selectedLang: state.selectedLang,
  };
};


export default connect(mapStateToProps, null)(SubFooter);
// export default connect(mapStateToProps, null)(withStyles(styles)(SubFooter));
