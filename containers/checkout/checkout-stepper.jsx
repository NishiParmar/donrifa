import React from "react";
import _JSXStyle from "styled-jsx/style";
import { connect } from "react-redux";
import Router from "next/router";

// Scss
// import "../../public/scss/signupmodel.scss";

// Content Components
import Context from "../../context/context";
import Wrapper from "../../hoc/wrapper";

// Re-usable Component
import Button from "../../components/button/button";
import MainDrawer from "../../components/Drawer/Drawer";

// Config
import { GREY_VARIANT_1, FONT_FAMILY, THEME_COLOR, WHITE_COLOR, GREY_VARIANT_3 } from "../../lib/config";

// Material-UI Components
import { withStyles } from "@material-ui/core/styles";
import Stepper from "@material-ui/core/Stepper";
import Step from "@material-ui/core/Step";
import StepLabel from "@material-ui/core/StepLabel";
import StepContent from "@material-ui/core/StepContent";
import StepConnector from "@material-ui/core/StepConnector";
// import Button from "@material-ui/core/Button";
import Typography from "@material-ui/core/Typography";

// imported Components
import CheckoutAddress from "./checkout-address";
import { getAddress, deleteddress } from "../../services/address";
import Authmodals from "../../containers/authmodals/index";
import { isUserLoggedIn } from "../../lib/user-actions/isUserLoggedIn";
import CircularProgressButton from "../../components/loader/progress-loader";
import ActualStepper from "./actual-stepper";
import AddCart from "./addcart";

// Action Components
import { postOrder } from "../../services/order";
import { getCookie } from "../../lib/session";
import { getMyIP } from "../../lib/platform/user-platform-data";
import ActionResponseCheckout from "../../containers/action-loaders/action-loader-checkout";
import { logOut } from "../../lib/user-actions/logout-user";
import { SHOW_SNACKBAR } from "../../redux/actions/actionTypes";

const styles = (theme) => ({
  root: {
    width: "100%",
  },
  button: {
    marginTop: theme.spacing.unit,
    marginRight: theme.spacing.unit,
  },
  actionsContainer: {
    marginBottom: theme.spacing(2),
  },
  resetContainer: {
    padding: theme.spacing(3),
  },
  rootselect: {
    display: "flex",
    flexWrap: "wrap",
  },
  formControl: {
    margin: 0,
    minWidth: 67,
  },
  selectEmpty: {
    marginTop: 0,
    border: "1px solid",
    textAlign: "center",
    height: "25px",
    borderRadius: "4px",
  },
});

const ColorlibConnector = withStyles({
  alternativeLabel: {
    top: 22,
  },
  active: {
    "& $line": {
      backgroundImage: "linear-gradient( 95deg,rgb(242,113,33) 0%,rgb(233,64,87) 50%,rgb(138,35,135) 100%)",
    },
  },
  completed: {
    "& $line": {
      backgroundImage: "linear-gradient( 95deg,rgb(242,113,33) 0%,rgb(233,64,87) 50%,rgb(138,35,135) 100%)",
    },
  },
  line: {
    height: 3,
    border: 0,
    backgroundColor: "#eaeaf0",
    borderRadius: 1,
  },
})(StepConnector);

