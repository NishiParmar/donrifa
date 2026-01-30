import React from "react";
import _JSXStyle from "styled-jsx/style";
import { connect } from "react-redux";

// Scss
// import "../../../public/scss/signupmodel.scss";

// Content Components
import Context from "../../../context/context";
import Wrapper from "../../../hoc/wrapper";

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
  BLACK_COLOR,
  FONT_FAMILY_LIGHT,
  FONT_FAMILY2,
  FONT_FAMILY3_REGULAR,
  FONT_FAMILY_NEWS,
} from "../../../lib/config";

// Material-UI Components
import { withStyles } from "@material-ui/core/styles";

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
import Model from "../../../components/model/model";
import CircularUnderLoad from "../../../components/loader/circular-loader";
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

class ManageAddress extends React.Component {
  state = {
    activeStep: 0,
    dropdown: false,
    address: false,
    useraddcart: false,
    type: 0,
    signUpPayload: {},
    selectedAddress: "",
    loadingMsg: false,
    CurrentStepper: 1,
  };

  componentDidMount() {
    this.setState({
      dropdown: true,
    });
    this.handleUserAddress();
    // getLocation(); // get current location using geo location

    this.props.dispatch(getCurrentLocation());
  }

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
    const {locale} = this.props;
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
              message: locale?.Addressdeleted,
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
              message: locale?.Someerroeocuured,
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
    this.setState({ address: false, selectedAddress:"" });
  };

  // Function to get Address
  handleUserAddress = () => {
    this.setState({ AddressLoading: true })
    getAddress().then((data) => {
      this.setState({ UserAddress: data.data.data, AddressLoading: false }, () => { });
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
    this.setState({ CurrentStepper: event.target.value }, () => { });
  };

  render() {
    const { cartProducts, userProfileData, currentLocation,locale } = this.props;
    const { activeStep, UserAddress, type, loading, CurrentStepper } =
      this.state;
    const Checkout = (
      <CheckoutAddress
        handleAddressModel={this.closeaddressdrawer}
        UserAddress={this.state.UserAddress}
        type={type}
        signUpPayload={this.state.signUpPayload}
        selectedAddress={this.state.selectedAddress}
        selectedFlag ={this.state.selectedAddress?.countryCode}
        handleUserAddress={this.handleUserAddress}
        cartProducts={cartProducts}
        currentLocation={currentLocation}
        locale={locale}
      />
    );

    return (
      <Wrapper>
        <Context.Consumer>
          {(context) => {
            const { locale } = this.props;
            return (
              <Wrapper>
                {/* Body Module */}
                <div className="p-0 col-12 manage_address_content">
                  <div className="d-flex justify-content-between align-items-center">
                    <h6 style={{ fontFamily:FONT_FAMILY2, fontSize: "20px" }}>{locale.savedAddresses}</h6>
                    <button className="add_address  text-capitalize" onClick={this.openaddressdrawer}>
                    {locale.AddNewAddress}
                    </button>
                  </div>

                  {this.state.AddressLoading
                    ?
                    <>
                      <div
                        className="col-12 d-flex loderSection justify-content-center align-items-center"
                        style={{ height: "80vh" }}
                      >
                        <CircularUnderLoad
                          loaderStyle={{
                            color: THEME_COLOR,
                          }}
                          thickness={3}
                        />
                      </div>
                    </> :
                    UserAddress && UserAddress.length > 0 ? (
                      <div className="row">
                        {UserAddress && UserAddress.length > 0
                          ? UserAddress.map((data, index) => (
                            <div key={index} className="pt-3 col-12">
                              <div className="delivery_address">
                                {/* <p className="mb-1">{data.taggedAs}</p> */}
                                <div className="col-12">
                                  <div className="row pt-1">
                                    <div className="col-auto">
                                      <div className="box_setting">
                                        {data.taggedAs}
                                      </div>
                                    </div>
                                    <div className="col-8">
                                      <div className="p-0 col-12">
                                        <div className="row align-items-center">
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
                                        </div>
                                      </div>
                                      <p className="m-0 mobile_address">
                                        {data.mobileNumber}
                                      </p>
                                      {data.countryCode == "AE" ? (
                                        <p className="m-0 address-text my-2">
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
                                            {/* {data.locality},{" "}  */}
                                        </p>
                                      ) : (
                                        <p className="m-0 address-text my-2">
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
                                          {locale.Landmark} : {data.landmark}
                                        </p>
                                      ) : (
                                        ""
                                      )}
                                    </div>

                                    <div className="col button_css align-i">
                                      <div className="p-0">
                                        {data.default ? (
                                          <button
                                            style={{
                                              background: THEME_COLOR,
                                              color: "#464646",
                                              borderColor: THEME_COLOR,
                                              borderRadius: "4px",
                                              fontSize:"16px",
                                              fontFamily:FONT_FAMILY3_REGULAR
                                            }}
                                          >
                                            {locale.Default}
                                          </button>
                                        ) : (
                                          <button
                                            onClick={this.handledeafultaddress.bind(
                                              this,
                                              data
                                            )}
                                            style={{
                                              borderRadius: "4px"
                                            }}
                                          >
                                            {locale.makeDefault}
                                          </button>
                                        )}
                                      </div>
                                      <div className="">
                                        <div className="row float-right">
                                          <div className="col-auto nameStyle" onClick={() =>
                                            this.openeditaddressdrawer(data)
                                          }>
                                            {/* <img
                                              src={Edit}
                                              
                                              className="editIcon"
                                            /> */}
                                            {locale.editbtn}
                                          </div>
                                          <div className="col-auto pl-0 nameStyle" onClick={() =>
                                            this.handleDeleteAddress(data)
                                          }>
                                            {/* <img
                                            src={Delete}
                                            onClick={() =>
                                              this.handleDeleteAddress(data)
                                            }
                                            className="deleteIcon"
                                          /> */}
                                           {locale.deletebtn}
                                          </div>
                                        </div>
                                      </div>
                                    </div>
                                  </div>
                                </div>

                              </div>
                            </div>
                          ))
                          : " "}
                      </div>
                    ) : (
                      <div className="no_address">
                        <img src={No_Address} width="200px" height="200px" alt=""/>
                        <h6>{locale.NOAddress}</h6>
                        <button
                          className="addressButton"
                          onClick={this.openaddressdrawer}
                        >
                          {locale.addnewaddress}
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
                    {Checkout}
                  </Model>

                  <ConfirmationDialog
                    onRef={(ref) => (this.DeleteAddressConf = ref)}
                    title={locale.DeleteAddress}
                    message={
                      locale.DeleteAddMsg
                    }
                    onConfirmation={this.deleteAddress}
                    onCancellation={this.closeConfirmationDialog}
                  />
                </div>
              </Wrapper>
            );
          }}
        </Context.Consumer>
        <style jsx>
          {`
            .ManageAddressDetails {
              background: ${BG_LightGREY_COLOR};
              padding: 15px;
            }

            .manage_address_content {
              // padding: 0 20px !important;
            }

            .mobile_address {
              color: rgb(122, 122, 122);
              font-size: 0.79vw;
              font_family:${FONT_FAMILY3_REGULAR};
            }
            .nameStyle{
              font-size:0.856vw;
              color: #6D6D6D;
              font-family: ${FONT_FAMILY2};
            }
            .delivery_address {
              border: 1px solid #E0E2E5;
              padding: 0.987vw;
              background-color: rgb(255, 255, 255);
              border-radius: 8px;
              height: 9.875vw;
              cursor: pointer;
              // height: 100%;
            }

            .address_btn {
              position: absolute;
              bottom: 10px;
              width: 92%;
            }
            .button_css{
              display: flex;
              align-items: flex-end;
              flex-direction: column;
              justify-content: space-between;
              width: 19%;
            }
            .delivery_address p:nth-child(1) {
              font-size: 14px;
              font-family:${FONT_FAMILY2}
            }
            .add_address{
              border: none;
              background: ${THEME_COLOR};
              color: #464646;
              height: 2.304vw;
              width: 13.167vw;
              border-radius: 4px;
              font-family: ${FONT_FAMILY2};
              font-size:16px;
            }
            .box_setting{
               background: #fff8f0 0%0%no-repeat padding-box;
              border: 1px solid #FDF8E2;
              -webkit-border-radius: 10px;
              -moz-border-radius: 10px;
              border-radius: 10px;
              opacity: 1;
              height: 7.242vw;
              display: -webkit-box;
              display: -webkit-flex;
              display: -moz-box;
              display: -ms-flexbox;
              display: flex;
              -webkit-box-pack: center;
              -webkit-justify-content: center;
              -moz-box-pack: center;
              -ms-flex-pack: center;
              justify-content: center;
              -webkit-box-align: center;
              -webkit-align-items: center;
              -moz-box-align: center;
              -ms-flex-align: center;
              align-items: center;
              color: #FECB02;
              font-size: .987vw;
              //font-weight: 600;
              width: 7.9vw;
}

            .delivery_address .address-text {
              color: black;
              font-size: 0.856vw;
              overflow: hidden;
              display: -webkit-box;
              -webkit-line-clamp: 3;
              -webkit-box-orient: vertical;
              text-overflow: ellipsis;
              width: 59%;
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
              color: ${BLACK_COLOR};
              height: 40px;
              width: 200px;
              margin-top: 15px;
              border-radius: 4px;
              font-size: 0.922vw;
            }
            .delivery_address button {
              border: 1px solid black;
              color: black;
              background: white;
              border-radius: 20px;
              font-size: 0.724vw;
              padding: 5px 5px 2px;
              cursor: pointer;
              text-transform: uppercase;
              letter-spacing: 0.3px;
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
              font-size: 0.922vw !important;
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
              font-size: 10px !important;
              font-weight: 400 !important;
              border-radius: 2px;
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
  };
};

export default connect(mapStateToProps)(withStyles(styles)(ManageAddress));
