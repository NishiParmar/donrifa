import React from "react";
import _JSXStyle from "styled-jsx/style";
import { withRouter } from "next/router";
import Router from "next/router";
import { connect } from "react-redux";
import CustomHead from "../components/html/head";

// Wrapper Components
import Wrapper from "../hoc/wrapper";

// Imported Components
import StaticMobileHeader from "../containers/header/static-mobile-header";
import CircularProgressButton from "../components/loader/progress-loader";
import Model from "../components/model/model";
import MainDrawer from "../components/Drawer/Drawer";
import UserAddress from "../containers/mobile-checkout/userAddress";
import ConfirmationDialog from "../containers/dialogs/confirmation-dialogs";
import { redirectIfNotAuthenticatedOrder } from "../lib/auth/auth";

// Img && Color
import {
    GREEN_COLOR,
    RIGHTARROW,
    THEME_COLOR,
    WHITE_COLOR,
    Edit,
    Delete,
    FONT_FAMILY3_REGULAR,
} from "../lib/config";

// Services / Action Components
import { deafultAddress, deleteddress, getAddress } from "../services/address";
import { setCookie } from "../lib/session";
import { defaultUserAddress } from "../redux/actions/address/address";
import { getDeliveryFees } from "../services/cart";
import { setDeliveryFees } from "../redux/actions/deliveryFees/deliveryFees";
import {
    getCartAction,
    getCartInventory,
    setActionCart,
} from "../redux/actions/cart/cart";
import { getPromo } from "../services/Promo";
import { getPromoMobile } from "../redux/actions/promotion/promotion";
import { CircularProgress } from "@material-ui/core";

class ManageAddress extends React.Component {
    // static async getInitialProps(ctx) {
    //   if (redirectIfNotAuthenticatedOrder(ctx.ctx)) {
    //     return {};
    //   }

    //   return {};
    // }

    state = {
        userAddress: [],
        route: {},
        type: 0,
        loader: true
    };

    componentDidMount() {
        const { cartData, profileAddress } = this.props;
        window.scrollTo(0, 0)


        this.props.dispatch(getCartAction()); // Get Cart Action
        this.getUserAddress(); // Get User Address API Call
    }

    // Get User Address API Call
    getUserAddress = () => {
        getAddress()
            .then((data) => {
                this.setState({
                    userAddress:
                        data && data.data && data.data.data ? data.data.data : [],
                    addressLength:
                        data && data.data && data.data.data ? data.data.data.length : [],
                    loader: false
                }, () => {
                    let DefaultAddress =
                        this.state.userAddress && this.state.userAddress.length > 0
                            ? this.state.userAddress.find((address, index) => {
                                return address.default ? address : null;
                            })
                            : "";
    
                    this.setState({
                        addressid: DefaultAddress._id,
                        selectedAddress: DefaultAddress,
                    });
                });

            })
            .catch((err) => {
                this.setState({
                    UserAddress: [],
                    loader: false
                });
            });
    };

    // Go to Cart Page
    handleCart = () => {
        if (this.props.profileAddress) {
            this.props.closeSectionDrawers("ManageAddress");
        } else {
            Router.back();
        }
    };

    // Select Address Module
    handleSelectedAddress = (data) => {
        this.setState({
            addressid: data._id,
            selectedAddress: data,
        });
    };

    // Address Loading btn Click
    addressLoading = () => {
        this.setState({
            addressLoading: !this.state.addressLoading,
        });
    };

    // Change Delivery Address Module
    handleOrder = () => {
        const { cartData } = this.props;

        if (cartData && cartData.confirmOrder == 1) {
            this.props.dispatch(
                setActionCart("deliveryAddress", this.state.selectedAddress)
            );
        } else {
            this.props.dispatch(
                setActionCart("billingAddress", this.state.selectedAddress)
            );
        }

        this.props.onClose()
    };

    // Go to Payment Page and Other API Call
    handleAddress = () => {
        const { selectedAddress } = this.state;

        // Loading Module
        this.addressLoading();
        this.props.dispatch(
            setActionCart("deliveryAddress", this.state.selectedAddress))

        this.props.onClose()
    };

