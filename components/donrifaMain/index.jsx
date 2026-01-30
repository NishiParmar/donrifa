import React from "react";
import { connect } from "react-redux";
import _JSXStyle from "styled-jsx/style";
import dynamic from "next/dynamic";
import Wrapper from "../../hoc/wrapper";
import CircularProgressButton from "../loader/progress-loader";
import { BebasNeue_REGULAR, FONT_FAMILY3_REGULAR, FONT_FAMILY_LIGHT, THEME_BG_COLOR, mobile_logo } from "../../lib/config";
import { getIpAddress } from "../../services/address";
import { getCountries } from "../../services/generic";
// import { flagList } from "../../lib/location/geo-location";
import { SHOW_SNACKBAR } from "../../redux/actions/actionTypes";
import { setCookie } from "../../lib/session";

const MainDrawer = dynamic(() => import("../Drawer/Drawer"),{ ssr: false });
const CountrySelect = dynamic(() => import("../../containers/header/Country-select"),{ ssr: false });


class DonrifaMainScreen extends React.Component {

    state = {
        authDrawer: false,
        countryDrawer: false
    };

    // Open / Close Mobile View Login Drawer
    handleDetectLocation = () => {
        this.setState({
            ...this.state,
            authDrawer: !this.state.authDrawer,
        });
    };

    // Open / Close Mobile View Login Drawer
    handleCountry = () => {
        this.setState({
            ...this.state,
            countryDrawer: !this.state.countryDrawer,
        });
    };
    // country  Model for select country for donrifa 
    openFalgModel = () => {
        this.setState({
            CountryModel: true
        })
    }

    // close country model
    closeFalgModel = () => {
        this.setState({
            CountryModel: false
        })
    }

    allowLocation = () => {
        const { locale } = this.props;

        getIpAddress()
            .then((res) => {
                getCountries()
                    .then((countryRes) => {
                        const countries = countryRes?.data?.data || [];
                        // console.log("countryRes", countries);

                        const userCountryCode = res?.data?.country_code;
                        // const userCountryCode = 'DO';
                        console.log("Detected IP country code:", userCountryCode);

                        // Filter country from the API list instead of flagList
                        const filterCountry = countries.filter(
                            (item) => item.countryCode === userCountryCode
                        );

                        // console.log("Matched country:", filterCountry);

                        if (filterCountry.length > 0) {
                            const selected = filterCountry[0];

                            setCookie("C_code", selected.countryCode);
                            localStorage.setItem("C_code", selected.countryCode);
                            setCookie("C_name", selected.countryName);
                            setCookie("C_id", selected._id);

                            this.setState(
                                { defaultC_id: selected._id },
                                () => {
                                    this.props.onClose();
                                }
                            );
                        } else {
                            // No matching country found — open manual selection
                            this.props.isMobile ?
                                this.setState({
                                    ...this.state,
                                    countryDrawer: !this.state.countryDrawer,
                                    authDrawer: !this.state.authDrawer,
                                }) : this.props.open();
                        }
                    })
                    .catch((error) => {
                        console.log("Country API error =>", error);
                        this.props.dispatch({
                            type: SHOW_SNACKBAR,
                            data: {
                                message:
                                    locale?.LocationError +
                                    (error?.response?.data?.message || error?.message),
                                variant: "error",
                                timeout: 3000,
                                horizontal: "left",
                                vertical: "bottom",
                                open: true,
                            },
                        });
                        this.props.open();
                    });
            })
            .catch((error) => {
                console.log("IP error =>", error);
                this.props.dispatch({
                    type: SHOW_SNACKBAR,
                    data: {
                        message:
                            locale?.LocationError +
                            (error?.response?.data?.message || error?.message),
                        variant: "error",
                        timeout: 3000,
                        horizontal: "left",
                        vertical: "bottom",
                        open: true,
                    },
                });
                this.props.open();
            });
    };