function getSteps(
  lang,
  UserData,
  handleBack,
  handleUserAddressstepper,
  UserProfile,
  handleNextaddress,
  activeStep,
  Selecteduseraddress,
  DeliveryAddress,
  handleAddressBack,
  handleLoginBack,
  openaddressdrawer,
  FinalSelectedAddress,
  handleAddressBackStepper
) {
  return [
    <div className="m-0 row cmn_cursor align-items-center position-relative stepCustomLable">
      <div onClick={handleLoginBack} className="pl-1 col-3">
        {"Login Or SignUp"}
        {/* {name ? "Logged in as " + UserData && UserData.firstName + UserData && UserData.mobile : "Login/SignUp"} */}
      </div>
      {isUserLoggedIn() ? (
        UserData ? (
          <div className="col-9 pr-2 text-right">
            <button className="cmn_addbtncheck" onClick={handleUserAddressstepper}>
              Change
            </button>
          </div>
        ) : (
          ""
        )
      ) : (
        ""
      )}
      {UserProfile ? (
        activeStep == 0 ? (
          <div className="login_head">
            <div className="mt-3">
              <span className="cmn_checkcolor mr-2">Name:</span>
              <span style={{ textTransform: "capitalize" }}>{UserData && UserData.name}</span>
            </div>
            <div className="mb-3">
              <span className="cmn_checkcolor mr-2">Phone:</span>
              <span>{UserData && UserData.mobile}</span>
            </div>
          </div>
        ) : (
          <div className="delivery_check pl-1">
            <span className="cmn_checkcolor mr-1">{UserData && UserData.name} </span>
            <span>{UserData && UserData.mobile}</span>
          </div>
        )
      ) : (
        <div className="delivery_check pl-1">
          <span className="cmn_checkcolor mr-1">{UserData && UserData.name} </span>
          <span>{UserData && UserData.mobile}</span>
        </div>
      )}
    </div>,
    <div className="m-0 row cmn_cursor align-items-center position-relative stepCustomLable">
      {Selecteduseraddress ? (
        <div className="m-0 row address_show">
          <p className="m-0" style={{ fontSize: "13px" }}>
            {DeliveryAddress.addLine1}
          </p>
        </div>
      ) : (
        ""
      )}
      <div onClick={handleAddressBack} className="pl-1 col-3">
        {lang.locale.deliveryaddress}
      </div>
      <div className="text-right pl-0 pr-2 col-9">
        {FinalSelectedAddress ? (
          <button className="cmn_addbtncheck" onClick={handleAddressBackStepper}>
            Change
          </button>
        ) : (
          <p onClick={openaddressdrawer} className="cmn_addresscolor m-0">
            {" "}
            + {lang.locale.addnewaddress}
          </p>
        )}
      </div>
    </div>,
    <div className="cmn_cursor" onClick={handleBack}>
      {lang.locale.payment}
    </div>,
  ];
}