    // Delivery fees Module
    handleFees = () => {
        const { myCart } = this.props;
        const { selectedAddress } = this.state;

        getDeliveryFees(myCart._id, selectedAddress._id).then((res) => {
            if (res.status == 200) {
                this.setState(
                    {
                        deliveryFees:
                            res && res.data && res.data.data ? res.data.data.deliveryFee : 0,
                    },
                    () => {
                        this.props.dispatch(setDeliveryFees(this.state.deliveryFees));

                        // Get Cart Action Dispatch
                        this.props.dispatch(getCartInventory());

                        // Product Availblity Check Module
                        // this.checkProductAvailble();

                        // Passing Data Action Dispatch
                        this.props.dispatch(
                            setActionCart("deliveryAddress", this.state.selectedAddress)
                        );
                        this.props.dispatch(
                            setActionCart("billingAddress", this.state.selectedAddress)
                        );
                        this.props.dispatch(setActionCart("availableAddress", true));

                        // Open Payment Page
                        Router.push("/pay");

                        // Loading Moule
                        this.addressLoading();
                    }
                );
            } else {
                this.setState(
                    {
                        deliveryFees: 0,
                    },
                    () => {
                        // show error dialog if selected address is not deliverable
                        this.handleErrorDialog();

                        // Loading Moule
                        this.addressLoading();
                    }
                );
            }
        });
    };

    // Promocode Module
    handlepromo = () => {
        const { myCart } = this.props;
        const { selectedAddress } = this.state;

        getPromo(
            selectedAddress.countryId,
            selectedAddress.cityId,
            myCart && myCart._id,
            this.state.StoreID
        )
            .then((data) => {
                this.setState({ Promotion: data && data.data ? data.data.data : [] }, () => this.props.dispatch(getPromoMobile(this.state.Promotion)));
                // this.props.dispatch(getPromoMobile(this.state.Promotion));
            })
            .catch((err) => {
                this.setState({ Promotion: [] }, () => this.props.dispatch(getPromoMobile(this.state.Promotion)));
                // this.props.dispatch(getPromoMobile(this.state.Promotion));
            });
    };