    render() {
        const { locale } = this.props;
        return (
            <Wrapper>
                <div className="mbl_home vh-100 vw-100">
                    <div className="d-flex flex-column align-items-center">
                        <div className="middle_content">
                            <div className="logo">
                                <img src={mobile_logo} alt={'donrifa_mobile_logo'} />
                            </div>
                        </div>
                        <div className="bottom_content">
                            <div className="row m-0 mb-2">
                                <div className="col-12">
                                    <CircularProgressButton
                                        btnCss="detect_location"
                                        buttonText={locale?.DetectLocation}
                                        onClick={this.handleDetectLocation}
                                    />
                                </div>
                            </div>
                            <div className="row m-0">
                                <div className="col-12">
                                    <CircularProgressButton
                                        btnCss="manual_location"
                                        buttonText={locale?.ManualLocation}
                                        onClick={this.handleCountry}
                                    />
                                </div>
                            </div>


                        </div>
                    </div>
                </div>
                {/* Login Mobile Module Drawer */}
                {this.state.authDrawer &&
                    <MainDrawer
                        onClose={this.handleDetectLocation}
                        open={this.state.authDrawer}
                        anchor="bottom"
                    >
                        <div className="access_drawer">
                            <h6 className="locationAccess">{locale?.LocationConfirmationMsg}</h6>
                            <p className="mb-4 subTitle">
                                {locale?.LocationMsg2}
                            </p>
                            <div className="d-flex mt-4">
                                <div className="col-6 pl-0">
                                    <CircularProgressButton
                                        btnCss={'not_allow_btn w-100'}
                                        buttonText={locale?.cancle_btn}
                                        onClick={this.handleDetectLocation}
                                    ></CircularProgressButton>
                                </div>

                                <div className="col-6 pr-0">
                                    <CircularProgressButton
                                        btnCss={'allow_btn w-100'}
                                        buttonText={locale?.accept_btn}
                                        onClick={this.allowLocation}
                                    ></CircularProgressButton>

                                </div>
                            </div>
                        </div>
                    </MainDrawer>
                }

                {this.state.countryDrawer &&
                    <MainDrawer
                        onClose={this.handleCountry}
                        open={this.state.countryDrawer}
                        anchor="bottom"
                    >
                        <CountrySelect isMobile={this.props.isMobile} close={this.handleCountry} locale={locale} />
                    </MainDrawer>
                }

                <style jsx>{`
                    .mbl_home{
                        background:#F6CB02;
                        position:relative;
                    }
                    .locationAccess{
                        font-family: ${FONT_FAMILY3_REGULAR}!important;
                    }
                    .subTitle{
                        font-family: ${FONT_FAMILY_LIGHT}!important;
                    }
                    .middle_content{
                        position:absolute;
                        top:50%;
                        bottom:50%;
                    }
                    .bottom_content{
                        position:absolute;
                        bottom:20px;
                        width:100%;
                    }
                    .bottom_content :global(.detect_location){
                        width:100%;
                        background-color:#2F2F2F !important;
                        color:${THEME_BG_COLOR}!important;
                        border-radius:4px;
                        line-height:31px;
                    }
                    .bottom_content :global(.detect_location:active){
                        color:${THEME_BG_COLOR} !important;
                    }
                    .bottom_content :global(.manual_location){
                        width:100%;
                        background-color:unset !important;
                        color:#2F2F2F;
                        border:1.5px solid #2F2F2F;
                        border-radius:4px;
                        box-shadow:none;
                        line-height:31px;
                    }
                    .bottom_content :global(.manual_location:active){
                        color:#2F2F2F !important;
                    }
                    .access_drawer{
                        border-top: 18px solid ${THEME_BG_COLOR};
                        padding:30px 15px 10px 15px;
                    }
                    .access_drawer h6{
                        font-size: 21px;
                        color: #2f2f2f;
                        text-transform: uppercase;
                        font-family:${BebasNeue_REGULAR};
                    }
                    .access_drawer p{
                        font-size:14px;
                        color:#9599B9;
                    }
                    .access_drawer :global(button){
                        border-radius:4px;
                        box-shadow:none;
                        line-height:31px;
                    }
                    .access_drawer :global(.not_allow_btn){
                        background-color:#FFFFFF !important;
                        border:1px solid #2F2F2F; 
                    }
                    .access_drawer :global(.allow_btn){
                        border:1px solid transparent;
                    }
                `}</style>
            </Wrapper>
        )
    }
}
const mapStateToProps = (state) => {
    return {
        locale: state.locale
    };
};
export default connect(mapStateToProps)(DonrifaMainScreen);