function getStepContent(
  step,
  goToNext,
  opendrawer,
  openeditaddressdrawer,
  UserAddress,
  handleDeleteAddress,
  handleAuthOpen,
  handleOpenCartDrawer,
  loading,
  locale,
  handlePaymentChange,
  CurrentStepper,
  userProfileData,
  handleOrder,
  handleAddress,
  UserProfile,
  handleNextaddress,
  activeStep,
  ChnagedRadioValue
) {
  switch (step) {
    case 0:
      return (
        <div className="pl-0">
          <div className="mt-4 col-12">
            <div className="row align-items-center">
              <div className="p-0 col-6">
                {isUserLoggedIn() ? (
                  userProfileData ? (
                    <div>
                      {UserProfile ? (
                        activeStep == 0 ? (
                          <div className="mt-4">
                            <p className="mb-2 Logout_btn text-left" onClick={logOut}>
                              {/* {locale.selectaddress} */}
                              Logout & Sign in From Another Account
                            </p>
                            <button className="nextLogin_checkout" onClick={goToNext}>
                              {locale.countinue}
                            </button>
                          </div>
                        ) : (
                          ""
                        )
                      ) : (
                        <div>
                          <p className="mb-2 Logout_btn text-left" onClick={logOut}>
                            {/* {locale.selectaddress} */}
                            Logout & Sign in From Another Account
                          </p>
                          <button className="nextLogin_checkout" onClick={goToNext}>
                            {locale.countinue}
                          </button>
                        </div>
                      )}
                    </div>
                  ) : (
                    ""
                  )
                ) : (
                  <div>
                    <p className="mb-2 text-left" style={{ fontSize: "15px" }}>
                      {locale.loginsignup}
                    </p>
                    <button className="Login_checkout" onClick={handleAuthOpen}>
                      {locale.countinue}
                    </button>
                  </div>
                )}
              </div>
              <div className="col-7"></div>
            </div>
          </div>
        </div>
      );

    case 1:
      return (
        <div className="pl-0">
          {UserAddress
            ? UserAddress.map((data) => (
                <div className="row pt-4">
                  <div className="col-8">
                    <label className="container">
                      <div className="p-0 col-12">
                        <div className="row align-items-center">
                          <div className="col-auto">
                            <p className="addressTitle">{data.name}</p>
                          </div>
                          <div className="p-0 text-center col-auto">
                            <p className="addressTitle markaddress">{data.taggedAs}</p>
                          </div>
                        </div>
                      </div>
                      <p className="userAddress mt-2 mb-1">{data.addLine1}</p>
                      {data.landmark.length > 0 ? <p className="userAddress m-0">Landmark : {data.landmark}</p> : " "}
                      <p className="userAddress m-0">
                        {locale.Mobile} : {data.mobileNumberCode + data.mobileNumber}
                      </p>
                      <input
                        type="radio"
                        // onClick={ChnagedRadioValue}
                        name="temp1"
                        checked="checked"
                      />
                      <span className="checkmark"></span>
                    </label>
                  </div>
                  <div className="col-4 text-center">
                    <div className="py-2 row justify-content-end">
                      <div className="col-10 text-right">
                        <Button onClick={() => handleAddress(data)} className={"deliverHereBtn"}>
                          {locale.Deliverbtn}
                        </Button>
                      </div>
                      <div className="col-10">
                        <div className="mt-2 row">
                          <div className="col-6 pr-1">
                            <Button className={"deliverHereeditBtn"} onClick={() => openeditaddressdrawer(data)}>
                              {locale.editbtn}
                            </Button>
                          </div>
                          <div className="col-6 pl-1 delete_addressbtn">
                            <CircularProgressButton
                              buttonText={locale.deletebtn}
                              onClick={() => handleDeleteAddress(data)}
                              loading={loading}
                              type={"submit"}
                            />
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              ))
            : " "}
        </div>
      );

    case 2:
      return (
        <div>
          <label className="container" htmlFor="cod">
            <p className="caridtitle">{locale.paydelivery}</p>
            <div className="row">
              <div className="col-12">
                <p className="userAddress mb-1">{locale.serverextra}</p>
              </div>
            </div>
            <div className="pl-0 col-12">
              {/* <Button onClick={goToNext} className={"conformBtn"}> */}
              <Button onClick={handleOrder} className={"conformBtn"}>
                {locale.confirmpay}
              </Button>
            </div>
            <input type="radio" name="temp2" onClick={handlePaymentChange} value="2" id="cod" />
            <span className="checkmark"></span>
          </label>
        </div>
      );

    default:
      return "Unknown step";
  }
}

const getIconData = (index) => {
  switch (index) {
    default:
      return <div className="inactiveSquare"></div>;
  }
};

// Add New  - 0
// Edit - 1

class CheckoutStepper extends React.Component {
  state = {
    activeStep: 0,
    dropdown: false,
    address: false,
    useraddcart: false,
    stepper: false,
    type: 0,
    signUpPayload: {},
    selectedAddress: "",
    loadingMsg: false,
    CurrentStepper: 1,
  };

  componentDidMount() {
    this.setState({
      dropdown: true,
      stepper: true,
    });
    this.handleUserAddress();

    setTimeout(() => {
      const { userProfileData } = this.props;
      userProfileData ? this.setState({ activeStep: 1 }) : "";
    }, 900);
  }

  // Common Next Step Module
  handleNext = () => {
    this.setState((state) => ({
      activeStep: state.activeStep + 1,
    }));
  };

  // Common Back Step Module
  handleBack = () => {
    this.setState((state) => ({
      activeStep: state.activeStep - 1,
    }));
  };

  // to Get Back Signin/SignUp Module
  handleUserAddressstepper = () => {
    this.setState({ activeStep: 1 }, () => {
      this.setState((state) => ({
        activeStep: state.activeStep - 1,
        UserProfile: true,
      }));
    });
  };

  // Login Signin/SignUp Module
  handleLoginBack = () => {
    this.setState((state) => ({
      activeStep: state.activeStep - 1,
      Selecteduseraddress: false,
    }));
  };

