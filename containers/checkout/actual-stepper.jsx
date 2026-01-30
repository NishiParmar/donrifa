// Mainn React Components
import React from "react";
import _JSXStyle from "styled-jsx/style";
import { connect } from "react-redux";
import moment from "moment";

// Scss
// import "../../public/scss/signupmodel.scss";

// Content Components
import Context from "../../context/context";
import Wrapper from "../../hoc/wrapper";

// Config
import {
  GREY_VARIANT_1,
  FONT_FAMILY,
  THEME_COLOR,
  WHITE_COLOR,
  GREY_VARIANT_3,
  GREY_VARIANT_7,
  BLACK_COLOR,
  GREY_VARIANT_4,
  REVIEW_CAMERA,
  DELETE_CHECKOUT,
  CHECKOUT_RIGHT,
  CAT_FLOW,
  FILE_UPLOAD_SIZE,
  OUT_OF_STOCK,
} from "../../lib/config";

// Material-UI Components
import { withStyles } from "@material-ui/core/styles";
import Stepper from "@material-ui/core/Stepper";
import Step from "@material-ui/core/Step";
import StepLabel from "@material-ui/core/StepLabel";
import StepContent from "@material-ui/core/StepContent";
import Typography from "@material-ui/core/Typography";
import FormControlLabel from "@material-ui/core/FormControlLabel";
import Checkbox from "@material-ui/core/Checkbox";
import Drawer from "@material-ui/core/Drawer";

// imported Components
import { getAddress, getZones } from "../../services/address";
import { isUserLoggedIn } from "../../lib/user-actions/isUserLoggedIn";
import DeliveryAddressSection from "./step-sections/delivery-address";
import PaymentSections from "./step-sections/payment-section";
import BillingAddressSection from "./step-sections/billing-address";
import ScheduleDelivery from "./step-sections/schedule-delivery";
import {
  isFoodFlow,
  isSuperMarket,
} from "../../lib/flow-manager/flow-detection";
import { getLocalStorage, getCookie, setLocalStorage } from "../../lib/session";
import { getSheduleBookingSlotType } from "../../lib/checkoutDelivery";
import Button from "../../components/button/button";
import CustomSnackbar from "../../components/snackbar/snackbar";
import { countDeliveryFee } from "../../services/cart";
import { logOut } from "../../lib/user-actions/logout-user";
import { getCurrentLocation } from "../../redux/actions/location/location";
import {
  getUserCards,
  deleteCard,
  patchDefaultCard,
  getUserWallet,
} from "../../services/payment";
import { getUserId } from "../../lib/user-actions/getUserId";
import ConfirmationDialog from "../../containers/dialogs/confirmation-dialogs";
import { getSlotProduct } from "./groupArray";
import { getCartAction } from "../../redux/actions/cart/cart";
import { convertToFloat } from "../../lib/math/convertToFloat";
import Snackbar from "../../components/snackbar-new/snackbar";
import Model from "../../components/model/model";
import ProductNotAvailable from "../../components/reusable-component/product-not-available";

// Redux Components
import {
  setPromotion,
  getPromotion,
} from "../../redux/actions/promotion/promotion";
import {
  bonusPointValue,
  setBonusPoint,
  setDeliveryFees,
  setDriverTip,
} from "../../redux/actions/deliveryFees/deliveryFees";
import { SHOW_SNACKBAR } from "../../redux/actions/actionTypes";

const addressStepStyle = {
  paddingLeft: "0",
  marginLeft: "0",
};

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
  buttonProgress: {
    color: WHITE_COLOR,
  },
});

// Add New Address  - 0
// Edit Address - 1

const ADDR_STEP = 1;
const UserImg = [];
let scheduleType = "";
const NOW = 0;
const SCHEDULE = 1;
let fetchDeliveryFees = "";
let now = moment();

class ActualStepper extends React.Component {
  state = {
    activeStep: 0,
    dropdown: false,
    address: false,
    useraddcart: false,
    stepper: false,
    type: 0,
    signUpPayload: {},
    userDoc: [],
    userDocFile: [],
    selectedAddress: "",
    loadingMsg: false,
    CurrentStepper: 1,
    selectedCardDeafult: [],
    checkedAddress: false,
    Prescrption: false,
    UserProductImge: [],
    selectedSlot: {},
    ShowCard: false,
    ShowCOD: false,
    OnlinePayment: false,
    deliveryNote: "",
    catData: {},
    DeliverylaterOption: false,
    UserTime: now.format("HH:mm:ss"),
    enblebutton: false,
    isSuperMarket: isSuperMarket(),
    isFoodFlow: isFoodFlow(),
    isDocValid: false,
    ShowAddress: true,
    hideDelivery: false,
    StoreOpen: false,
    selectedBookingType: NOW,
    DeliveryFoodLater: false,
    FoodDelivery: false,
    DeliveryFood: true,
    FoodNowDelivery: false,
    deliveryFeesModel: false,
    ShowSlot: false,
    ProductIsSelectArray: [],
    right: false,
    FoodFlowCheck: false,
    ShowTimePicker: false,
    foodDisable: false,
    bonusWalletLoading: true,
    foodlaterdeliverDisable: true,
    bufferTime: false,
    userBonusValue:
      this.props.rewardValue && this.props.rewardValue.usageLimitMax,
    btnLoading: false,
  };

  componentDidMount = async () => {
    const { rewardValue, myCart } = this.props;
    let CurrenySymbol = await this.props.myCart;

    let cartTotal = convertToFloat(
      myCart && myCart.accounting && myCart.accounting.finalTotal,
      2
    );
    cartTotal = Number(cartTotal);

    this.setState({
      dropdown: true,
      stepper: true,
      currencyCode: CurrenySymbol ? CurrenySymbol.currencyCode : "",
      currencySymbol: CurrenySymbol ? CurrenySymbol.currencySymbol : "",
      catData: JSON.parse(getLocalStorage(CAT_FLOW)),
      StoreID:
        CurrenySymbol &&
        CurrenySymbol.sellers &&
        CurrenySymbol.sellers[0] &&
        CurrenySymbol.sellers[0].fullFillMentCenterId
          ? CurrenySymbol.sellers[0].fullFillMentCenterId
          : "",
      ShowAddress: false,
      cartTotal: cartTotal,
    });

    let cartValue =
      myCart && myCart.accounting
        ? (myCart.accounting.finalTotal * 10) / 100
        : "";

    let userBonusPoint = rewardValue && rewardValue.usageLimitMax;

    if (cartValue > userBonusPoint) {
      this.setState({
        userBonusValue: userBonusPoint,
      });
    } else {
      this.setState({ userBonusValue: cartValue });
    }

    let BonusPoint = await this.getWalletDetail();
    this.setState(
      {
        bonusBalance:
          BonusPoint &&
          BonusPoint.walletEarningData &&
          BonusPoint.walletEarningData[0]
            ? BonusPoint.walletEarningData[0]
            : {},
      },
      () => {
        if (this.state.userBonusValue < this.state.bonusBalance.balance) {
          this.setState({ finalCartValue: this.state.userBonusValue }, () => {
            this.props.dispatch(setBonusPoint(this.state.finalCartValue)); // Main Bonus Point Value Action
          });
        } else {
          this.setState(
            {
              finalCartValue: this.state.bonusBalance.balance,
            },
            () => {
              this.props.dispatch(setBonusPoint(this.state.finalCartValue)); // Main Bonus Point Value Action
            }
          );
        }
      }
    );

    this.handleUserAddress(); // Get User Address Module API Call
    this.props.userProfileData ? this.handleNext(1) : "";
  };

