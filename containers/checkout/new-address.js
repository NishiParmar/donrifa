import React, { Component } from "react";
import { connect } from "react-redux";
import _JSXStyle from "styled-jsx/style";
import { BLACK_COLOR, BebasNeue_REGULAR, FONT_FAMILY, FONT_FAMILY2, FONT_FAMILY3_BOLD, FONT_FAMILY_NEWS, GREY_VARIANT_2, RIGHTARROW, THEME_COLOR,  WHITE_COLOR, WHITE_CROSS } from "../../lib/config";
import MapAddress from "../../components/map";
import ConfirmAddress from "../user-profile/manage-address/confirm-address";
import Wrapper from "../../hoc/wrapper";
import { ADD_FIRST_NAME, ADD_LAST_NAME, ADD_NUM } from "../../redux/actions/actionTypes";
class NewAddAddress extends Component {
  state = {
    modelScreen: 0,
    MapData: '',
    isOldAddressNotChange: true
  }
  handleAddress = () => {
    this.setState({
      modelScreen: 0,
      isOldAddressNotChange: false
    })
  }
  handleEditCloseAddress = () => {
    const { selectedAddress, isMobile } = this.props;
    if(selectedAddress){
      if(isMobile){
        this.props.handlelocation();
      } else {
        this.props.handleAddressModel();
      }
    } else {
      this.setState({
        modelScreen: 0,
      })
    }
  }
  componentDidMount = () => {
    const { selectedAddress } = this.props;
    this.setState({ google: window.google })
    if(selectedAddress){
      this.setState({
        modelScreen: 1
      })
    }
    this.props.dispatch({ type: ADD_FIRST_NAME, data:"" });
    this.props.dispatch({ type: ADD_LAST_NAME, data:"" });
    this.props.dispatch({ type: ADD_NUM, data: null });
  }

  handleModelScreen = () => {
    this.setState({ modelScreen: 1 })
  }
  