  // Address next Module
  handleNextaddress = () => {
    this.setState((state) => ({
      activeStep: state.activeStep + 1,
    }));
  };

  // Address back Module
  handleAddressBack = () => {
    this.setState((state) => ({
      activeStep: state.activeStep - 1,
      Selecteduseraddress: false,
    }));
  };

  // Change Signin/SignUp Module
  handleAddressBackStepper = () => {
    this.setState({ activeStep: 2 }, () => {
      this.setState((state) => ({
        activeStep: state.activeStep - 1,
        UserProfile: true,
        FinalSelectedAddress: false,
        Selecteduseraddress: false,
      }));
    });
  };

  // Fucntion to reset All Stepper
  handleReset = () => {
    this.setState({
      activeStep: 0,
    });
  };

  // Function to open a Model
  handleAuthOpen = () => {
    this.AuthRef.openAuthmodal();
  };

  // Add New Address Drawer Module
  openaddressdrawer = () => {
    // this.handleType(0);
    this.setState({ type: 0 }, () => {
      this.setState({ address: true, selectedAddress:"" });
    });
  };

  // Edit Address Drawer Module
  openeditaddressdrawer = (data) => {
    // this.handleType(1);
    this.setState({ type: 1 }, () => {
      this.setState({
        address: true,
        selectedAddress: data,
      });
    });
  };

  // Function to Delete Address
  handleDeleteAddress = (data) => {
    this.startLoading();

    let deletePayload = {
      _id: data._id,
    };

    deleteddress(deletePayload)
      .then((data) => {
        this.props.dispatch({
          type:SHOW_SNACKBAR,
          data:{
            message: "Address deleted Succesfully.",
          variant: "success",
            timeout: 3000,
            horizontal: "left",
            vertical: "bottom",
            open:true,
          }
        });
        this.handleUserAddress();
        this.stopLoading();
      })
      .catch((err) => {
        this.props.dispatch({
          type:SHOW_SNACKBAR,
          data:{
            message: "Some error ocuured.",
            variant: "warning",
            timeout: 3000,
            horizontal: "left",
            vertical: "bottom",
            open:true,
          }
        });
        
        this.stopLoading();
      });
  };

  // Close Drawer Module
  closeaddressdrawer = () => {
    this.setState({ address: false });
  };

  // Function to get Address
  handleUserAddress = () => {
    getAddress().then((data) => {
      this.setState({ UserAddress: data.data.data }, () => {
      });
    });
  };

  // handleDrawer Type
  handleType = (type) => {
    this.setState({ type: type });
  };

  startLoading = () => {
    this.setState({ loading: true });
  };

  stopLoading = () => {
    this.setState({ loading: false });
  };

  handleOpenCartDrawer = () => {
    this.setState({ useraddcart: true });
  };

  handleCloseCartDrawer = () => {
    this.setState({ useraddcart: false });
  };

  handlePaymentChange = (event) => {
    this.setState({ CurrentStepper: event.target.value }, () => {
    });
  };

  // Used to pass Current Address ID
  handleAddress = (data) => {
    this.setState(
      {
        CurrentSelectedAddressId: data._id,
        Selecteduseraddress: true,
        DeliveryAddress: data,
        FinalSelectedAddress: true,
      },
      () => {
        this.handleNext();
      }
    );
  };

  handleResponseActions = () => {
    this.ActionLoader.dialogClose();
  };

  handleErrResponseActions = () => {
    this.ActionLoader.dialogClose();
  };

  // Order API call
  handleOrder = async () => {
    this.setState(
      {
        successMsg: null,
        actionErrMsg: null,
        loadingMsg: "Placing your order.",
      },
      () => {
        this.ActionLoader.openDialog();
      }
    );

    let myIp = await getMyIP();
    let OrderPayload = {
      cartId: this.props.myCart._id,
      addressId: this.state.CurrentSelectedAddressId,
      paymentType: 2,
      payByWallet: false,
      // coupon: "DemoCoupon",
      discount: this.props.myCart.totalDiscount,
      latitude: getCookie("lat"),
      longitude: getCookie("long"),
      ipAddress: myIp,
      storeType: 2,
      extraNote: this.props.deliveryNote,
    };

    postOrder(OrderPayload)
      .then((data) => {
        this.setState({
          successMsg: "Your order has been placed successfully.",
          actionErrMsg: null,
          loadingMsg: null,
        });
        Router.push("/profile/orders");
      })
      .catch((err) => {
        this.throwError(err.response);
      });
  };