  // Checkbox for the to Get Bonus Point Value from Child to Parent
  handleBonusPoint = (event, name) => {
    this.setState(
      {
        bonusPay: event.target.checked,
      },
      () => {
        this.props.dispatch(bonusPointValue(this.state.bonusPay));
      }
    );
  };

  // Get Current Location Action Dispatch
  getCurrentLocation = () => {
    this.props.dispatch(getCurrentLocation()); // get current location, from browser
  };

  // Convert Money from one Curreny to other Curreny
  handleConvertedAmount = () => {
    this.getWalletDetail();
  };

  // Get User Card API Call
  getUserCardsFunc = () => {
    // getUserCards(getUserId())
    //   .then((data) => {
    //     this.setState({ userCards: data.data.data }, () => {
    //       let deafultindex =
    //         this.state.userCards &&
    //         this.state.userCards.findIndex((data) => data.isDefault);
    //       if (deafultindex > -1) {
    //         this.setState(
    //           { selectedCard: this.state.userCards[deafultindex] },
    //           () => {
    //             this.props.handlePaymentCard(this.state.selectedCard);
    //           }
    //         );
    //       }
    //     });
    //   })
    //   .catch((err) => {
    //     this.setState({ userCards: [] });
    //   });
  };

  // Get Wallet API Call
  getWalletDetail = () => {
    return new Promise((resolve, reject) => {
      getUserWallet(getUserId()).then((data) => {
        this.setState(
          {
            walletApiData: data && data.data && data.data.data,
            bonusWalletLoading: false,
          },
          () => {
            resolve(this.state.walletApiData);
            this.isWalletAmountLarge();
          }
        );
      });
    });
  };

  isWalletAmountLarge = () => {
    const { walletApiData } = this.state;
    const { myCart } = this.props;
    const { walletData, walletEarningData } = walletApiData || {};
    const { balance } = (walletData && walletData[0]) || {};
    let amount =
      walletEarningData && walletEarningData[0]
        ? convertToFloat(balance || 0.0, 2)
        : 0.0;
    amount = Number(amount);

    let isValid = this.state.cartTotal < amount;

    this.setState({
      walletSufficient: isValid,
    });
  };

  // Function to reset All Stepper
  handleReset = () => {
    this.setState({
      activeStep: 0,
    });
  };

  // Common Next Step Module
  handleNext = (step) => {
    this.setState(
      (state) => ({
        activeStep: state.activeStep + 1,
      }),
      () => {
        if (this.state.activeStep == ADDR_STEP) {
          this.getCurrentLocation();
        }
      }
    );
  };

  // Common Back Step Module
  handleBack = () => {
    this.setState((state) => ({
      activeStep: state.activeStep - 1,
    }));
  };

  // Prescrption next Step btn Module
  handleNextPrescrption = (step) => {
    this.setState(
      (state) => ({
        activeStep: state.activeStep + 1,
      }),
      () => {
        this.setState({
          Prescrption: true,
          ShowAddress: false,
        });
        if (this.state.activeStep == ADDR_STEP) {
          this.getCurrentLocation();
        }
      }
    );
  };

  // to Get Back Signin/SignUp Module Stepper
  handleUserAddressstepper = () => {
    this.setState({ activeStep: 1 }, () => {
      this.setState((state) => ({
        activeStep: state.activeStep - 1,
        UserProfile: true,
        FinalSelectedAddress: null,
        Selecteduseraddress: null,
      }));
    });
  };

  // to Get Back Upload a Prescription Module Stepper
  handleUserAddressstepperPrescription = () => {
    this.setState({ activeStep: 2 }, () => {
      this.setState((state) => ({
        activeStep: state.activeStep - 1,
        Prescrption: false,
        Selecteduseraddress: false,
        SelectedBillinguseraddress: false,
        ShowSlot: false,
      }));
    });
  };

  // to Get Back Booking Slot Module Stepper
  handleSlotStep = () => {
    this.setState({ activeStep: 4 });
  };

  // Signin/SignUp Module btn Stepper
  handleLoginBack = () => {
    this.setState((state) => ({
      activeStep: state.activeStep - 1,
      Selecteduseraddress: false,
    }));
  };

  // Address next click btn Module
  handleNextaddress = () => {
    this.setState((state) => ({
      activeStep: state.activeStep + 1,
    }));
  };

  // Address back click btn Module
  handleAddressBack = () => {
    this.setState((state) => ({
      activeStep: state.activeStep - 1,
      Selecteduseraddress: false,
    }));
  };

  // Change Delivery Address Button Module
  handleAddressBackStepper = () => {
    let mData = [];
    for (let i in this.state.ProductIsSelectArray) {
      mData.push({ id: this.state.ProductIsSelectArray[i].id, value: true });
    }

    this.state.isSuperMarket // Checking that 2 Step Required or not. (Supermarket Diff Check)
      ? this.setState({ activeStep: 2, ProductIsSelectArray: mData }, () => {
          this.setState((state) => ({
            activeStep: state.activeStep - 1,
            FinalSelectedAddress: false, // Delivery Address State
            Selecteduseraddress: false, // Delivery Address State
            SelectedBillinguseraddress: false, // Billing Address State
            FinalBillingSelectedAddress: false, // Billing Address State
            Prescrption: true, // Photo Module
          }));
        })
      : this.props.isPrescriptionRequired // Checking that 2 Step Required or not. (Pharma - isPrescriptionRequired Check)
      ? this.setState({ activeStep: 3, ProductIsSelectArray: mData }, () => {
          this.setState((state) => ({
            activeStep: state.activeStep - 1,
            FinalSelectedAddress: false, // Delivery Address State
            Selecteduseraddress: false, // Delivery Address State
            SelectedBillinguseraddress: false, // Billing Address State
            FinalBillingSelectedAddress: false, // Billing Address State
          }));
        })
      : this.setState({ activeStep: 2, ProductIsSelectArray: mData }, () => {
          // Checking that 2 Step Required or not. (Ecom / Liquor / Cannabis / Meat Flow Diff Check)
          this.setState((state) => ({
            activeStep: state.activeStep - 1,
            FinalSelectedAddress: false, // Delivery Address State
            Selecteduseraddress: false, // Delivery Address State
            SelectedBillinguseraddress: false, // Billing Address State
            FinalBillingSelectedAddress: false, // Billing Address State
            Prescrption: true, // Photo Module
            FoodFlowCheck: false, // Show/Hide Same as Delvery Address Checkbox for Food Flow Only
          }));
        });
  };

