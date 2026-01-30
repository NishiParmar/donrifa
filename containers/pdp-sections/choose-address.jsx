import React from "react";
import _JSXStyle from "styled-jsx/style";
import { connect } from "react-redux";

// Scss
// import "../../public/scss/signupmodel.scss";

// Content Components
import Context from "../../context/context";
import Wrapper from "../../hoc/wrapper";
import Radio from "@material-ui/core/Radio/Radio";
// Re-usable Component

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
} from "../../lib/config";

// Material-UI Components
import { withStyles } from "@material-ui/core/styles";
import CircularProgress from "@material-ui/core/CircularProgress";
// imported Components
import CheckoutAddress from "../../containers/checkout/checkout-address";
import {
    getAddress,
    deleteddress,
    deafultAddress,
} from "../../services/address";
import Authmodals from "../../containers/authmodals/index";
import ConfirmationDialog from "../../containers/dialogs/confirmation-dialogs";
import { getCurrentLocation } from "../../redux/actions/location/location";
import Model from "../../components/model/model";
import { setCookie } from "../../lib/session";
import Button from "../../components/button/button";
import {SHOW_SNACKBAR} from "../../redux/actions/actionTypes"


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
        showAll: false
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

    showAllAddress = () => {
        this.setState({ showAll: true })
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
            this.setState({ address: true, selectedAddress:"" });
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
                    addressLoad: false
                });

                let DefaultAddress =
                    this.props.deliveryAddress

                this.setState(
                    {
                        addressid: DefaultAddress._id,
                        selectedAddress: DefaultAddress,
                    },

                );
            })
            .catch((err) => {
                this.setState({
                    // UserAddress: [],
                    addressLoad: false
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
        this.setState({ CurrentStepper: event.target.value }, () => { });
    };

    render() {
        const { cartProducts, currentLocation } = this.props;
        const { UserAddress, type, loaded, addressLength } = this.state;
        return (
            <Wrapper>
                <Context.Consumer>
                    {(context) => {
                        const { locale } = this.props;
                        return (
                            <Wrapper>
                                {loaded ? (
                                    <div className="p-0 mt-3 col-12 ">
                                        <p
                                            className="m-0 AddAddress"
                                            onClick={this.openaddressdrawer}
                                        >
                                            {" "}
                                            + Add Address
                                        </p>

                                        {UserAddress && UserAddress.length > 0 ? (
                                            this.state.showAll ?
                                                <div className="row manage_address_content">
                                                    {UserAddress && UserAddress.length > 0
                                                        ? UserAddress.map((data, index) => (
                                                            <div key={index} className="pt-3 col-12">
                                                                <div
                                                                    className={
                                                                        this.props.addressid === data._id
                                                                            ? "active_address delivery_address"
                                                                            : "delivery_address"
                                                                    }
                                                                    onClick={() =>
                                                                        this.props.handleSelectedAddress(data)
                                                                    }
                                                                >
                                                                    <div className="redioStyle">
                                                                        <Radio
                                                                            checked={
                                                                                this.props.addressid === data._id
                                                                            }
                                                                            onChange={() =>
                                                                                this.props.handleSelectedAddress(data)
                                                                            }
                                                                            value={this.props.addressid}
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
                                                                                    <div className="col-auto nameStyle" onClick={() =>
                                                                                        this.openeditaddressdrawer(data)
                                                                                    }>

                                                                                        Edit
                                                                                    </div>

                                                                                </div>
                                                                            </div>
                                                                        </div>
                                                                    </div>

                                                                    <p className="m-0 mobile_address pt-2">
                                                                       {"+"} {data.mobileNumberCode}  {data.mobileNumber}
                                                                    </p>
                                                                    <p className="m-0 address-text my-2">
                                                                        {data.flatNumber &&
                                                                            data.flatNumber.length > 0
                                                                            ? data.flatNumber
                                                                            : ""}{" "}
                                                                        {data.addLine1}, {data.locality},{" "}
                                                                        {data.city}, {data.state}, {data.pincode},{" "}
                                                                        {data.country}.
                                                                    </p>

                                                                    {data.landmark && data.landmark.length > 0 ? (
                                                                        <p className="m-0 mobile_address text-truncate">
                                                                            Landmark : {data.landmark}
                                                                        </p>
                                                                    ) : (
                                                                        ""
                                                                    )}

                                                                </div>
                                                            </div>
                                                        ))
                                                        : " "}
                                                </div>
                                                : <div className="row">
                                                    {UserAddress && UserAddress.length > 0
                                                        ? UserAddress.map((data, index) => (
                                                            index > 2 ? '' :
                                                                <div key={index} className="pt-3 col-12">
                                                                    <div
                                                                        className={
                                                                            this.props.addressid === data._id
                                                                                ? "active_address delivery_address"
                                                                                : "delivery_address"
                                                                        }
                                                                        onClick={() =>
                                                                            this.props.handleSelectedAddress(data)
                                                                        }
                                                                    >
                                                                        <div className="redioStyle">
                                                                            <Radio
                                                                                checked={
                                                                                    this.props.addressid === data._id
                                                                                }
                                                                                onChange={() =>
                                                                                    this.props.handleSelectedAddress(data)
                                                                                }
                                                                                value={this.props.addressid}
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
                                                                                        <div className="col-auto nameStyle" onClick={() =>
                                                                                            this.openeditaddressdrawer(data)
                                                                                        }>

                                                                                            Edit
                                                                                        </div>

                                                                                    </div>
                                                                                </div>
                                                                            </div>
                                                                        </div>

                                                                        <p className="m-0 mobile_address pt-2">
                                                                           {"+"} {data.mobileNumberCode}  {data.mobileNumber}
                                                                        </p>
                                                                        <p className="m-0 address-text my-2">
                                                                            {data.flatNumber &&
                                                                                data.flatNumber.length > 0
                                                                                ? data.flatNumber
                                                                                : ""}{" "}
                                                                            {data.addLine1}, {data.locality},{" "}
                                                                            {data.city}, {data.state}, {data.pincode},{" "}
                                                                            {data.country}.
                                                                        </p>

                                                                        {data.landmark && data.landmark.length > 0 ? (
                                                                            <p className="m-0 mobile_address text-truncate">
                                                                                Landmark : {data.landmark}
                                                                            </p>
                                                                        ) : (
                                                                            ""
                                                                        )}

                                                                    </div>
                                                                </div>
                                                        ))
                                                        : " "}
                                                </div>
                                        ) : (
                                            this.state.addressLoad ?
                                                <>
                                                    <div
                                                        className="position-absolute col-12 d-flex justify-content-center align-items-center"
                                                        style={{ height: "100vh" }}
                                                    >
                                                        <CircularProgress />
                                                    </div>
                                                </>
                                                :
                                                <div className="no_address">
                                                    <img src={No_Address} width="200px" height="200px" alt=""/>
                                                    <h6>No Address found!</h6>
                                                    <button
                                                        className="addressButton"
                                                        onClick={this.openaddressdrawer}
                                                    >
                                                        + Add Address
                                                    </button>
                                                </div>
                                        )}
                                        {this.state.showAll ? " " :
                                            UserAddress && UserAddress.length > 3 ?
                                                <div className="button__" onClick={this.showAllAddress}>See All</div>
                                                : ""
                                        }
                                        {/* AuthModel Module */}
                                        <Authmodals onRef={(ref) => (this.AuthRef = ref)} />

                                        {/* Checkout Address Drawer */}
                                        <Model
                                            open={this.state.address}
                                            onClose={this.closeaddressdrawer}
                                        >
                                            <CheckoutAddress
                                                onClose={this.closeaddressdrawer}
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
                                            title={"Delete Address"}
                                            message={
                                                "Are you sure you want to delete this address from your address list ?"
                                            }
                                            onConfirmation={this.deleteAddress}
                                            onCancellation={this.closeConfirmationDialog}
                                        />
                                    </div>
                                ) : (
                                    ""
                                )}
                               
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
                height: 62vh;
                overflow-y: auto;
                width: 100%;
                overflow-x: hidden;
            
            }
            .button__{
                font-size : 12px;
                color :${THEME_COLOR};
                float: right;
                padding-top: 1px;
                cursor:pointer;
            }
            .mobile_address {
              color: black;
              font-size: 12px;
              font-family: ${FONT_FAMILY2};

            }
            .header_container__ {
              margin-top: 20px;
              background: rgb(247, 248, 255);
              padding: 10px;
              border-radius: 6px;
            }
            .nameStyle{
              font-size:13px;
              color: #6D6D6D;
              font-family: ${FONT_FAMILY2};
            }
            .header_container__ h5 {
              margin: 0px;
              font-size: 18px;
              font-family: ${FONT_FAMILY2};
            }
            :global(.continue) {
              background: ${THEME_COLOR};
              color: #ffffff;
              border: none;
              padding: 5px 16px !important;
              border-radius: 17px ;
              font-size: 12px;
            
            }
            .delivery_address {
              border: 1px solid #9999997d;
              padding: 15px;
              background-color: rgb(255, 255, 255);
              border-radius: 8px;
              height: auto;
              padding-left: 45px;
              // height: 100%;
              cursor: pointer;
            }
            .AddAddress {
              color: ${THEME_COLOR};
              font-size: 14px;
              //font-weight: 600;
              cursor: pointer;
              position: absolute;
              right: 6px;
              top: -64px;
            }
            :global(.MuiDialog-paper){
                overflow-y: inherit !important;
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
              font-family: ${FONT_FAMILY_NEWS}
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
              color: black;
              background: white;
              border-radius: 20px;
              font-size: 11px;
              width: 100%;
              padding: 5px 0;
              //font-weight: 600;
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
              font-size: 14px !important;
              // font-weight: 500;
              margin: 0;
              text-transform: capitalize;
              // margin-top: 30px;
            }

            :global(.caridtitle) {
              font-size: 14px;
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