  throwError = (errData) => {
    switch (errData ? errData.status : "DEFAULT") {
      case 410:
        this.setState({
          successMsg: null,
          actionErrMsg: errData.data.message,
          loadingMsg: null,
        });
        break;
      case 404:
        this.setState({
          successMsg: null,
          actionErrMsg: "Currently we are not delivering in your area, plz try with some other location.",
          loadingMsg: null,
        });
        break;
      case 400:
        this.setState({
          successMsg: null,
          actionErrMsg: "Add Some Items in your Cart.",
          loadingMsg: null,
        });
        break;
      default:
        if (errData.status === 500)
          this.setState({
            successMsg: null,
            actionErrMsg: "Something went wrong.",
            loadingMsg: null,
          });
        else
          this.setState({
            successMsg: null,
            actionErrMsg: errData.data.message,
            loadingMsg: null,
          });
        break;
    }
  };

  getIconData = (index) => {
    const { activeStep } = this.state;
    switch (index) {
      default:
        return (
          <div className="inactiveSquare" style={{ background: activeStep + 1 == index ? "#444" : "#999" }}>
            {index}
          </div>
        );
    }
  };

  render() {
    const { classes, cartProducts, userProfileData } = this.props;
    const steps = getSteps(
      this.props,
      userProfileData,
      this.handleBack,
      this.handleUserAddressstepper,
      this.state.UserProfile,
      this.handleNextaddress,
      this.state.activeStep,
      this.state.Selecteduseraddress,
      this.state.DeliveryAddress,
      this.handleAddressBack,
      this.handleLoginBack,
      this.openaddressdrawer,
      this.state.FinalSelectedAddress,
      this.handleAddressBackStepper
    );
    const { activeStep, type, loading, CurrentStepper } = this.state;

    const Checkout = (
      <CheckoutAddress
        onClose={this.closeaddressdrawer}
        updateUsernewAddress={this.props.updateUsernewAddress}
        UserAddress={this.state.UserAddress}
        type={type}
        signUpPayload={this.state.signUpPayload}
        handleSignUpData={this.props.handleSignUpData}
        selectedAddress={this.state.selectedAddress}
        handleUserAddress={this.handleUserAddress}
        cartProducts={cartProducts}
      />
    );

    const UserAddCart = (
      <AddCart onClose={this.handleCloseCartDrawer} cartProducts={cartProducts} />
    );

    return (
      <Wrapper>
        <Context.Consumer>
          {(context) => {
            const { locale } = this.props;
            return (
              <Wrapper>
                {/* Body Module */}
                {this.state.stepper ? (
                  <div className={`${classes.root} stepperContainer`}>
                    <ActualStepper handleHide={this.props.handleHide}/>

                    <Authmodals onRef={(ref) => (this.AuthRef = ref)} />

                    {/* Checkout Address Drawer */}
                    <MainDrawer open={this.state.address} onClose={() => this.setState({ address: false })}>
                      {Checkout}
                    </MainDrawer>

                    {/* Add New Cart Drawer */}
                    <MainDrawer open={this.state.useraddcart} onClose={this.handleCloseCartDrawer}>
                      {UserAddCart}
                    </MainDrawer>
                  </div>
                ) : (
                  " "
                )}

                <ActionResponseCheckout
                  onRef={(ref) => (this.ActionLoader = ref)}
                  handleResponseActions={this.handleResponseActions}
                  handleErrResponseActions={this.handleErrResponseActions}
                  loadingMsg={this.state.loadingMsg}
                  actionErrMsg={this.state.actionErrMsg}
                  successMsg={this.state.successMsg}
                  top={65}
                  circleColor="#1ed25f"
                />
              </Wrapper>
            );
          }}
        </Context.Consumer>
        <style jsx>
          {`
            .stepperContainer :global(.MuiPaper-root) {
              background: none !important;
              padding-top: 0 !important;
            }

            .stepperContainer :global(.MuiPaper-root > div:nth-child(3)) {
              min-height: 100px;
            }

            .stepperContainer :global(.MuiStepConnector-line, .MuiStepContent-root) {
              border: none !important;
            }

            .stepperContainer :global(.MuiStep-root.MuiStep-vertical.MuiStep-completed) {
              padding: 15px 25px 40px 25px;
            }

            .stepperContainer :global(.MuiStepConnector-root.MuiStepConnector-vertical.MuiStepConnector-active) {
              margin-left: 0 !important;
            }

            .stepperContainer :global(.MuiStep-root.MuiStep-vertical) {
              background: #fff;
              box-shadow: 0px 1px 6px rgba(0, 0, 0, 0.1);
              padding: 25px;
            }

            .stepperContainer :global(.MuiStepConnector-lineVertical) {
              min-height: 20px !important;
            }

            .stepperContainer :global(.cmn_checkcolor) {
              color: #9c9c9c;
              text-transform: capitalize;
            }

            .stepperContainer :global(.cmn_addresscolor) {
              color: ${THEME_COLOR};
              font-size: 13px;
            }

            .stepperContainer :global(.delivery_check) {
              position: absolute;
              top: 40px;
            }

            .stepperContainer :global(.address_show) {
              position: absolute;
              top: 38px;
              color: rgb(156, 156, 156);
            }

            .stepperContainer :global(.Logout_btn) {
              font-size: 13px;
              // font-weight: 500;
              cursor: pointer;
              color: ${THEME_COLOR};
            }

            .stepperContainer :global(.cmn_addbtncheck) {
              height: 28px;
              border: none;
              padding: 1px 15px;
              border-radius: 1px;
              font-size: 12px;
              // font-weight: 500;
              background: #fff;
              width: 22%;
              color: ${THEME_COLOR};
              border: 1px solid ${THEME_COLOR};
              fontweight: 500;
            }

            .stepperContainer :global(.cmn_cursor) {
              cursor: pointer;
            }

            .stepperContainer :global(.login_head) {
              position: absolute;
              top: 20px;
            }

            .stepperContainer :global(p) {
              font-family: ${FONT_FAMILY};
            }

            .stepperContainer :global(.container) {
              display: block;
              position: relative;
              padding-left: 35px;
              margin-bottom: 15px;
              cursor: pointer;
              font-size: 22px;
              -webkit-user-select: none;
              -moz-user-select: none;
              -ms-user-select: none;
              user-select: none;
            }

            .stepperContainer :global(.container input) {
              position: absolute;
              opacity: 0;
              cursor: pointer;
            }

            .stepperContainer :global(.checkmark) {
              position: absolute;
              top: 3px;
              left: 5px;
              height: 16px;
              width: 16px;
              background-color: #eee;
              border-radius: 50%;
            }

            .stepperContainer :global(.container:hover input ~ .checkmark) {
              background-color: #ccc;
            }

            .stepperContainer :global(.container input:checked ~ .checkmark) {
              background-color: ${THEME_COLOR};
              transition: 0.3s;
            }

            .stepperContainer :global(.checkmark:after) {
              content: "";
              position: absolute;
              display: none;
            }

            .stepperContainer :global(.container input:checked ~ .checkmark:after) {
              display: block;
            }

            .stepperContainer :global(.container .checkmark:after) {
              top: 4px;
              left: 4px;
              width: 8px;
              height: 8px;
              border-radius: 50%;
              background: white;
            }

            .stepperContainer :global(.addressTitle) {
              font-size: 14px;
              // font-weight: 500;
              margin: 0;
              text-transform: capitalize;
              // margin-top: 30px;
            }

            .stepperContainer :global(.caridtitle) {
              font-size: 14px;
              // font-weight: 500;
              margin: 0;
              margin-top: 20px;
            }

            .stepperContainer :global(.markaddress) {
              // position: absolute;
              // left: 11em;
              // top: 1px;
              // bottom: 60px;
              background: #707070;
              opacity: 0.5;
              color: rgb(255, 255, 255);
              padding: 0px 5px;
              font-size: 10px;
              border-radius: 2px;
            }

            .stepperContainer :global(.userAddress) {
              font-size: 12px;
              color: ${GREY_VARIANT_1};
            }

            .stepperContainer :global(.deliverHereBtn) {
              // height: 35px;
              padding: 1px 15px;
              border-radius: 3px;
              font-size: 12px;
              color: ${THEME_COLOR};
              width: 100%;
              border: 1px solid ${THEME_COLOR};
              background: #fff;
              // font-weight: 500;
              min-width: 135px;
              height: 32px;
            }

            .stepperContainer :global(.conformBtn) {
              height: 35px;
              border: none;
              padding: 1px 15px;
              border-radius: 3px;
              font-size: 12px;
              color: #fff;
              background: ${THEME_COLOR};
              width: 30%;
            }

            .stepperContainer :global(.deliverHereeditBtn) {
              height: 30px;
              border: none;
              padding: 1px 15px;
              border-radius: 3px;
              font-size: 12px;
              background: #e8e8ed;
              color: #232323;
              border: none;
              width: 98%;
              opacity: 0.8;
            }

            .stepperContainer :global(.deliverHereBtn:hover) {
              opacity: 1;
              transition: 0.3s;
            }

            .stepperContainer :global(.wallet_balance) {
              font-size: 16px;
              // font-weight: 500;
            }

            .stepperContainer :global(.cart_add) {
              height: 35px;
              border: none;
              padding: 1px 15px;
              font-size: 12px;
              color: #fff;
              background: ${THEME_COLOR};
              width: 115%;
            }

            .stepperContainer :global(.cart_checkoutbtn) {
              height: 30px;
              border: 1px solid rgb(14, 14, 255);
              padding: 1px 15px;
              font-size: 12px;
              color: ${THEME_COLOR};
              background: rgb(255, 255, 255) none repeat scroll 0% 0%;
              width: 115%;
            }

            .stepperContainer :global(.Login_checkout) {
              height: 35px;
              border: none;
              padding: 1px 15px;
              font-size: 15px;
              color: #fff;
              background: ${THEME_COLOR};
              width: 100%;
              // font-weight: 500;
            }

            .stepperContainer :global(.nextLogin_checkout) {
              height: 35px;
              border: none;
              padding: 1px 15px;
              font-size: 15px;
              color: #fff;
              background: ${THEME_COLOR};
              width: 80%;
              // font-weight: 500;
            }

            .stepperContainer :global(.checkout_ad) {
              font-size: 13px;
            }

            .stepperContainer :global(.checkout_ad > i) {
              color: ${THEME_COLOR};
            }

            .stepperContainer :global(.Checkout_header) {
              font-size: 14px;
              color: #979797;
            }

            .stepperContainer :global(.creditcard input) {
              position: initial;
              opacity: initial;
              font-size: initial;
            }

            .stepperContainer :global(.creditcard > div > div) {
              width: 430px;
              font-size: initial;
              border: 1px solid #000 !important;
              padding: 0 10px !important;
              margin-bottom: 10px;
              cursor: auto;
            }

            :global(.inactiveSquare) {
              height: 22px;
              width: 22px;
              background: ${GREY_VARIANT_3};
              color: ${WHITE_COLOR};
              display: flex;
              align-items: center;
              justify-content: center;
              font-size: 12px;
              border-radius: 1px;
            }

            :global(.stepCustomLable) {
              font-family: ${FONT_FAMILY};
            }
          `}
        </style>
      </Wrapper>
    );
  }
}

const mapStateToProps = (state) => {
  return {
    selectedLang: state.selectedLang,
    locale: state.locale,
    userProfileData: state.userProfileData,
    deliveryNote: state.deliveryNote,
  };
};

export default connect(mapStateToProps)(withStyles(styles)(CheckoutStepper));
