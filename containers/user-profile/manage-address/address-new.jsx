import React from "react";
import _JSXStyle from "styled-jsx/style";
import { connect } from "react-redux";

// Scss
// import "../../../public/scss/signupmodel.scss";

// Content Components
import Wrapper from "../../../hoc/wrapper";
import Radio from "@material-ui/core/Radio/Radio";
// Re-usable Component
import Button from "../../../components/button/button";
import MainDrawer from "../../../components/Drawer/Drawer";

// Config
import {
  GREY_VARIANT_1,
  BG_LightGREY_COLOR,
  Edit,
  Delete,
  THEME_COLOR,
  WHITE_COLOR,
  No_Address,
  FONT_FAMILY2,
  FONT_FAMILY_NEWS,
  FONT_FAMILY3_REGULAR,
  FONT_FAMILY_LIGHT,
} from "../../../lib/config";

// Material-UI Components
import { withStyles } from "@material-ui/core/styles";
import CircularProgress from "@material-ui/core/CircularProgress";
// imported Components
import CheckoutAddress from "../../../containers/checkout/new-address";
import {
  getAddress,
  deleteddress,
  deafultAddress,
} from "../../../services/address";
import Authmodals from "../../../containers/authmodals/index";
import ConfirmationDialog from "../../../containers/dialogs/confirmation-dialogs";
import { getLocation } from "../../../lib/location/geo-location";
import CustomSnackbar from "../../../components/snackbar/snackbar";
import { getCurrentLocation } from "../../../redux/actions/location/location";

// Card Components
import CreditCardInput from "react-credit-card-input";
import { getCartAction, setActionCart } from "../../../redux/actions/cart/cart";
import { countDeliveryFee } from "../../../services/cart";
import {
  addressDefaulyKey,
  setDeliveryFees,
} from "../../../redux/actions/deliveryFees/deliveryFees";
import Model from "../../../components/model/model";
import { setCookie } from "../../../lib/session";
import { SHOW_SNACKBAR } from "../../../redux/actions/actionTypes";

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

// Add New  - 0
// Edit - 1
let fetchDeliveryFees;
class ManageAddress extends React.Component {
  state = {
    activeStep: 0,
    address: false,
    useraddcart: false,
    type: 0,
    signUpPayload: {},
    selectedAddress: "",
    loadingMsg: false,
    CurrentStepper: 1,
    loaded: false,
    addressLoad: true,
  };

  componentDidMount() {
    this.setState({
      loaded: true,
    });

    this.handleUserAddress();
    // getLocation(); // get current location using geo location
    this.props.dispatch(getCurrentLocation());
    // this.props.dispatch(getCartAction());
  }

  handleSelectedAddress = (data) => {
    this.setState(
      {
        addressid: data._id,
        selectedAddress: data,
      },
      () => this.handleOrder(),
      setCookie("addressid", this.state.addressid)
    );
  };

  // Deafult Address API Call
  handledeafultaddress = (data) => {
    if (data) {
      let DeafultAddress = {
        addressId: data._id,
      };

      deafultAddress(DeafultAddress)
        .then((data) => {
          this.handleUserAddress();
        })
        .catch((err) => { });
    }
  };

  handleNext = () => {
    this.setState((state) => ({
      activeStep: state.activeStep + 1,
    }));
  };

  handleBack = () => {
    this.setState((state) => ({
      activeStep: state.activeStep - 1,
    }));
  };

  handleReset = () => {
    this.setState({
      activeStep: 0,
    });
  };

  // Function to open a Model
  handleAuthOpen = () => {
    this.AuthRef.openAuthmodal();
  };

  openaddressdrawer = () => {
    // this.handleType(0);
    this.setState({ type: 0 }, () => {
      this.setState({ address: true, selectedAddress: "" });
    });
  };

  openeditaddressdrawer = (data) => {
    // this.handleType(1);
    this.setState({ type: 1 }, () => {
      this.setState({ address: true, selectedAddress: data });
    });
  };

  // Function to Delete Address
  handleDeleteAddress = (data) => {
    this.setState({ addressToDelete: data }, () => {
      this.DeleteAddressConf.openmodal();
    });
  };