  handleGetAddressFromMap = (address) => {
    let ModifyData = address?.address?.split(',') && address?.address?.split('-')
    let TrimData = ModifyData ? ModifyData.map(items => items.trim()) : ""
    let addressMade = TrimData && TrimData?.filter((items) => items != address.city && items != address.country && items != address.zipCode)

    let mpdata = {
      address: addressMade && addressMade.join(','),
      area: address?.area,
      city: address?.city,
      country: address?.country,
      lat: address?.lat,
      lng: address?.lng,
      zipCode: address?.zipCode,
      state: address?.state
    }
    this.setState({ MapData: mpdata })
  }
  render() {
    const { isMobile ,locale} = this.props;
    return (
      <Wrapper>
        {isMobile ? (
          <Wrapper>
          {this.state.modelScreen == 0 ? (
            <Wrapper>
              <div className="locationheader">
                <div className="col-12 py-3 sticky_header">
                  <div className="row align-items-center">
                      <div className="col-3 text-left">
                        <img
                          src={RIGHTARROW}
                          width={"18px"}
                          alt="RIGHTARROW"
                          onClick={this.props.handlelocation}
                        />
                      </div>
                      <div className="col-6 p-0 text-center">
                          <h6 className="m-0 CommonHeader">{locale?.SelectDeliveryAdd}</h6>
                      </div>
                      <div className="col-3"></div>
                  </div>
                </div>
                <div className="col-12 p-0" style={{ height: 'calc(100vh - 106px)' }}>
                  <MapAddress
                    google={this.state.google}
                    handleModelScreen={this.handleModelScreen}
                    handleGetAddressFromMap={this.handleGetAddressFromMap}
                    selectedAddress={this.props.selectedAddress}
                    handleAddressModel={this.props.handleAddressModel}
                    selectedFlag={this.props.selectedFlag}
                    MapData={this.state.MapData}
                    header={this.props.header}
                    isMobile={isMobile}
                    handleGetIpLocation={this.props.handleGetIpLocation}
                    longitude={this.props.longitude}
                    latitude={this.props.latitude}
                  />
                </div>
              </div>
            </Wrapper>
          ) : (
            <Wrapper>
              <div className="col-12 py-3 sticky_header">
                  <div className="row align-items-center">
                      <div className="col-3 text-left">
                        <img
                          src={RIGHTARROW}
                          alt="RIGHTARROW-icon"
                          width={"18px"}
                          onClick={this.handleEditCloseAddress}
                        />
                      </div>
                      <div className="col-6 p-0 text-center">
                          <h6 className="m-0  text-uppercase">{locale?.ConfirmAddress}</h6>
                      </div>
                      <div className="col-3"></div>
                  </div>
                </div>
                  <ConfirmAddress
                    onClose={this.handleAddress}
                    UserAddress={this.props.UserAddress}
                    type={this.props.type}
                    signUpPayload={this.props.signUpPayload}
                    selectedAddress={this.props.selectedAddress}
                    selectedFlag={this.props.selectedFlag}
                    handleUserAddress={this.props.handleUserAddress}
                    isOldAddressNotChange={this.state.isOldAddressNotChange}
                    MapData={this.state.MapData}
                    handleAddressModel={this.props.handleAddressModel}
                    isMobile={isMobile}
                  />
            </Wrapper>
          )}
          </Wrapper>
        ) : (
          <Wrapper>
            <div>
              {this.state.modelScreen == 0 ?
                <div>
                  <div className="headerSectoin py-3 row m-0 align-items-center">
                    <div className="col">
                      <div className="">
                        <div className="col p-0 titleSection">{locale.AddNewAddress}</div>
                      </div>
                      <div className="subTitle">{locale.addressMsgheader}</div>
                    </div>
                    {!this.props.header && (    
                      <div className="col-auto d-flex">
                        <div className="activeCircle mr-2 pt-1">1</div>
                        <div className="circleType pt-1">2</div>
                    </div>)}
                    <div className="close_btnproduct" onClick={this.props.handleAddressModel} style={{ position: "absolute", right: "-35px", top: "0px", cursor: "pointer" }}>
                      <img
                        src={WHITE_CROSS}
                        alt={'whhite_cross_icon'}
                        className="crossIconCss"
                      />
                    </div>
                  </div>
                  <div style={{ height: "500px" }}>
                    <MapAddress
                       google={this.state.google}
                       handleModelScreen={this.handleModelScreen}
                       handleGetAddressFromMap={this.handleGetAddressFromMap}
                       selectedAddress={this.props.selectedAddress}
                       header={this.props.header}
                       handleAddressModel={this.props.handleAddressModel}
                       MapData={this.state.MapData}
                      locale = {locale}                     
                    />
                  </div>
                </div>
                :
                <div className="addressModule">
                  <div className="close_btnproduct" onClick={this.props.handleAddressModel} style={{ position: "absolute", right: "-35px", top: "0px", cursor: "pointer" }}>
                    <img 
                        src={WHITE_CROSS}
                        className="crossIconCss"
                        alt={'whhite_cross_icon'}
                    />
                  </div>
                  <ConfirmAddress
                    onClose={this.handleAddress}
                    UserAddress={this.props.UserAddress}
                    type={this.props.type}
                    signUpPayload={this.props.signUpPayload}
                    selectedAddress={this.props.selectedAddress}
                    handleUserAddress={this.props.handleUserAddress}
                    selectedAddressFlag={this.props.selectedAddressFlag}
                    isMobile={isMobile}
                    handlesnakbar={this.props.handlesnakbar}
                    MapData={this.state.MapData}
                    handleAddressModel={this.props.handleAddressModel}
                    isOldAddressNotChange={this.state.isOldAddressNotChange}
                    locale = {locale} 
                  // currentLocation={currentLocation}
                  />
                </div>
              }
            </div>
          </Wrapper>
        )}
        <style jsx>{`
          
          .titleSection{
            font-size: 18px;
            // font-weight: 800;
            text-transform: uppercase;
            font-family: ${FONT_FAMILY};
          }
          .CommonHeader {
            font-family: ${FONT_FAMILY3_BOLD};
            text-transform: uppercase;
            font-size: 18px;
          }
          .subTitle{
            color: #B6B8CE;
            font-family: ${FONT_FAMILY_NEWS};
          }
          .activeCircle{
            border: 1px solid ${THEME_COLOR};
            height: 24px;
            width: 24px;
            display: flex;
            padding-top: 2px;
            align-items: center;
            justify-content: center;
            border-radius: 33px;
            background: ${THEME_COLOR};
            color: #2F2F2F;
          }
          .headerSectoin{
            width: 600px;
          }
          .circleType{
            border: 1px solid ${THEME_COLOR};
            height: 24px;
            width: 24px;
            display: flex;
            padding-top: 2px;
            align-items: center;
            justify-content: center;
            border-radius: 33px;
            background: white;
            color: ${THEME_COLOR};
          }

            .header_spacingCart {
              padding: 5px 15px;
              margin: 0;
            }

            .DeliverTo{
              font-size: 11px;
              color: #fff;
            }

            .countryName{
              font-size: 13px;
              color: #fff;
              //font-weight: 900;
            }

            .langaugeModel {
              position: absolute;
              transform: translate3d(-102px, 35px, 0px);
              top: 0px;
              left: 0px;
              will-change: transform;
              z-index: 1000;
              float: left;
              min-width: 280px;
              padding: 0.5rem 0;
              margin: 0.125rem 0 0;
              font-size: 1rem;
              color: #212529;
              text-align: left;
              list-style: none;
              background-color: #fff;
              background-clip: padding-box;
              border: 1px solid rgba(0, 0, 0, 0.15);
              border-radius: 0.25rem;
            }
            .Meola_care {
              width: 150px;
              background: rgb(247, 248, 255);
              display: flex;
              height: 35px;
              align-items: center;
              border-radius: 24px;
              justify-content: center;
              font-size: 13px;
              //font-weight: 700;
              cursor: pointer;
            }
            .close_drawer > div input {
              padding: 5px 12px !important;
              margin-top: 15px !important;
              height: 50px !important;
            }

            :global(.user_profile) {
              border-radius: 50%;
              height: 40px;
              width: 40px;
            }

            .colWidth {
              cursor: pointer;
              box-shadow: rgba(0, 0, 0, 0.16) 1px 3px 6px 1px;
              height: 33px;
              // font-weight: 500;
              color: black;
              border-radius: 12px !important;
            }

            .langBtn {
              background-color: ${THEME_COLOR};
              width: fit-content;
              color: rgb(51, 51, 51);
              font-size: 14px !important;
              border-radius: 12px !important;
              padding: 5px 12px !important;
              display: flex;
              align-items: center;
            }

            .btn.focus,
            .btn:focus {
              outline: 0;
              box-shadow: none;
            }

            .langIcon {
              padding-right: 4px;
            }

            .addressList {
              z-index: 9;
              padding-top: 8px;
              cursor: pointer;
            }

            .drawerHeader {
              position: sticky;
              background: #fff;
              padding-bottom: 10px;
              z-index: 999;
              top: 0;
              box-shadow: 0 2px 4px 0 #e9e9eb;
            }

            :global(.headericon) {
              cursor: pointer;
              width: 115px;
            }

            :global(.ecom_icon) {
              cursor: pointer;
              width: 120px;
              margin-right: 30px;
              margin-left: 30px;
            }

            :global(.flag_icon){
              width: 27px;
              height: 17px;
            }

            .mainLocationSection{
              cursor: pointer;
            }

            :global(.meatyicon) {
              cursor: pointer;
              width: 60px;
            }

            :global(.cannabisicon) {
              padding: 5px 15px;
              width: 100px;
              cursor: pointer;
            }

            :global(.headericon:hover, .ecom_icon:hover, .cannabisicon:hover, .meatyicon:hover) {
              transform: scale(1.05);
              transition: 0.3s;
              cursor: pointer;
            }

            .block_req {
              background: ${THEME_COLOR};
              color: #fff;
              text-align: left;
              padding: 10px;
              font-size: 12px;
            }

            // :global(.bg_color > a > div > button) {
            //   background: ${THEME_COLOR} !important;
            // }
            // :global(.bg_color > a > div > button:hover) {
            //   background: ${THEME_COLOR} !important;
            // }
            // :global(.bg_color > a > div > button:focus) {
            //   background: ${THEME_COLOR} !important;
            // }
            // :global(.bg_color > a > div > button:active) {
            //   background: ${THEME_COLOR} !important;
            // }
            :global(.close_drawer > div input) {
              padding: 5px 12px !important;
              margin-top: 15px !important;
              height: 50px !important;
            }

            .loginBtn {
              background-color: ${THEME_COLOR};
              color: ${WHITE_COLOR};
              font-size: 13px !important;
              border-radius: 12px !important;
              padding: 6px 25px !important;
            }

            .newuser_location {
              border: 1px solid #bbb;
              padding: 7px;
              cursor: pointer;
            }

            .close_icon {
              cursor: pointer;
            }

            .Search {
              margin: 0;
              color: #000;
              font-size: 15px;
            }

            .Search_gps {
              font-size: 12px;
            }

            .user_location i {
              font-size: 13px;
              padding-top: 4px;
            }

            .close_drawer {
              padding-top: 30px;
            }

            .close_drawer img {
              width: 15px;
              margin-bottom: 20px;
              cursor: pointer;
            }

            .location_drawer {
              width: 500px;
            }

            .user_location p {
              margin: 0;
              font-size: 14px;
              padding-left: 10px;
            }

            .lang_font {
              // font-weight: 500;
              font-size: 13px;
              color: ${WHITE_COLOR};
            }

            .dropdown-toggle:after{
              color: ${WHITE_COLOR};
            }

            :global(.locationSearchBox input) {
              width: 100% !important;
              font-size: 14px !important;
            }

            .main_location {
              margin: 0;
              height: 33px;
              // font-weight: 500;
              align-items: center;
              justify-content: center;
              width: auto;
              box-shadow: rgba(0, 0, 0, 0.16) 1px 3px 6px 1px;
              border-radius: 12px;
              cursor: pointer;
            }

            .location_model {
              width: 500px;
              height: 360px;
            }

            .no_location {
              position: absolute;
              left: 0;
              bottom: -30px;
            }

            .nofound {
              color: red;
              font-size: 14px;
              padding-top: 10px;
              margin: 0;
            }

            .no_location h6 {
              //font-weight: 600;
              margin-bottom: 10px;
              color: ${THEME_COLOR};
            }

            :global(.MuiDialog-paperWidthSm) {
              max-width: inherit;
            }

            :global(.MuiDialog-paperScrollPaper) {
              max-height: inherit;
            }

            .profile_menu {
              color: #000;
            }

            .ecomheader-shadow {
              // box-shadow: rgb(0 0 0 / 10%) 0px 10px 15px -4px,
              //   rgb(0 0 0 / 5%) 0px 6px 6px -2px;
            }

            .onlyLogoText {
              font-size: 16px;
              min-width: 100px;
              text-align: center;
              margin-right: 20px;
              margin-left: 15px;
            }

            .ecomLogoText {
              font-size: 16px;
              min-width: 100px;
              text-align: center;
            }

            .profile_menu:hover {
              text-decoration: none;
            }

            .navbar {
              padding: 0;
              background: ${THEME_COLOR};
            }

            .navbar-brand {
              margin-bottom: 0;
            }

            .lang_supportmain {
              width: auto;
              justify-content: center;
            }

            .profileName {
              overflow: hidden;
              white-space: nowrap;
              max-width: 90px;
              text-overflow: ellipsis;
              cursor: pointer;
            }

            :global(.profileName > a > div > button) {
              background: transparent !important;
              color: ${BLACK_COLOR} !important;
            }
            :global(.profileName > a > div > button:hover) {
              background: ${"transparent"} !important;
            }
            :global(.profileName > a > div > button:active) {
              background: ${"transparent"} !important;
            }
            :global(.profileName > a > div > button:focus) {
              background: ${"transparent"} !important;
            }
            .lang_support {
              border: 1px solid #9b9b9b33;
              padding: 4px 8px;
              font-size: 13px;
              // font-weight: 500;
              text-transform: uppercase;
              display: flex;
              align-items: center;
              background: ${GREY_VARIANT_2};
            }

            .main_profile {
              display: inline-block;
              text-align: left;
              top: 65px;
              max-width: 100%;
              background-color: white;
              border: 0px none;
              border-radius: 0px;
              margin: 0px;
              overflow-x: auto;
              padding: 0px;
              position: fixed;
              right: 40px;
              width: 12rem;
            }

            .headerLinks li {
              display: flex;
              align-items: center;
              margin: 0px 1px;
            }

            .headerLinks :global(.headerLinkIcons) {
              cursor: pointer;
            }

            .profileMenuItems {
              min-width: 80px;
              display: flex;
              align-items: center;
            }

            .User_menu {
              text-align: left;
              font-size: 14px;
              padding: 8px 0;
              // font-weight: 500;
              padding-left: 15px;
              text-transform: capitalize;
            }

            .border_main {
              border-bottom: 1px solid #d5d5d5;
            }

            a:hover {
              cursor: pointer;
            }

            .selectlang option {
              font-size: 12px;
            }

            .selectlang {
              font-size: 13px;
            }

            .userProfileName:hover {
              text-decoration: none;
            }

            .Menu_bg {
              position: fixed;
              width: 100%;
              height: 100%;
              top: 58px;
              left: 0;
              right: 0;
              z-index: 999;
              background: 0px 2px 5px 0px rgba(61, 60, 61, 1);
              display: flex;
              justify-content: center;
            }

            :global(.ant-dropdown) {
              top: 60px !important;
              position: fixed !important;
            }
            .sticky_header {
              // color: #FFFFFF;
              font-family: 'clanpro-medium';
              font-family: ${FONT_FAMILY};
              font-size: 13px;
              position: sticky;
              top: 0;
              z-index: 99;
              background: ${WHITE_COLOR};
              // background :${THEME_COLOR};
              box-shadow: rgba(0, 0, 0, 0.05) 0px 4px 2px;
            }
          `}</style>
      </Wrapper>
    )
  }
}
const mapStateToProps = (state) => {
  return {
    locale: state.locale,
  };
};
export default connect(mapStateToProps)(NewAddAddress);

// export default NewAddAddress