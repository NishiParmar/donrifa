import { CircularProgress } from "@material-ui/core";
import React from "react";
import BottomDrawer from "../../components/Drawer/bottom-drawer";
import Model from "../../components/model/model";
import { THEME_COLOR } from "../../lib/config";
import { checkZipcode } from "../../services/servicheck";
import DeliveryOption from "../pdp-sections/delivery-option";
import ChooseModel from "../pdp-sections/mobile/choose-model";
import MobileLogin from "../../pages/user";

class EstimateTimeMobile extends React.Component {
    state = {
        estimateDate: "",
        loading: false,
        deliveryModel: false
    }
    handleDeliveryModel = () => {
        this.setState({ deliveryModel: !this.state.deliveryModel });
    };
    componentDidMount = () => {
        this.handleArriving()
    }
    handleArriving = () => {
        this.setState({ loading: true })

        checkZipcode(this.props.postCode.replace(" ", ""), this.props.zipCode).then((res) => {
            if (res.status == 200) {
                this.setState({ estimateDate: res?.data?.data?.estimateDays, zipCode: this.props.zipCode, loading: false })

            } else {
                this.setState({ estimateDate: "Delivery pincode not serviceable", loading: false })

            }
        });


    }
    handlePinModule = (data) => {
        this.setState(
            { zipCode: data.pincode, address: data.addLine1, deliveryModel: false },
            () => this.handleDelivery()
        );
    };
    handleDelivery = () => {

        let StoreCode =
            this.props.postCode
        this.setState({ loading: true });

        checkZipcode(StoreCode.replace(" ", ""), this.state.zipCode).then((res) => {
            if (res.status == 200) {
                this.setState({
                    loading: false,
                    estimateDate: res?.data?.data?.estimateDays,
                    error: "",
                });
            } else {
                this.setState({
                    loading: false,
                    estimateDate: "Delivery pincode not serviceable",
                    // error: res.data.message,
                    error: "Delivery pincode not serviceable",
                });
            }
        });
    };
    handleGetAddress = () => {
        const { addressPayload } = this.state;

        let address =
            addressPayload.city +
            "," + " " +
            addressPayload.state +
            "," + " " +
            addressPayload.country;
        this.setState(
            {
                address: address,
                zipCode: addressPayload.pincode,
                deliveryModel: false,
            },
            () => this.handleDelivery()
        );
    };

    handleAuthLogin = () => {
        this.setState({ authOpen: !this.state.authOpen });
    };
    handlePinCodeModule = (pin) => {
        let tempaddressPayload = {};
        if (pin.length >= 5) {
            var geocoder = new window.google.maps.Geocoder();
            geocoder.geocode({ address: pin }, (results, status) => {
                if (status == window.google.maps.GeocoderStatus.OK) {
                    let lat = results[0].geometry.location.lat();
                    let lng = results[0].geometry.location.lng();

                    tempaddressPayload["latitude"] = lat;
                    tempaddressPayload["longitude"] = lng;
                    let latlng = new window.google.maps.LatLng(lat, lng);
                    geocoder.geocode({ latLng: latlng }, (results, status) => {
                        let resLength = results && results[0].address_components.length;
                        if (status === window.google.maps.GeocoderStatus.OK) {
                            if (resLength <= 5) {
                                tempaddressPayload["city"] =
                                    results[0].address_components[resLength - 3].long_name;
                                tempaddressPayload["state"] =
                                    results[0].address_components[resLength - 5].long_name;
                                tempaddressPayload["country"] =
                                    results[0].address_components[resLength - 2].long_name;
                                tempaddressPayload["pincode"] = pin;
                                this.setState(
                                    {
                                        addressPayload: tempaddressPayload,
                                        pinValidate: true,
                                    },
                                    () => this.handleGetAddress()
                                );
                            } else {
                                tempaddressPayload["city"] =
                                    results[0].address_components[resLength - 5].long_name;
                                tempaddressPayload["state"] =
                                    results[0].address_components[resLength - 3].long_name;
                                tempaddressPayload["country"] =
                                    results[0].address_components[resLength - 2].long_name;
                                tempaddressPayload["pincode"] = pin;

                                this.setState(
                                    {
                                        addressPayload: tempaddressPayload,
                                        pinValidate: true,
                                    },
                                    () => this.handleGetAddress()
                                );
                            }
                        }
                    });
                }
            });
        }
    };
    render() {
        return (
            <>
                {this.state.loading ? <CircularProgress size={24} /> :
                    <div className={this.props.exterClass} style={{ marginTop: "0.5rem" }}>
                        <p className="m-0">
                            <span>Estimated delivery {this.state.estimateDate} Days To {this.state.zipCode}</span> <i className="fa fa-pencil ml-2" aria-hidden="true" style={{ color: THEME_COLOR, cursor: "pointer" }} onClick={this.handleDeliveryModel}></i>
                        </p>
                    </div>
                }
                <BottomDrawer
                    open={this.state.deliveryModel}
                    onClose={this.handleDeliveryModel}
                >
                    <ChooseModel
                        onClose={this.handleDeliveryModel}
                        handlePinModule={this.handlePinModule}
                        handlePinCodeModule={this.handlePinCodeModule}
                        // handleDetectLocation={this.handleDetectLocation}
                        handleAuthLogin={this.handleAuthLogin}
                    />
                </BottomDrawer>
                {/* Login Drawer */}
                <BottomDrawer
                    onClose={this.handleAuthLogin}
                    open={this.state.authOpen}
                >
                    <MobileLogin
                        isCalledAsComponent={true}
                        onClose={this.handleAuthLogin}
                        pdpLogin={true}
                    />
                </BottomDrawer>
            </>
        )
    }
}
export default EstimateTimeMobile;