  deleteAddress = () => {
    this.startLoading();

    const data = this.state.addressToDelete;

    if (data) {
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
          this.closeConfirmationDialog();
          this.handleUserAddress();
          this.stopLoading();
        })
        .catch((err) => {
          this.props.dispatch({
            type:SHOW_SNACKBAR,
            data:{
              message: "Some erroe ocuured.",
              variant: "warning",
              timeout: 3000,
              horizontal: "left",
              vertical: "bottom",
              open:true,
            }
          });
          this.closeConfirmationDialog();
          this.stopLoading();
        });
    }
  };

  closeConfirmationDialog = () => {
    this.DeleteAddressConf.closemodal();
  };

  closeaddressdrawer = () => {
    this.setState({ address: false });
  };

  // Function to get Address
  handleUserAddress = () => {
    getAddress()
      .then((data) => {
        this.setState({
          UserAddress:
            data && data.data && data.data.data ? data.data.data : [],
          addressLength:
            data && data.data && data.data.data ? data.data.data.length : [],
          addressLoad: false,
        }, () => {
          let DefaultAddress =
            this.state.UserAddress && this.state.UserAddress.length > 0
              ? this.state.UserAddress.find((address, index) => {
                return address.default ? address : null;
              })
              : "";
          if (DefaultAddress?._id) {
            this.setState(
              {
                addressid: DefaultAddress._id,
                selectedAddress: DefaultAddress,
              },
              () => {
                this.props.dispatch(addressDefaulyKey(this.state.addressid)); // Address Default Key
                this.handleOrder();
              }
            );
          }
        });



      })
      .catch((err) => {
        this.setState({
          UserAddress: [],
          addressLoad: false,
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

  handleOrder = () => {
    const { cartData, myCart } = this.props;

    if (cartData && cartData.confirmOrder == 1) {
      this.props.dispatch(
        setActionCart("deliveryAddress", this.state.selectedAddress)
      );
    } else if (cartData && cartData.confirmOrder == 2) {
      this.props.dispatch(
        setActionCart("billingAddress", this.state.selectedAddress)
      );
    } else {
      this.props.dispatch(
        setActionCart("deliveryAddress", this.state.selectedAddress)
      );
      this.props.dispatch(
        setActionCart("billingAddress", this.state.selectedAddress)
      );
    }

    countDeliveryFee(myCart._id, this.state.selectedAddress._id)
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
            this.props.dispatch(getCartAction());
          }
        );
      })
      .catch((err) => { });
  };

  handleOpenCartDrawer = () => {
    this.setState({ useraddcart: true });
  };

  handleCloseCartDrawer = () => {
    this.setState({ useraddcart: false });
  };

  handlePaymentChange = (event) => {
    this.setState({ CurrentStepper: event.target.value }, () => { });
  };

  render() {
    const { cartProducts, currentLocation,locale} = this.props;
    const { UserAddress, type, loaded } = this.state;
    return (
      <Wrapper>
        <Wrapper>
                {loaded ? (
                  <div className="p-0 col-12 manage_address_content cart_sticky">
                    <div className="header_container__ d-flex justify-content-between align-items-center">
                      <h5>{locale?.Address}</h5>
                      <p
                        className="m-0 AddAddress"
                        onClick={this.openaddressdrawer}
                      >
                        {" "}
                        {locale?.addnewaddress}
                      </p>
                    </div>

                    {UserAddress && UserAddress.length > 0 ? (
                      <div className="row">
                        {UserAddress && UserAddress.length > 0
                          ? UserAddress.map((data, index) => (
                            <div key={index} className="pt-3 col-12">
                              <div
                                className={
                                  this.state.addressid === data._id
                                    ? "active_address delivery_address"
                                    : "delivery_address"
                                }
                                onClick={() =>
                                  this.handleSelectedAddress(data)
                                }
                              >
                                <div className="redioStyle">
                                  <Radio
                                    checked={
                                      this.state.addressid === data._id
                                    }
                                    onChange={() =>
                                      this.handleSelectedAddress(data)
                                    }
                                    value={this.state.addressid}
                                    color="primary"
                                    style={{ padding: "4px" }}
                                  />
                                </div>
                                <div className="p-0 col-12">
                                  <div className="row align-items-center justify-content-between">
                                    <div className="d-flex align-items-center">
                                      <div className="col-auto">
                                        <p className="addressTitle">
                                          {data.name ? (
                                              data.name
                                          ) : (
                                <>
                                              {data.firstName}
                                              {" "}
                                              {data.lastName}
                                              </>
                                          )}
                                        </p>
                                      </div>
                                      <div className="p-0 text-center col-auto">
                                        <p className="addressTitle markaddress">
                                          {data.taggedAs}
                                        </p>
                                      </div>
                                    </div>
                                    <div className="pr-4">
                                      <div className="row ">
                                        <div
                                          className="col-auto nameStyle"
                                          onClick={() =>
                                            this.openeditaddressdrawer(data)
                                          }
                                        >
                                          {locale?.editbtn}
                                        </div>
                                        {this.state.selectedAddress?._id !== data._id && <div
                                          className="col-auto nameStyle"
                                          onClick={() =>
                                            this.handleDeleteAddress(data)
                                          }
                                        >
                                          {locale?.Remove}
                                        </div>}
                                      </div>
                                    </div>
                                  </div>
                                </div>

                                <p className="m-0 mobile_address">
                                  {"+"}{data.mobileNumberCode} {data.mobileNumber}
                                </p>

                                

                                <div className="col-12 ">
                                  <div className="row ">
                                    <div className="col-9 pl-0">
                                      <>
                                      {data.countryCode == "AE" ? (
                                        <p className="m-0 address-text addressLine my-2">
                                    {data.flatNumber && data.flatNumber.length > 0
                                      ? (
                                        <>
                                          {data.flatNumber},{" "}
                                        </>
                                      )
                                      : ""}
                                    {data.addLine1 && data.addLine1.length > 0
                                      ? (
                                        <>
                                          {data.addLine1},{" "}
                                        </>
                                      )
                                      : ""}
                                      {data.city && data.city.length > 0
                                      ? (
                                        <>
                                          {data.city},{" "}
                                        </>
                                      )
                                      : ""}
                                      {data.emiratesRegionName && data.emiratesRegionName.length > 0
                                      ? (
                                        <>
                                          {data.emiratesRegionName},{" "}
                                        </>
                                      )
                                      : ""}
                                      {data.pincode && data.pincode.length > 0
                                      ? (
                                        <>
                                          {data.pincode},{" "}
                                        </>
                                      )
                                      : ""}
                                      {data.country && data.country.length > 0
                                      ? (
                                        <>
                                          {data.country}
                                        </>
                                      )
                                      : ""}.
                              
                                  </p>
                                     ) : (
                                       <p className="m-0 address-text addressLine my-2">
                                   

                                      {data.flatNumber && data.flatNumber.length > 0
                                      ? (
                                        <>
                                          {data.flatNumber},{" "}
                                        </>
                                      )
                                      : ""}
                                      {data.addLine1 && data.addLine1.length > 0
                                      ? (
                                        <>
                                          {data.addLine1},{" "}
                                        </>
                                      )
                                      : ""}
                                    {data.locality && data.locality.length > 0
                                      ? (
                                        <>
                                          {data.locality},{" "}
                                        </>
                                      )
                                      : ""}
                                      {data.city && data.city.length > 0
                                      ? (
                                        <>
                                          {data.city},{" "}
                                        </>
                                      )
                                      : ""}
                                      {data.state && data.state.length > 0
                                      ? (
                                        <>
                                          {data.state},{" "}
                                        </>
                                      )
                                      : ""}
                                      {data.pincode && data.pincode.length > 0
                                      ? (
                                        <>
                                          {data.pincode},{" "}
                                        </>
                                      )
                                      : ""}
                                      {data.country && data.country.length > 0
                                      ? (
                                        <>
                                          {data.country}
                                        </>
                                      )
                                      : ""}.
                                      </p>
                                     )}

                                    {data.landmark && data.landmark.length > 0 ? (
                                      <p className="m-0 mobile_address text-truncate">
                                        {locale?.landmarkaddress} : {data.landmark}
                                      </p>
                                    ) : (
                                      ""
                                    )}
                              </>





                                    </div>
                                    <div className="col-3 pr-0">
                                      {data.default ? (
                                        <button
                                          style={{
                                            background: THEME_COLOR,
                                            color: "#2F2F2F",
                                            border: `1px solid ${THEME_COLOR}`,
                                            padding:"5px 20px 3px",
                                            float:"right"
                                          }}
                                        >
                                          {locale?.Default}
                                        </button>
                                      ) : (
                                        <button
                                          onClick={this.handledeafultaddress.bind(
                                            this,
                                            data
                                          )}
                                        >
                                          {locale?.makeDefault}
                                        </button>
                                      )}
                                    </div>
                                  </div>
                                </div>
                              </div>
                            </div>
                          ))
                          : " "}
                      </div>
                    ) : this.state.addressLoad ? (
                      <>
                        <div
                          className="position-absolute col-12 d-flex justify-content-center align-items-center"
                          style={{ height: "100vh" }}
                        >
                          <CircularProgress />
                        </div>
                      </>
                    ) : (
                      <div className="no_address">
                        <img src={No_Address} width="200px" height="200px" alt=""/>
                        <h6>{locale?.NOAddress}</h6>
                        <button
                          className="addressButton"
                          onClick={this.openaddressdrawer}
                        >
                          {locale?.addnewaddress}
                        </button>
                      </div>
                    )}

                    {/* AuthModel Module */}
                    <Authmodals onRef={(ref) => (this.AuthRef = ref)} />

                    {/* Checkout Address Drawer */}
                    <Model
                      open={this.state.address}
                      onClose={this.closeaddressdrawer}
                    >
                      <CheckoutAddress
                        handleAddressModel={this.closeaddressdrawer}
                        UserAddress={this.state.UserAddress}
                        type={type}
                        signUpPayload={this.state.signUpPayload}
                        selectedAddress={this.state.selectedAddress}
                        handleUserAddress={this.handleUserAddress}
                        cartProducts={cartProducts}
                        currentLocation={currentLocation}
                      />
                    </Model>

                    <ConfirmationDialog
                      onRef={(ref) => (this.DeleteAddressConf = ref)}
                      title={locale?.DeleteAddress}
                      message={locale?.DeleteAddMsg}
                      onConfirmation={this.deleteAddress}
                      onCancellation={this.closeConfirmationDialog}
                    />
                  </div>
                ) : (
                  ""
                )}
        </Wrapper>
         

        <style jsx>
          {`
            .ManageAddressDetails {
              background: ${BG_LightGREY_COLOR};
              padding: 15px;
            }
            .cart_sticky{
              top: 154px;
              position: sticky;
            }
            .manage_address_content {
              padding: 0 20px !important;
            }

            .addressLine{
              font-family:${FONT_FAMILY_LIGHT}!important;
            }

            .mobile_address {
              color: black;
              font-size: 13px;
              font-family:${FONT_FAMILY2};
            }
            .header_container__ {
              margin-top: 13px;
              background: rgb(247, 248, 255);
              padding: 0.658vw;
              border-radius: 6px;
              text-transform: uppercase;
            }
            .header_container__ h5 {
              margin: 0px;
              font-size: 18px;
              font-family: ${FONT_FAMILY2};
            }
            .nameStyle {
              font-size: 0.856vw;
              color: #6d6d6d;
              font-family: ${FONT_FAMILY2};
            }
            .delivery_address {
              border: 1px solid #9999997d;
              padding:5px 20px;
              padding: 15px;
              background-color: rgb(255, 255, 255);
              border-radius: 4px;
              height: auto;
              padding-left: 45px;
              cursor: pointer;
            }
            .AddAddress {
              color: #464646;
              font-size: 14px;
              cursor: pointer;
              font-family: ${FONT_FAMILY2}
            }
            .address_btn {
              position: absolute;
              bottom: 20px;
              width: 92%;
            }
            .redioStyle {
              position: absolute;
              left: 27px;
              top: 29px;
            }
            :global(.MuiSvgIcon-root) {
              width: 0.8em !important;
              height: 0.8em !important;
            }
            .delivery_address p:nth-child(1) {
              font-size: 14px;
              font-family: ${FONT_FAMILY2}

            }
            .active_address {
              border: 1px solid ${THEME_COLOR} !important;
            }

            .active_address > div > div > .marked_address p {
              background: #527d47;
            }
            .delivery_address .address-text {
              color: #7a7a7a;
              font-size: 12px;
              font-weight: inherit;
              overflow: hidden;
              display: -webkit-box;
              -webkit-line-clamp: 3;
              -webkit-box-orient: vertical;
              text-overflow: ellipsis;
              font-family: ${FONT_FAMILY_NEWS};
              max-width: 530px;
            }
            .no_address {
              height: 60vh;
              display: flex;
              justify-content: center;
              align-items: center;
              flex-direction: column;
            }
            .addressButton {
              border: none;
              background: ${THEME_COLOR};
              color: white;
              height: 40px;
              width: 200px;
              margin-top: 15px;
              border-radius: 24px;
              font-size: 14px;
            }
            .delivery_address button {
              border: 1px solid black;
              color: #2F2F2F;
              background: white;
              border-radius: 4px;
              float:right;
              font-size: 10px;
              cursor: pointer;
              text-transform: uppercase;
              letter-spacing: 0.3px;
              padding:5px 5px 3px;
              margin-top:20px;
            }

            .selectedaddress {
              background: #6973bf !important;
              color: #fff !important;
              font-weight: lighter !important;
              letter-spacing: 0.3px;
              border: 1px solid #fff !important;
            }

            .editIcon {
              width: 16px;
              cursor: pointer;
            }

            .deleteIcon {
              width: 16px;
              cursor: pointer;
            }

            :global(.addressTitle) {
              font-size: 14px !important;
              // font-weight: 500;
              margin: 0;
              text-transform: capitalize;
              // margin-top: 30px;
            }

            :global(.caridtitle) {
              font-size: 0.922vw;
              // font-weight: 500;
              margin: 0;
              margin-top: 20px;
            }

            :global(.markaddress) {
              // position: absolute;
              // left: 11em;
              // top: 1px;
              // bottom: 60px;
              background: #707070;
              opacity: 0.5;
              color: rgb(255, 255, 255);
              padding: 0px 5px;
              font-size: 0.658vw !important;
              font-weight: 400 !important;
              border-radius: 2px;
            }
            :global(.MuiRadio-colorPrimary.Mui-checked) {
              color: ${THEME_COLOR} !important;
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
    currentLocation: state.currentLocation,
    cartData: state.cartData,
  };
};

export default connect(mapStateToProps)(withStyles(styles)(ManageAddress));