    // Error Module
    handleErrorDialog = () => {
        this.setState({
            DeliveryError: !this.state.DeliveryError,
        });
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
                .catch((err) => {
                });
        }
    };
    // Open / Close Manage Address Module
    handleUserAddress = () => {
        this.setState({
            ManageAddress: !this.state.ManageAddress,
            selectedAddress: {},
            type: 0,
        });
    };

    // Function to Delete Address Model
    handleDeleteAddress = (data) => {
        this.setState({ addressToDelete: data }, () => {
            this.DeleteAddressConf.openmodal();
        });
    };

    // Close Delete Model
    closeConfirmationDialog = () => {
        this.DeleteAddressConf.closemodal();
    };

    // Delete Address API Call
    deleteAddress = () => {
        const data = this.state.addressToDelete;

        if (data) {
            let deletePayload = {
                _id: data._id,
            };

            deleteddress(deletePayload)
                .then((data) => {
                    this.closeConfirmationDialog();
                    this.getUserAddress();
                })
                .catch((err) => {
                    this.closeConfirmationDialog();
                });
        }
    };

    // Edit Drawer
    EditCheckout = (data) => {
        this.setState({ type: 1 }, () => {
            this.setState({ ManageAddress: true, selectedAddress: data });
        });
    };

    // Maiu Btn Module
    handleSelect = () => {
        const { cartData } = this.props;

        this.handleAddress()
    };

    render() {
        const { userAddress, addressLength, addressid, type, selectedAddress } =
            this.state;
        const { profileAddress } = this.props;

        return (
            <Wrapper>
                <CustomHead />

                <div style={{ width: "100vw", height: "100vh", marginBottom: "70px" }}>
                    {/* Header Module */}
                    <StaticMobileHeader
                        HeaderName={
                            "Confirm Pickup Address"
                        }
                        onClose={this.props.onClose}
                        img={RIGHTARROW}
                    />

                    {/* Body Module */}
                    <div className="pt-4 col-12 add_newaddress">
                        <CircularProgressButton
                            buttonText={"Add Address"}
                            onClick={this.handleUserAddress}
                            type={"submit"}
                        />
                        <h5 className="pt-3 m-0 savedAddressLabel">SAVED ADDRESSES</h5>

                        {/* Address Module */}
                        {this.state.loader ? <div
                            className=" col-12 d-flex justify-content-center align-items-center"
                            style={{ height: "70vh" }}
                        >
                            <CircularProgress />
                        </div> :
                            userAddress && userAddress.length > 0 ? (
                                userAddress.map((data, index) => (
                                    <div key={index} className="pt-3">
                                        <div
                                            className={
                                                addressid === data._id
                                                    ? "active_address delivery_address"
                                                    : "delivery_address"
                                            }
                                            onClick={() => this.handleSelectedAddress(data)}
                                        >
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
                                                    <div className="p-0 text-center col-auto marked_address">
                                                        <p className="addressTitle markaddress">
                                                            {data.taggedAs}
                                                        </p>
                                                    </div>
                                                </div>
                                            </div>
                                            {/* <p className="m-0 address-text my-2">
                                                {data.flatNumber && data.flatNumber.length > 0
                                                    ? data.flatNumber
                                                    : ""}{" "}
                                                {data.addLine1},{" "} {data.locality}{" "} {data.city},{" "}{data.state},{" "}
                                                {data.pincode},{" "} {data.country}.
                                            </p> */}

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
                                                {/* {data.flatNumber && data.flatNumber.length > 0
                                                    ? data.flatNumber
                                                    : ""}{" "}
                                                {data.addLine1},{" "}{data.locality},{" "}{data.city},{" "}{data.state},{" "}
                                                {data?.emiratesRegionName},{" "}{data.pincode},{" "} {data.country}. */}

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
                                                <p className="m-0 mobile_address">
                                                    Landmark : {data.landmark}
                                                </p>
                                            ) : (
                                                ""
                                            )}

                                            <p className="m-0 mobile_address">
                                                Mobile : {data.mobileNumberCode}-{data.mobileNumber}
                                            </p>
                                            <div className="pt-3 row">
                                                <div className="col-5">
                                                    {data.default ? (
                                                        <p className="m-0 current_address">Default</p>
                                                    ) : (
                                                        <span
                                                            className="make_address"
                                                            onClick={() => this.handledeafultaddress(data)}
                                                        >
                                                            Make Default
                                                        </span>
                                                    )}
                                                </div>
                                                <div className="col-7">
                                                    <div className="row float-right">
                                                        <div className="col-auto">
                                                            <img
                                                                src={Edit}
                                                                width="16px"
                                                                onClick={() => this.EditCheckout(data)}
                                                                className="editIcon"
                                                                alt=""
                                                            />
                                                        </div>
                                                        <div className="col-auto">
                                                            <img
                                                                src={Delete}
                                                                width="16px"
                                                                onClick={() => this.handleDeleteAddress(data)}
                                                                className="deleteIcon"
                                                                alt=""
                                                            />
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                ))
                            ) : (
                                <div className="col-12 no_address">
                                    <p>No Address Found.</p>
                                </div>
                            )}

                        {/* Btn Module */}
                        {profileAddress ? (
                            ""
                        ) : (
                            <div className="col-12 py-2 save_newaddress">
                                <CircularProgressButton
                                    buttonText={"Continue"}
                                    onClick={this.handleSelect}
                                    loading={this.state.addressLoading}
                                    disabled={this.state.selectedAddress ? false : true}
                                    type={"submit"}
                                />
                            </div>
                        )}
                    </div>
                </div>

                {/* Delivery Not Avaible Module */}
                <Model open={this.state.DeliveryError}>
                    <div className="main_container">
                        <div
                            className="col-12 text-center pb-0 "
                            style={{ padding: "15px" }}
                        >
                            <p className="store_text pb-2">
                                The address you entered is not serviceable , please select a
                                different address and try again!
                            </p>
                        </div>
                        <div
                            className="py-2 col-12 d-flex align-items-center justify-content-center okBtn"
                            onClick={this.handleErrorDialog}
                        >
                            Select Different Address
                        </div>
                    </div>
                </Model>

                {/* Manage Address Drawer */}
                <MainDrawer
                    open={this.state.ManageAddress}
                    onClose={this.handleUserAddress}
                >
                    <UserAddress
                        onClose={this.handleUserAddress}
                        type={type}
                        getUserAddress={this.getUserAddress}
                        userAddress={userAddress}
                        selectedAddress={selectedAddress}
                    />
                </MainDrawer>

                {/* Delete Address Module */}
                <ConfirmationDialog
                    onRef={(ref) => (this.DeleteAddressConf = ref)}
                    title={"Delete Address"}
                    message={
                        "Are you sure you want to delete this address from your address list ?"
                    }
                    onConfirmation={this.deleteAddress}
                    onCancellation={this.closeConfirmationDialog}
                />

                <style jsx>
                    {`
            .active_address {
              border: 1px solid ${THEME_COLOR} !important;
            }

            .active_address > div > div > .marked_address p {
              background: #527d47;
            }
            .savedAddressLabel {
              font-size: 17px;
              //font-weight: 600;
            }

            .mobile_address {
              color: rgb(122, 122, 122);
              font-size: 12px;
              font-family:${FONT_FAMILY2};
            }

            .delivery_address {
              border: 1px solid #B6B8CE;
              padding: 16px;
              background-color: #fff;
              border-radius: 8px;
              height: 100%;
            }

            .add_newaddress {
              margin-top: 40px;
              margin-bottom: 75px;
              height: 100vh;
            }

            .no_address {
              height: 70vh;
              justify-content: center;
              align-items: center;
              display: flex;
              font-size: 16px;
            }

            .current_address {
              color: ${GREEN_COLOR};
            }

            :global(.addressTitle) {
              font-size: 14px !important;
              // font-weight: 500;
              margin: 0;
              text-transform: capitalize;
            }

            .delivery_address p:nth-child(1) {
              font-size: 14px;
              font-family:${FONT_FAMILY2}

            }

            .delivery_address .address-text {
              color: #7a7a7a;
              font-size: 12px;
              font-weight: inherit;
            }

            :global(.markaddress) {
              background: #707070;
              opacity: 0.5;
              color: rgb(255, 255, 255);
              padding: 0px 5px;
              font-size: 10px !important;
              font-weight: 400 !important;
              border-radius: 2px;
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

            :global(.main_container) {
              width: 70vw;
              height: auto;
            }

            :global(.store_text) {
              margin: 0px;
              font-size: 14px;
              color: black;
              // font-weight: 500;
            }

            .okBtn {
              color: ${THEME_COLOR};
              font-size: 16px;
              // font-weight: 500;
              border-top: 1px solid #e1e1e1;
            }

            :global(.MuiPaper-rounded) {
              border-radius: 11px;
            }

            .add_newaddress:focus {
              outline: none;
            }

            :global(.add_newaddress > div > div button) {
              width: 100%;
              background: ${THEME_COLOR};
              color: ${WHITE_COLOR};
              box-shadow: none;
              //font-weight: 700;
            }

            :global(.add_newaddress > div > div button:focus) {
              outline: none;
            }

            :global(.save_newaddress) {
              position: fixed;
              bottom: 0;
              left: 0;
              padding: 5px 15px;
              background: #fff;
            }

            :global(.save_newaddress > div > div button) {
              width: 100%;
              height: 45px;
              box-shadow: none;
              //font-weight: 700;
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
        myCart: state.myCart,
        cartData: state.cartData,
    };
};

export default connect(mapStateToProps)(ManageAddress);