  // Change Billing Address Button Module
  handleBillingAddressBackStepper = () => {
    this.state.isSuperMarket // Checking that 2 Step Required or not. (Supermarket Diff Check)
      ? this.setState({ activeStep: 3 }, () => {
          this.setState((state) => ({
            activeStep: state.activeStep - 1,
            FinalBillingSelectedAddress: false, // Billing Address State
            Selecteduseraddress: true, // Delivery Address State
            SelectedBillinguseraddress: false, // Billing Address State
            FinalSelectedAddress: true, // Delivery Address State
            StoreOpen: false,
          }));
        })
      : this.props.isPrescriptionRequired // Checking that 2 Step Required or not. (Pharma - isPrescriptionRequired Check)
      ? this.setState({ activeStep: 4 }, () => {
          this.setState((state) => ({
            activeStep: state.activeStep - 1,
            FinalBillingSelectedAddress: false, // Billing Address State
            Selecteduseraddress: true, // Delivery Address State
            SelectedBillinguseraddress: false, // Billing Address State
            FinalSelectedAddress: true, // Delivery Address State
            StoreOpen: false,
          }));
        })
      : this.setState({ activeStep: 3 }, () => {
          // Checking that 2 Step Required or not. (Ecom / Liquor / Cannabis / Meat Flow Diff Check)
          this.setState((state) => ({
            activeStep: state.activeStep - 1,
            FinalBillingSelectedAddress: false, // Billing Address State
            Selecteduseraddress: true, // Delivery Address State
            SelectedBillinguseraddress: false, // Billing Address State
            FinalSelectedAddress: true, // Delivery Address State
            StoreOpen: false,
          }));
        });
  };

  // Change Delivery Slot Button Module
  handleDeliverySlots = () => {
    this.state.isSuperMarket // Checking that 2 Step Required or not. (Supermarket Diff Check)
      ? this.setState({ activeStep: 4 }, () => {
          this.setState((state) => ({
            activeStep: state.activeStep - 1,
            StoreOpen: false,
            FoodDelivery: false,
            ShowSlot: false,
          }));
        })
      : this.props.isPrescriptionRequired // Checking that 2 Step Required or not. (Pharma - isPrescriptionRequired Check)
      ? this.setState({ activeStep: 5 }, () => {
          this.setState((state) => ({
            activeStep: state.activeStep - 1,
            StoreOpen: false,
            FoodDelivery: false,
            ShowSlot: false,
          }));
        })
      : this.state.isFoodFlow // Food Flow Module
      ? this.setState({ activeStep: 4 }, () => {
          this.setState((state) => ({
            activeStep: state.activeStep - 1,
            StoreOpen: false,
            FoodDelivery: false,
            ShowSlot: false,
            FoodNowDelivery: false,
          }));
        })
      : // (Ecom / Liquor / Cannabis / Meat Flow Diff Check)
        this.setState({ activeStep: 4 }, () => {
          this.setState((state) => ({
            activeStep: state.activeStep - 1,
            StoreOpen: false,
            FoodDelivery: false,
            ShowSlot: false,
          }));
        });
  };

  // Function to open a Model
  handleAuthOpen = () => {
    this.AuthRef.openAuthmodal();
  };

  // Close Drawer Module
  closeaddressdrawer = () => {
    this.setState({ address: false });
  };

  // Add New Address Drawer Module
  openaddressdrawer = () => {
    this.setState({ type: 0 }, () => {
      this.setState({ address: true, selectedAddress:"" });
    });
  };

  // Edit Address Drawer Module
  openeditaddressdrawer = (data) => {
    this.setState({ type: 1 }, () => {
      this.setState({
        address: true,
        selectedAddress: data,
      });
    });
  };

  // Function to get User Address from API Call
  handleUserAddress = () => {
    getAddress()
      .then((data) => {
        this.setState({ UserAddress: data && data.data && data.data.data });
      })
      .catch((err) => {
        this.setState({
          UserAddress: [],
        });
      });
  };

  // handle Drawer Type (Passing Type Accroding to type for Add / Edit Address in Drawer Module)
  handleType = (type) => {
    this.setState({ type: type });
  };

  // Open Cart Drawer Module
  handleOpenCartDrawer = () => {
    this.setState({ useraddcart: true });
  };

  // Same as Delivery Address Checkbox Module
  handleChange = (name) => (event) => {
    const { DeliveryAddress } = this.state;

    this.setState({ checkedAddress: event.target.checked }, () => {
      // this.setState({ checkedAddress: event.target.checked, BillingAddress: DeliveryAddress, SelectedBillinguseraddress: true }, () => {
    });
  };

  // Checkbox for the to Get Wallet Value from Child to Parent
  handleWalletChange = (isChecked, name) => {
    this.setState(
      {
        Walletpay: isChecked,
      },
      () => {
        this.props.dispatch(
          setPromotion("wallet_state", this.state.Walletpay ? 1 : 0)
        );
        this.props.handleWallet(this.state.Walletpay);
        this.isWalletAmountLarge();
        this.state.Walletpay != false ?
        this.props.handlepaymentFow("wallet") : ""
      }
    );
  };

  // Used to pass Current Address ID in Order API and get Promocode API Call
  handleAddress = async (data) => {
    this.setState({ btnLoading: true });
    const { myCart } = this.props;
    let StoreorderValue;

    this.props.updateSelectedAddressData(data);

    // Get Cart Action Dispatch
    this.props.dispatch(getCartAction());

    // Passing Address to Post Order API Call
    this.props.handleUserAddress(data);

    this.setState({
      DeliveryAddress: data, // State to Show Selected Delivery Address
    });

    countDeliveryFee(myCart._id, data._id)
      .then((data) => {
        fetchDeliveryFees = data && data.status;
        this.setState(
          {
            deliveryFees:
              data && data.data && data.data.data
                ? data.data.data.deliveryFee
                : 0,
          },
          () => {
            this.props.dispatch(setDeliveryFees(this.state.deliveryFees));
          }
        );

        if (fetchDeliveryFees == 200) {
          this.setState({
            deliveryFeesModel: false,
            ShowErrorDrawer: false,
            Selecteduseraddress: true,
            FinalSelectedAddress: true,
            btnLoading: false,
          });
          this.handleNext();
        } else {
          this.setState({
            right: false,
            deliveryFeesModel: true,
            ShowErrorDrawer: true,
            btnLoading: false,
          });
        }
      })
      .catch((err) => {});

    let NewUpdatedCard = await this.handleCartData();
    const { sellers } = NewUpdatedCard;

    let slotDelivery = getSheduleBookingSlotType(sellers);

    this.setState(
      {
        slotDelivery: slotDelivery,
        btnLoading: false,
      },
      () => {
        StoreorderValue =
          this.state.slotDelivery && this.state.slotDelivery.length > 0
            ? this.state.slotDelivery.every((data) => {
                return data.available == true;
              })
            : "";

        if (this.state.ShowErrorDrawer == true) {
          this.setState({
            right: false,
            btnLoading: false,
          });
        } else {
          StoreorderValue === false
            ? this.setState({
                right: true,
                Selecteduseraddress: false,
                FinalSelectedAddress: false,
                activeStep: this.state.activeStep - 1,
                btnLoading: false,
              })
            : this.setState(
                {
                  right: false,
                  Selecteduseraddress: true,
                  FinalSelectedAddress: true,
                  btnLoading: false,
                },
                () => {
                  // this.handleNext();
                }
              );
        }

        let mData = [];
        for (let i in this.state.ProductIsSelectArray) {
          mData.push({
            id: this.state.ProductIsSelectArray[i].id,
            value: false,
          });
        }
        this.setState({
          StoreorderValue: StoreorderValue,
          ProductIsSelectArray: mData,
          btnLoading: false,
        });
      }
    );
  };

