import React from "react";
import _JSXStyle from "styled-jsx/style";
import BottomDrawer from "../../../components/Drawer/bottom-drawer";
import { CROSS, Pink_Location, Pink_Location2, RIGHTARROW, THEME_COLOR } from "../../../lib/config";
import { isUserLoggedIn } from "../../../lib/user-actions/isUserLoggedIn";
import { NumberValidator } from "../../../lib/validation/validation";
import MobileLogin from "../../../pages/user";
import AddressMobile from "./address-mobile"
class ChooseModel extends React.Component {
    state = {
        authOpen: false,
        Addressmodel: false,
        PinCode: false,
        detectLocation: false,
        firstPage: true
    }
    handleAddressModule = () => {
        if (isUserLoggedIn()) {
            this.setState({ Addressmodel: true })
        } else {
            this.props.handleAuthLogin();
        }
    }
    handleAuthLogin = () => {
        this.setState({ authOpen: !this.state.authOpen });
    };
    handleSelectedAddress = (data) => {
        this.setState(
            {
                addressid: data._id,
                selectedAddress: data,
            },
            () => this.props.handlePinModule(this.state.selectedAddress)
        );
    };

    handleChnage = (e) => {
        this.setState({ pinValue: e.target.value })
    }
    handleChangePinCode = () => {
        this.setState({ PinCode: !this.state.PinCode, detectLocation: false, firstPage: false })
    }
    handleDetectLocation = () => {
        this.setState({ detectLocation: !this.state.detectLocation, PinCode: false, firstPage: false })
    }
    handleClosePinCode = () => {
        this.setState({ PinCode: false, detectLocation: false, firstPage: true })
    }
    handleCloseDetectLocation = () => {
        this.setState({ PinCode: false, detectLocation: false, firstPage: true })
    }
    render() {
        return (
            <>
                {this.state.PinCode ?
                    <div className="" style={{ padding: "17px" }}>
                        <div className="d-flex align-items-center">
                            <img src={RIGHTARROW} width={18} onClick={this.handleClosePinCode} alt=""/>
                            <h5 className="pl-2 m-0">Enter a Pincode</h5>
                        </div>
                        <div className="input_filled mt-4">
                            <input
                                className="input_style"
                                placeholder="Enter a PIN code"
                                onChange={this.handleChnage}
                                inputMode='numeric'
                                pattern="[0-9]*"
                                onKeyPress={NumberValidator}
                                autoFocus
                            />
                        </div>
                        <div className="final_button mt-4">
                            <button className={this.state.pinValue?.length > 4 ? "final_button_style" : "disable_button"} onClick={() => this.props.handlePinCodeModule(this.state.pinValue)}>APPLY</button>
                        </div>
                    </div>
                    :
                    ""
                }
                {this.state.firstPage ?
                    <div className="" style={{ padding: "17px" }}>
                        <div className="d-flex justify-content-between">
                            <div className="content_module">
                                <h5>Choose Your Location</h5>
                            </div>
                            <img src={CROSS} width="15px" onClick={this.props.onClose} style={{ cursor: "pointer" }} alt=""/>
                        </div>
                        <p className="m-0 ptag">Select a delivery location to check delivery time & Pay on delivery Availability</p>
                        {this.state.Addressmodel ?
                            <AddressMobile handleSelectedAddress={this.handleSelectedAddress} addressid={this.state.addressid} />
                            :
                            <div className="button_container pt-4">
                                <button className="button_css" onClick={this.handleAddressModule}>
                                    {isUserLoggedIn() ? 'YOUR SAVED ADDRESSES' : "SIGN IN TO SEE YOUR ADDRESSES"}
                                </button>
                            </div>
                        }
                        <div className="pt-4">
                            <div className="d-flex pb-3" onClick={this.handleChangePinCode}>
                                <img src={Pink_Location} alt=""/>
                                <p className="pl-2 m-0 p-style">Enter a Pincode</p>
                            </div>
                            {/* <div className="d-flex pb-3" onClick={this.handleDetectLocation}>
                                <img src={Pink_Location2} />
                                <p className="pl-2 m-0 p-style">Use my current location</p>
                            </div> */}

                        </div>
                    </div>
                    : ""
                }
                {this.state.detectLocation ?
                    <div className="" style={{ padding: "17px" }}>
                        <div className="">
                            <p className="header_text">Allow location access to improve shopping experience</p>
                            <p className="description_text">We use your location to improve your shopping experience, ensure you only see items or products and delivery options available in your area.</p>
                            <div className="d-flex">
                                <button className="first_button" onClick={this.handleCloseDetectLocation}>
                                    NOT NOW
                                </button>
                                <button className="second_button" onClick={this.props.handleDetectLocation}>ALLOW ACCESS</button>
                            </div>
                        </div>
                    </div>
                    :
                    ""}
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
                <style jsx>
                    {`
                    .first_button{
                        border: 1px solid ${THEME_COLOR};
                        background: white;
                        color: ${THEME_COLOR};
                        height: 32px;
                        border-radius: 24px;
                        width: 47%;
                    }
                    .second_button{
                        border: 1px solid ${THEME_COLOR};
                        background:  ${THEME_COLOR};
                        color: white;
                        height: 32px;
                        border-radius: 24px;
                        width: 47%;
                        margin-left: 8px;
                    }
                     .header_text{
                        font-size: 15px;
                        //font-weight: 600;
                     }
                     .description_text{
                        color: #484848;
                     }
                     .input_style{
                        width: 100%;
                        height: 40px;
                        border-radius: 24px;
                        border: 1px solid #999;
                        padding-left: 20px;
                    }
                    .final_button_style{
                        border: none;
                        width: 150px;
                        height: 40px;
                        color: white;
                        border-radius: 24px;
                        background :${THEME_COLOR};
                    }
                    .p-style{
                        font-size:13px;
                        font-weight : 600;
                       
                    }
                    .final_button_style{
                        border: none;
                        width: 150px;
                        height: 40px;
                        color: white;
                        border-radius: 24px;
                        background :${THEME_COLOR};
                    }
                    .disable_button{
                        border: none;
                        width: 150px;
                        height: 40px;
                        color: white;
                        border-radius: 24px;
                        background :${"#999"};
                    }
                    .disable_button{
                        border: none;
                        width: 150px;
                        height: 40px;
                        color: white;
                        border-radius: 24px;
                        background :${"#999"};
                    }
                .main_container{
                    width:600px;
                    padding: 35px;
                }
                .ptag{
                    color :#707070;
                }
                .button_css{
                    background: 0% 0% no-repeat padding-box padding-box rgb(255, 255, 255);
                    border: 1px solid ${THEME_COLOR};
                    border-radius: 35px;
                    opacity: 1;
                    font-size: 13px;
                    height: 40px;
                    -webkit-box-pack: center;
                    justify-content: center;
                    -webkit-box-align: center;
                    align-items: center;
                    display: flex;
                    //font-weight: 600;
                    text-transform: uppercase;
                    color :${THEME_COLOR};
                    width: 100%;
                }
                .orWrapper{
                    display: flex;
                    align-items: center;
                  }
                  .orWrapper:before {
                    content: "";
                    height: 1px;
                    background-color: #999;
                    width: 46%;
                    margin-right: 10px;
                }
                .orWrapper:after {
                  content: "";
                  background-color: #999;
                  height: 1px;
                  width: 46%;
                  margin-left: 10px;
                }
               
                .input_style{
                    width: 100%;
                    height: 40px;
                    border-radius: 24px;
                    border: 1px solid #999;
                    padding-left: 20px;
                }
                .cross_icon{
                    position: absolute;
                    right: -33px;
                    top: 0px;
                   cursor:pointer;
                }
               
                `}
                </style>
            </>
        )
    }
}
export default ChooseModel;