  // Waiting to update Redux Value for Cart
  handleCartData = () => {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        return resolve(this.props.myCart);
      }, 1800);
    });
  };

  // Confrim button click in Zone Model
  handleZones = () => {
    this.state.StoreorderValue === false
      ? this.setState({
          right: true,
          Selecteduseraddress: false,
          FinalSelectedAddress: false,
        })
      : this.setState({
          right: false,
          Selecteduseraddress: true,
          FinalSelectedAddress: true,
        });
  };

  // Close Zone Model
  handleCloseZoneModel = () => {
    this.setState({
      activeStep: 1,
      Selecteduseraddress: false,
      FinalSelectedAddress: false,
    });
  };

  // Close delivery Fees Model
  handleClosedeliveryFees = () => {
    this.setState({
      deliveryFeesModel: false,
    });
  };

  // Used to get Billing Address ID and (Passing in Order API Call)
  handleBillingAddress = (data) => {
    this.props.updateSelectedBillingAddressData(data);

    this.getUserCardsFunc(); // Get User Wallet balance API Call
    this.getWalletDetail(); // Wallet API Call

    this.setState(
      {
        CurrentBillingSelectedAddressId: data._id,
        SelectedBillinguseraddress: true,
        BillingAddress: data,
        FinalBillingSelectedAddress: true,
      },
      () => {
        this.handleNext();
      }
    );
  };

  // Login Module Stepper // Main login Steper
  getLoginStep = (stepData) => {
    const { userProfileData, UserProfile, activeStep } = stepData;
    const { handleUserAddressstepper, handleLoginBack } = this;

    return (
      <div className="m-0 row cmn_cursor align-items-center position-relative stepCustomLable">
        <div
          // onClick={handleLoginBack}
          className="pl-1 col-3 step-label-cust"
          // style={{ fontSize: "15px", fontWeight: 500 }}
        >
          {userProfileData ? (
            <span>
              Login or Signup{" "}
              <svg
                height="16"
                width="16"
                viewBox="0 0 24 24"
                xmlns="http://www.w3.org/2000/svg"
                class="_3baQOY"
                style={{ marginLeft: "5px", marginTop: "-3px" }}
              >
                <path
                  d="M9 16.2L4.8 12l-1.4 1.4L9 19 21 7l-1.4-1.4L9 16.2z"
                  stroke={THEME_COLOR}
                ></path>
              </svg>
            </span>
          ) : (
            <span>Login Or SignUp</span>
          )}
          {/* {name ? "Logged in as " + userProfileData && userProfileData.firstName + userProfileData && userProfileData.mobile : "Login/SignUp"} */}
        </div>
        {isUserLoggedIn() ? (
          userProfileData ? (
            <div className="col-sm-5 col-md-5 col-lg-9 col-xl-9 pr-2 text-right">
              <button
                className="cmn_addbtncheck"
                onClick={handleUserAddressstepper}
              >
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
            <div className="login_head pl-1">
              <div className="mt-3">
                <span className="cmn_checkcolor mr-2">Name:</span>
                <span style={{ textTransform: "capitalize" }}>
                  {userProfileData && userProfileData.firstName}
                </span>
              </div>
              <div className="mb-3">
                <span className="cmn_checkcolor mr-2">Phone:</span>
                <span>
                  {userProfileData && userProfileData.countryCode}
                  {userProfileData && userProfileData.mobile}
                </span>
              </div>
            </div>
          ) : (
            <div className="delivery_check pl-1">
              <span className="cmn_checkcolor mr-1">
                {userProfileData && userProfileData.firstName}{" "}
              </span>
              <span>
                {userProfileData && userProfileData.countryCode}
                {userProfileData && userProfileData.mobile}
              </span>
            </div>
          )
        ) : activeStep > 0 ? (
          <div className="delivery_check">
            <span className="cmn_checkcolor mr-1">
              {userProfileData && userProfileData.firstName}{" "}
            </span>
            <span>
              {userProfileData && userProfileData.countryCode}
              {userProfileData && userProfileData.mobile}
            </span>
          </div>
        ) : (
          ""
        )}
      </div>
    );
  };

  // Delivery Address Module (For All Flow After Selecting Delivery Address Showing UserAddress in Stepper) // Main Delivery Address Steper
  getAddressStep = (stepData) => {
    const { activeStep, locale, openaddressdrawer } = stepData;
    const {
      handleAddressBackStepperm,
      Selecteduseraddress,
      FinalSelectedAddress,
      DeliveryAddress,
    } = this.state;
    const { handleAddressBack, handleAddressBackStepper } = this;

    return (
      <div className="m-0 row cmn_cursor align-items-center position-relative stepCustomLable">
        {Selecteduseraddress ? (
          <div className="m-0 row address_show pl-1">
            <p className="m-0 user_address">
              {DeliveryAddress &&
              DeliveryAddress.flatNumber &&
              DeliveryAddress.flatNumber.length > 0
                ? DeliveryAddress.flatNumber + ", "
                : ""}{" "}
              {DeliveryAddress && DeliveryAddress.addLine1}{" "}
              {DeliveryAddress && DeliveryAddress.locality},{" "}
              {DeliveryAddress && DeliveryAddress.city} -{" "}
              {DeliveryAddress && DeliveryAddress.pincode}.
            </p>
          </div>
        ) : (
          ""
        )}
        <div className="pl-1 col-6 step-label-cust">
          {locale.deliveryaddress}
        </div>

        <div className="text-right pl-0 pr-2 col-6">
          {FinalSelectedAddress ? (
            <button
              className="cmn_addbtncheck"
              onClick={handleAddressBackStepper}
            >
              Change
            </button>
          ) : this.state.ShowAddress ? (
            // Checking and Showing Button if User Click on Perticluar Steps
            this.state.isFoodFlow ? (
              <p onClick={openaddressdrawer} className="cmn_addresscolor m-0">
                + {locale.addnewaddress}
              </p>
            ) : (
              ""
            )
          ) : (
            <p onClick={openaddressdrawer} className="cmn_addresscolor m-0">
              + {locale.addnewaddress}
            </p>
          )}
        </div>
      </div>
    );
  };

  // Billing Address Module (For All Flow After Selecting Billing Address Showing UserAddress in Stepper)  // Main Billing Address Steper
  getBillingAddressStep = (stepData) => {
    const { activeStep, locale, openaddressdrawer } = stepData;
    const {
      handleAddressBackStepperm,
      SelectedBillinguseraddress,
      FinalBillingSelectedAddress,
      BillingAddress,
    } = this.state;
    const { handleAddressBack, handleBillingAddressBackStepper } = this;

    return (
      <div className="m-0 row cmn_cursor align-items-center position-relative stepCustomLable">
        {SelectedBillinguseraddress ? (
          <div className="m-0 row address_show pl-1">
            <p className="m-0 user_address">
              {BillingAddress.flatNumber && BillingAddress.flatNumber.length > 0
                ? BillingAddress.flatNumber + ", "
                : ""}{" "}
              {BillingAddress.addLine1} {BillingAddress.locality},{" "}
              {BillingAddress.city} - {BillingAddress.pincode}.
            </p>
          </div>
        ) : (
          ""
        )}
        <div className="pl-1 col-4 step-label-cust">Billing Address</div>
        <div className="text-right pl-0 pr-2 col-8">
          {FinalBillingSelectedAddress ? (
            <button
              className="cmn_addbtncheck"
              onClick={handleBillingAddressBackStepper}
            >
              Change
            </button>
          ) : this.state.ShowAddress ? ( // Checking and Showing Button if User Click on Perticluar Steps
            this.state.FoodFlowCheck ? (
              <FormControlLabel
                control={
                  <Checkbox
                    checked={this.state.checkedAddress}
                    onChange={this.handleChange("checkedAddress")}
                    value="checkedAddress"
                    color="primary"
                  />
                }
                label="Same as Delivery Address"
              />
            ) : (
              ""
            )
          ) : (
            <FormControlLabel
              control={
                <Checkbox
                  checked={this.state.checkedAddress}
                  onChange={this.handleChange("checkedAddress")}
                  value="checkedAddress"
                  color="primary"
                />
              }
              label="Same as Delivery Address"
            />
          )}
        </div>
      </div>
    );
  };

  // Payment Module Steeper (For All Flow) // Main Payment Steper
  getPaymentStep = (stepData) => {
    const { locale } = stepData;
    const { handleBack } = this;

    return (
      <div
        className="pl-1 cmn_cursor step-label-cust"
        //  onClick={handleBack}
      >
        {locale.payment}
      </div>
    );
  };

  // Getting Card Value From Child to Parent for Payment of Card Module
  handleCard = (card) => {
    let payload = {
      userId: getUserId(),
      paymentMethod: card.id,
    };
    // patchDefaultCard(payload);
    this.setState({ selectedCard: card, selectedCardid: card.id }, () => {
      this.props.handlePaymentCard(this.state.selectedCard);
      this.props.handlepaymentFow("Card")
    });
  };

  // Delete Card API Call
  openDeleteCard = (data) => {
    this.setState({ cardToDelete: data }, () => {
      this.DeleteCardConf.openmodal();
    });
  };

  // Close Card Drawer Module
  closeDeleteCard = (data) => {
    this.DeleteCardConf.closemodal();
  };

  // Toggle Product Avaible Drawer Module
  toggleDrawer = () => {
    this.setState({
      right: false,
    });
  };

  // Function for the Notification (Snakbar)
  handleSnackbarClose = (reason) => {
    if (reason === "clickaway") {
      return;
    }
    this.setState({ open: false });
  };

  // Delete Card API Call
  deleteCardFunc = () => {
    const { id } = this.state.cardToDelete;
    // deleteCard(id)
    //   .then(() => {
    //     this.getUserCardsFunc();
    //     this.closeDeleteCard();

    //     this.props.dispatch({
    //       type:SHOW_SNACKBAR,
    //       data:{
    //         message: `Card Deleted Successfully`,
    //         variant: "success",
    //         timeout: 3000,
    //         horizontal: "left",
    //         vertical: "bottom",
    //         open:true,
    //       }
    //     });
    //   })
    //   .catch(() => {
    //     this.props.dispatch({
    //       type:SHOW_SNACKBAR,
    //       data:{
    //         message: `Failed to Delete Card, Please try again later.`,
    //       variant: "error",
    //         timeout: 3000,
    //         horizontal: "left",
    //         vertical: "bottom",
    //         open:true,
    //       }
    //     });
    //   });
  };

  // Payment Module User Select Card/Wallet Module State
  handlePaymentChange = (event ,type) => {
    this.props.handlepaymentFow(type)
    this.setState({ CurrentStepper: event.target.value }, () => {
      this.props.dispatch(setDriverTip(this.state.CurrentStepper));

      if (this.state.CurrentStepper == 2) {
        // COD
        this.handleWalletChange(false); // If select COD Option Walletpay is False
        this.props.handleHide(1);
      } else {
        this.props.handleHide(2);
      }

      this.state.CurrentStepper == 5 // Credit/Debit card
        ? this.setState({
            ShowCard: true,
            ShowCOD: false,
            OnlinePayment: false,
          })
        : this.setState({
            ShowCard: false,
            ShowCOD: true,
            OnlinePayment: false,
          });

      if (this.state.CurrentStepper == 6) {
        // Online Payment
        this.setState({
          ShowCard: false,
          ShowCOD: false,
          OnlinePayment: true,
        });
      }
    });
  };

  // Save Delivery Notes Button Click Function
  saveNotes = () => {
    this.setState(
      {
        Notes: true,
      },
      () => {
        this.handleNext();
      }
    );
  };

  // Main Step Label For Checkout Content Module
  getSteps(stepLabelArguments) {
    let { props, UserProfile, activeStep } = stepLabelArguments;
    let { userProfileData, locale, openaddressdrawer } = props || {};

    let stepsArray = [
      {
        label: this.getLoginStep({
          userProfileData: userProfileData,
          UserProfile: UserProfile,
          activeStep: activeStep,
        }),
        key: "login",
        stepIndex: 0,
      },
      {
        label: this.getAddressStep({
          activeStep: activeStep,
          locale: locale,
          openaddressdrawer: openaddressdrawer,
        }),
        key: "delivery-address",
        stepIndex: 1,
      },
      {
        label: this.getBillingAddressStep({
          activeStep: activeStep,
          locale: locale,
          openaddressdrawer: openaddressdrawer,
        }),
        key: "billing-address",
        stepIndex: 2,
      },
      {
        label: this.getPaymentStep({
          activeStep: activeStep,
          locale: locale,
        }),
        key: "payment",
        stepIndex: 3,
      },
    ];

    return stepsArray;
  }

  // Main Step For Checkout Content Module
  getStepContent(stepArguments) {
    const {
      props,
      step,
      activeStep,
      nextStepHandler,
      handleAddress,
      handlePaymentChange,
      UserProfile,
      key,
      Store,
      products,
    } = stepArguments;

    const {
      myCart,
      userProfileData,
      locale,
      handleAuthOpen,
      UserAddress,
      openeditaddressdrawer,
      handleDeleteAddress,
      handleOrder,
      classes,
    } = props;

    switch (key) {
      // Login Module
      case "login":
        return (
          <div className="pl-0">
            <div className="col-12">
              <div className="row align-items-center">
                <div className="p-0 col-6">
                  {isUserLoggedIn() ? (
                    userProfileData ? (
                      <div>
                        {UserProfile ? (
                          activeStep == 0 ? (
                            <div className="mt-5">
                              <p
                                className="mb-2 Logout_btn text-left"
                                style={{ paddingLeft: "2px" }}
                                onClick={logOut}
                              >
                                {locale.logoutSignInMsg}
                              </p>
                              <button
                                className="nextLogin_checkout"
                                onClick={nextStepHandler}
                              >
                                {locale.countinue}
                              </button>
                            </div>
                          ) : (
                            ""
                          )
                        ) : (
                          <div>
                            <p
                              className="mb-2 Logout_btn text-left"
                              style={{ paddingLeft: "2px" }}
                              onClick={logOut}
                            >
                              {locale.logoutSignInMsg}
                            </p>
                            <button
                              className="nextLogin_checkout"
                              onClick={nextStepHandler}
                            >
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
                      {/* <p className="mb-2 text-left" style={{ fontSize: "15px" }}>
                        {locale.loginsignup}
                      </p> */}
                      <button
                        className="Login_checkout"
                        onClick={handleAuthOpen}
                      >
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

      // Delivery Module
      case "delivery-address":
        return (
          <DeliveryAddressSection
            UserAddress={UserAddress}
            locale={locale}
            handleAddress={handleAddress}
            btnLoading={this.state.btnLoading}
            openeditaddressdrawer={openeditaddressdrawer}
            handleDeleteAddress={handleDeleteAddress}
          />
        );

      // Billing Module
      case "billing-address":
        return (
          <BillingAddressSection
            UserAddress={UserAddress}
            locale={locale}
            handleAddress={handleAddress}
            openeditaddressdrawer={openeditaddressdrawer}
            handleDeleteAddress={handleDeleteAddress}
            checkedAddress={this.state.checkedAddress}
            DeliveryAddress={this.state.DeliveryAddress}
            handleBillingAddress={this.handleBillingAddress}
          />
        );

      // Payment Module
      case "payment":
        return (
          <PaymentSections
            locale={locale}
            myCart={myCart}
            handlePaymentChange={handlePaymentChange}
            handleOrder={handleOrder}
            userCards={this.state.userCards}
            handleCard={this.handleCard}
            selectedCardid={this.state.selectedCardid}
            getUserCardsFunc={this.getUserCardsFunc}
            openDeleteCard={this.openDeleteCard}
            selectedCardDeafult={this.state.selectedCardDeafult}
            walletApiData={this.state.walletApiData}
            getWalletDetail={this.getWalletDetail}
            handleConvertedAmount={this.handleConvertedAmount}
            handleWalletChange={this.handleWalletChange}
            Walletpay={this.state.Walletpay}
            currencySymbol={this.state.currencySymbol}
            userProfileData={this.props.userProfileData}
            WalletCurrency={this.state.WalletCurrency}
            currencyCode={this.state.currencyCode}
            NoData={this.state.NoData}
            ShowCOD={this.state.ShowCOD}
            OnlinePayment={this.state.OnlinePayment}
            ShowCard={this.state.ShowCard}
            contactLessDeliverytrue={this.props.contactLessDeliverytrue}
            rewardValue={this.props.rewardValue}
            bonusPoint={this.props.bonusPoint}
            handleBonusPoint={this.handleBonusPoint}
            walletSufficient={this.state.walletSufficient}
            bonusBalance={this.state.bonusBalance}
          />
        );

      default:
        return locale.Unknownstep;
    }
  }

  getIconData = (index) => {
    const { activeStep } = this.state;
    switch (index) {
      default:
        return (
          <div
            className="inactiveSquare"
            style={{ background: activeStep + 1 == index ? "#444" : "#999" }}
          >
            {index}
          </div>
        );
    }
  };

  render() {
    const {
      classes,
      userProfileData,
      openaddressdrawer,
      isPrescriptionRequired,
      myCart,
    } = this.props;
    const { activeStep, walletApiData, catData } = this.state;

    let SellerArray = [];

    // creating an object, which contains variables and methods used in all the steppers and step labels
    let stepArguments = {
      nextStepHandler: this.handleNext,
      handleAddress: this.handleAddress,
      UserProfile: this.state.UserProfile,
      handleNextaddress: this.handleNextaddress,
      activeStep: activeStep,
      handlePaymentChange: this.handlePaymentChange,
      props: this.props,
      isPrescRequired: isPrescriptionRequired,
    };

    const steps = this.getSteps(stepArguments); // generate step labels in array form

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
                    <Stepper activeStep={activeStep} orientation="vertical">
                      {steps &&
                        steps.map((label, index) => (
                          <Step key={label}>
                            <StepLabel
                              StepIconComponent={this.getIconData.bind(
                                this,
                                index + 1
                              )}
                            >
                              {label.label}
                            </StepLabel>
                            {
                              <StepContent
                                style={
                                  index == 0 ? {} : { ...addressStepStyle }
                                }
                              >
                                <div className="row">
                                  <div className="col-12">
                                    <Typography>
                                      {/* generate steps and content */}
                                      {this.getStepContent({
                                        ...stepArguments,
                                        step: index,
                                        key: label.key,
                                        Store:
                                          getSlotProduct(
                                            label.slotId,
                                            SellerArray
                                          ) || [],
                                      })}
                                    </Typography>
                                  </div>
                                </div>
                              </StepContent>
                            }
                          </Step>
                        ))}
                    </Stepper>
                  </div>
                ) : (
                  " "
                )}
              </Wrapper>
            );
          }}
        </Context.Consumer>
        {/* Product Check */}
        <Drawer
          anchor="right"
          open={this.state.right}
          onClose={this.toggleDrawer}
        >
          <ProductNotAvailable
            toggleDrawer={this.toggleDrawer}
            slotDelivery={this.state.slotDelivery}
            removeProductFromCart={this.removeProductFromCart}
          />
        </Drawer>

        {/* Confrim Dialog */}
        <ConfirmationDialog
          onRef={(ref) => (this.DeleteCardConf = ref)}
          title={"Delete Card"}
          message={"Are you sure you want to delete this card ?"}
          onConfirmation={this.deleteCardFunc}
          onCancellation={this.closeDeleteCard}
        />

        {/* Snakbar Module */}
        <Snackbar
          type={this.state.variant}
          message={this.state.usermessage}
          open={this.state.open}
          onClose={this.handleSnackbarClose}
        />

        {/* Model dialogs Delivery not Avaible in Selected Locdation */}
        <Model open={this.state.deliveryFeesModel}>
          <div
            className={
              this.state.selfDeliverydisable
                ? "main_container_pickup"
                : "main_container"
            }
          >
            <div className="col-12 text-center">
              <p className="store_text">
                The address you entered is not serviceable , please select a
                different address and try again!
              </p>
              <Button
                onClick={this.handleClosedeliveryFees}
                className="confromslot"
              >
                Change
              </Button>
            </div>
          </div>
        </Model>

        <style jsx>
          {`
            .product_check {
              width: 430px;
            }

            .remove_product {
              margin: 0;
              font-size: 14px;
              //font-weight: 600;
              color: ${THEME_COLOR};
              cursor: pointer;
              border: 1px solid ${THEME_COLOR};
              text-align: center;
              padding: 5px 0;
            }

            .close_iconproduct {
              font-size: 22px;
              color: ${THEME_COLOR};
              cursor: pointer;
            }

            :global(.close_drawer) {
              position: absolute;
              bottom: 25px;
            }

            :global(.close_drawer button) {
              width: 100%;
              border: none;
              background: ${THEME_COLOR};
              height: 35px;
              color: ${WHITE_COLOR};
              border-radius: 6px;
            }

            .cartProductAttrs {
              font-size: 11px;
              color: #888888;
              margin-bottom: 3px;
              margin: 0;
            }

            .replace_product {
              border: 1px solid #000;
              background: #fff;
              padding: 8px;
            }

            .main_price {
              font-size: 14px;
              //font-weight: 600;
              margin: 0;
            }

            .scarch_price {
              font-size: 13px;
              text-decoration: line-through;
              color: #888888;
              margin: 0;
            }

            .not_foundproduct {
              background: rgb(255, 241, 236);
              padding: 10px;
              color: ${THEME_COLOR};
              font-size: 13px;
              //font-weight: 600;
              text-transform: capitalize;
            }

            .product_name {
              font-size: 15px;
              margin: 0;
              //font-weight: 600;
            }

            .product_img {
              width: 100%;
              height: 92% !important;
              border-radius: 20px;
              background-position: center;
              background-repeat: no-repeat;
              background-size: contain;
              position: relative;
            }

            .stepLabelName {
              font-size: 15px;
            }

            :global(.uploded_img) {
              position: relative;
              padding-left: 5px;
            }

            :global(.uploded_img img) {
              object-fit: contain;
            }

            :global(.uploded_userimg) {
              position: relative;
            }

            :global(.uploded_userimg img) {
              object-fit: contain;
            }

            :global(.close_checkout) {
              position: absolute;
              cursor: pointer;
              width: 25px;
              height: 25px;
              left: 7.5rem !important;
              top: -10px;
            }

            :global(.step-label-cust) {
              // font-weight: 500;
              font-family: ${FONT_FAMILY};
              display: contents;
            }

            :global(.user_address) {
              font-size: 13px;
              height: 70px;
              overflow-y: hidden;
            }

            :global(.slot_date) {
              margin-left: 0;
              display: block;
              width: 100%;
            }

            :global(.food_storedate) {
              position: absolute;
              top: 10px;
              left: 15px;
              color: rgb(156, 156, 156);
            }

            :global(.food_storetime) {
              position: absolute;
              top: 35px;
              left: 15px;
              color: rgb(156, 156, 156);
            }

            :global(.delivery_later) {
              margin-left: 17px;
            }

            :global(.invalid_time) {
              font-size: 13px;
              color: red;
              text-transform: capitalize;
            }

            :global(.delivery_laterbtn) {
              margin-left: 30px;
              margin-top: 10px;
            }

            :global(.MuiCheckbox-colorPrimary.Mui-checked) {
              color: ${THEME_COLOR};
            }

            :global(.MuiPickersToolbar-toolbar) {
              background-color: ${THEME_COLOR} !important;
            }

            :global(.MuiPickersDay-isSelected) {
              background-color: ${THEME_COLOR} !important;
            }

            :global(.MuiDialogActions-root > button > span) {
              color: ${THEME_COLOR} !important;
            }

            :global(.MuiPickersClockPointer-pointer, .MuiPickersClockPointer-noPoint, .MuiPickersClock-pin) {
              background-color: ${THEME_COLOR} !important;
            }

            :global(.MuiPickersClockPointer-thumb) {
              border: 14px solid ${THEME_COLOR} !important;
            }

            :global(.MuiFormControl-marginNormal) {
              margin-top: 10px !imporatant;
            }

            .MuiFormControl-marginNormal {
              margin-top: 10px !imporatant;
            }

            :global(.prescription_header p) {
              font-size: 14px;
              padding-left: 20px;
            }

            :global(.change_slot) {
              position: absolute;
              right: 55px;
            }

            :global(.noTransaction) {
              height: 55vh;
              display: flex;
              align-items: center;
              justify-content: center;
              flex-direction: column;
            }

            :global(.delivery_foodbtn) {
              margin-left: 35px !important;
            }

            :global(.delivery_foodbtn > div > div button) {
              text-transform: capitalize !important;
            }

            :global(.selected-slot) {
              top: 20px;
              height: 5px;
              position: absolute;
              width: 35rem;
            }

            :global(.selected-slot p) {
              color: #999;
              font-weight: 400;
              margin: 0;
            }

            :global(.noTransaction p) {
              margin: 20px 0;
            }

            :global(.noTransaction img) {
              width: 130px;
            }

            :global(.Select_timing) {
              width: 100%;
              padding-left: 20px;
            }

            :gloabl(.main_container) {
              width: 410px;
              height: 160px;
              padding: 15px;
            }

            :global(.main_container_pickup) {
              width: 410px;
              height: 165px;
              padding: 15px;
            }

            :gloabl(.store_text) {
              margin: 0;
              font-size: 16px;
            }

            :global(.Error_File) {
              font-size: 13px !important;
              color: red;
              padding: 0 !important;
              margin-top: 15px;
            }

            :global(.prescription_header span) {
              padding: 7px 20px;
              border: medium none;
              padding: 7px 20px;
              color: rgb(255, 255, 255);
              background: ${THEME_COLOR};
              // font-weight: 500;
              margin-left: 20px;
              cursor: pointer;
              font-size: 13px;
              height: 35px !important;
              display: block;
            }

            :global(.confromslot) {
              height: 35px;
              border: none;
              padding: 1px 15px;
              border-radius: 3px;
              font-size: 12px;
              color: ${WHITE_COLOR};
              background: ${THEME_COLOR};
              width: auto;
              margin-top: 20px;
            }

            :global(.past-prescription) {
              font-size: 13px;
              color: ${THEME_COLOR};
              // font-weight: 500;
              cursor: pointer;
              border-width: medium;
              border-style: none;
              border-color: initial;
              border-image: initial;
              padding: 7px 20px;
              border: 1px solid ${THEME_COLOR};
              background: transparent;
            }

            :global(.tick-container) {
              background: ${THEME_COLOR};
              width: 18px;
              height: 18px;
              display: flex;
              align-items: center;
              justify-content: center;
              border-radius: 4px;
              position: absolute;
              right: 8px;
              top: 2px;
              border-radius: 50%;
            }

            :global(.card_header) {
              font-size: 14px;
              padding-top: 15px;
            }

            :global(.prescrption_show) {
              font-size: 13px;
              height: 70px;
              overflow-y: hidden;
              position: absolute;
              margin-left: 0px;
              width: 74%;
            }

            :global(.addCardBtnpay) {
              height: 35px;
              font-size: 12px;
              width: 100%;
              color: ${WHITE_COLOR} !important;
              margin-top: 5px;
              border-width: initial;
              border-style: none;
              border-color: initial;
              border-image: initial;
              padding: 1px 15px;
              border-radius: 3px;
              background: ${THEME_COLOR};
            }

            :gloabl(.addCardBtnpaydisabled) {
              height: 35px;
              font-size: 12px;
              width: 30%;
              margin-top: 5px;
              border: none;
              padding: 1px 15px;
              border-radius: 3px;
              background: #eaeaea;
              color: ${BLACK_COLOR};
            }

            :global(.redcir) {
              color: red;
            }

            :gloabl(.conformtimebtn) {
              height: 35px;
              border: none;
              padding: 1px 15px;
              border-radius: 3px;
              font-size: 12px;
              color: ${WHITE_COLOR};
              background: ${THEME_COLOR};
              width: 20%;
              margin-top: 5px;
            }

            :global(.addCardBtn) {
              position: absolute;
              left: 20px;
              width: 100%;
              background: ${WHITE_COLOR};
              color: ${THEME_COLOR};
              font-size: 11px;
              //font-weight: 600;
              padding: 5px;
              border: 1px solid ${THEME_COLOR};
              height: 35px;
              border-radius: 24px;
            }

            :global(.view-link) {
              background: rgba(0, 0, 0, 0.3);
              text-align: center;
              width: 100px;
              position: absolute;
              font-size: 12px;
              bottom: 25px;
              /* right: 8px; */
              height: 20px;
              display: flex;
              align-items: center;
              justify-content: center;
              border-radius: 4px;
              color: #fff;
              margin: 0 5px;
              margin-left: 0;
            }

            :global(.upload_userdata) {
              cursor: pointer;
            }

            :global(.upload_userdata label) {
              margin: 0;
            }

            :global(.presc-image) {
              cursor: pointer;
              height: 100px;
              width: 100px;
              border-radius: 4px;
              object-fit: contain;
            }

            :global(.skip_Prescription) {
              height: 35px !important;
              padding: 1px 15px !important;
              border-radius: 1px !important;
              font-size: 15px !important;
              font-weight: 500 !important;
              background: ${WHITE_COLOR} !important;
              width: 100px !important;
              color: ${THEME_COLOR} !important;
              border: 1px solid ${THEME_COLOR} !important;
              margin-left: 20px;
            }

            :global(.main_cardata) {
              margin: 0px;
              border: 1px solid rgb(225, 225, 225);
              padding: 2px 10px;
              border-radius: 6px;
            }

            :global(.slot_timing) {
              color: #999;
              font-weight: 400;
              margin-left: 10px;
            }

            :global(.active_card) {
              border: 1px solid ${THEME_COLOR} !important;
              background: rgb(248, 248, 248) none repeat scroll 0% 0% !important;
            }

            :global(.card_details) {
              font-size: 14px;
            }

            .stepperContainer :global(.MuiPaper-root > div:nth-child(3)) {
              min-height: 100px;
            }

            .stepperContainer
              :global(.MuiStepConnector-line, .MuiStepContent-root) {
              border: none !important;
            }

            .stepperContainer
              :global(.MuiStep-root.MuiStep-vertical.MuiStep-completed) {
              padding: 15px 25px 60px 25px;
            }

            .stepperContainer
              :global(.MuiStepConnector-root.MuiStepConnector-vertical.MuiStepConnector-active) {
              margin-left: 0 !important;
              padding: 0 0 15px;
            }

            :global(.MuiStepConnector-vertical) {
              padding: 0 0 15px !important;
            }

            .stepperContainer :global(.MuiStep-root.MuiStep-vertical) {
              background: #fff;
              box-shadow: 0px 1px 6px rgba(0, 0, 0, 0.1);
              padding: 25px;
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

            :global(.wallet_checkbox > label) {
              position: relative;
            }

            :global(.wallet_checkbox > label > span:nth-child(1)) {
              position: absolute;
              top: -29px;
              left: -30px;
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
              width: 100px;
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

            .stepperContainer
              :global(.container input:checked ~ .checkmark:after) {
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
              border-radius: 2px;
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
              margin-top: 5px;
            }

            :global(.conformBtndisabled) {
              height: 35px;
              font-size: 12px;
              width: 30%;
              margin-top: 5px;
              border: none;
              padding: 1px 15px;
              border-radius: 3px;
              background: #eaeaea;
              color: ${BLACK_COLOR};
            }

            .stepperContainer :global(.conformWalletBtn) {
              height: 35px;
              position: absolute;
              left: 20px;
              border: none;
              padding: 1px 9px;
              border-radius: 4px;
              font-size: 12px;
              color: ${BLACK_COLOR};
              background: ${THEME_COLOR};
              width: 100%;
              margin-top: 5px;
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
              height: 30px;
              width: 55%;
              font-size: 13px;
              margin: 10px 0;
              border: none;
              padding: 1px 15px;
              color: #fff;
              background: ${THEME_COLOR};
              border-radius: 3px;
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
              justify-content: space-between;
            }

            .paymentInputSec,
            .cardselectionSec {
              padding: 0 0 15px 0;
            }

            .paymentInputSec h6,
            .cardselectionSec h6 {
              font-size: 15px;
              //font-weight: 600;
              text-transform: capitalize;
            }

            :global(.paymentInputSec .FormInput .inputBox) {
              display: block;
              width: 40%;
              height: 38px;
              padding: 2px 8px;
              font-size: 12px;
              line-height: 1.5;
              color: #495057;
              background-color: #fff;
              background-clip: padding-box;
              border: 1px solid ${GREY_VARIANT_7};
              border-radius: 3px;
              transition: border-color 0.15s ease-in-out,
                box-shadow 0.15s ease-in-out;
            }
            .FormInput {
              position: relative;
              padding: 10px 0;
            }

            .dropdownInput {
              width: 60px;
              height: 38px !important;
            }

            .paymentInputSec .FormInput label {
              letter-spacing: 0.5px !important;
              float: left;
              font-size: 12px;
              // font-weight: 500;
              color: ${BLACK_COLOR};
            }

            :global(.paymentInputSec .inputBox:focus) {
              color: #495057;
              background-color: #fff;
              outline: 0;
              box-shadow: none;
            }

            .cardDetailSec {
              border: 1px solid ${GREY_VARIANT_4};
              padding: 10px;
              position: relative;
            }

            @media only screen and (max-width: 992px) {
              :global(.main_cardata) {
                width: fit-content;
                border-radius: 6px;
              }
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
    userDoc: state.userDoc,
    bonusPoint: state.bonusPoint,
  };
};

export default connect(mapStateToProps)(withStyles(styles)(ActualStepper));
