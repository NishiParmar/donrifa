import React from "react";
import { Marker, Map } from "google-maps-react";
import _JSXStyle from "styled-jsx/style";
import { BLACK_COLOR, Current_Location, FONT_FAMILY, MY_Location, THEME_COLOR, WHITE_COLOR } from "../../lib/config";
// import { getExternalSearch } from "../../services/address";
import LocationSearchInput from "../../containers/location/location-search-box";
import { removeCookie, setCookie } from "../../lib/session";
import { getAreaFromGoogle, getCountryFromGoogle, getPinCodeFromGoogle, getStateFromGoogle } from "../../lib/location/location";
import Wrapper from "../../hoc/wrapper";
import Image from "../image/image";
import { geocodeByAddress } from "react-places-autocomplete";
import { connect } from "react-redux";


class MapAddress extends React.Component {
  constructor(props) {
    super(props);
    this.state = {
      currentLat: this.props.latitude,
      currentLong: this.props.longitude,
      // currentLat: this.props.latitude || 25.0724998,
      // currentLong: this.props.longitude || 55.4007009,
      markers: [
        {
          name: "Current position",
          position: {
            currentLat: this.props.latitude,
            currentLong: this.props.longitude,
            // currentLat: this.props.latitude || 25.0724998,
            // currentLong: this.props.longitude || 55.4007009,
          },
        },
      ],
    };
  }

  componentDidMount = () => {
    if (this.props.MapData?.lat) {
      this.setState({
        currentLat: this.props.MapData ? this.props.MapData.lat : 12.972442,
        currentLong: this.props.MapData ? this.props.MapData.lng : 77.580643
      }, () => {
        this.getAddressHelper(this.state.currentLat, this.state.currentLong)
      })
    } else {
      if(this.props.selectedAddress){
        this.getAddressHelper(this.props.selectedAddress.latitude, this.props.selectedAddress.longitude)
      } else {
        this.getAddressHelper(this.state.currentLat, this.state.currentLong)
        this.handleIpLocation() //detect current location
      }
    }
  }
  handleIpLocation = () => {
    navigator.geolocation.getCurrentPosition(
      (position) => {

        this.setState(
          {
            currentLat: position.coords.latitude,
            currentLong: position.coords.longitude
          }, () => this.getAddressHelper(this.state.currentLat, this.state.currentLong)
        );
      },
    );
  };
  onMarkerDragEnd = (coord, index) => {
    // console.log("onMarkerDragEnd", coord)
    const { latLng } = coord;
    let lat = latLng.lat();
    let lng = latLng.lng();
    this.setState({ currentLat: lat, currentLong: lng })
    this.getAddressHelper(lat, lng);
    this.setState((prevState) => {
      const markers = [...this.state.markers];
      markers[index] = { ...markers[index], position: { lat, lng } };
      return { markers };
    });
  };

  // function generates {lat, lng, address, and city name which is saved in cookies}
  getAddressHelper = (lat, lng) => {
    let google = window.google;
    let geocoder = new google.maps.Geocoder();
    let latlng = new google.maps.LatLng(lat, lng);
    geocoder.geocode({ latLng: latlng }, (results, status) => {
      let resLength = results && results[0].address_components.length;
      if (status === google.maps.GeocoderStatus.OK) {
        let latLong;
        let country = "";
        let city = "";
        let area = "";
        let zipCode = "";
        let state = "";
        geocodeByAddress(results[0].formatted_address)
        .then((results) => {
          let address = results[0].formatted_address;   
            country = getCountryFromGoogle(results[0].address_components);
            area = getAreaFromGoogle(results[0].address_components);
            let addressLine = address.toString().substr(0, address.indexOf(area)) || address;
            if (resLength <= 5) {
              let makedata = {
                address: country == 'United Arab Emirates' ? address : addressLine,
                area: results[0].address_components[2].long_name,
                city: results[0].address_components[resLength - 3].long_name,
                country: getCountryFromGoogle(results[0].address_components),
                lat: lat,
                lng: lng,
                zipCode: getPinCodeFromGoogle(results[0].address_components),
                state: getStateFromGoogle(results[0].address_components)
              };
              this.setState({
                addressData: makedata,
                currentLat: makedata.lat,
                currentLong: makedata.lng
              });
            } else {
              let makedata = {
                address: country == 'United Arab Emirates' ? address : addressLine,
                area: results[0].address_components[2].long_name,
                city: results[0].address_components[resLength - 5].long_name,
                country: getCountryFromGoogle(results[0].address_components),
                lat: lat,
                lng: lng,
                zipCode: getPinCodeFromGoogle(results[0].address_components),
                state: getStateFromGoogle(results[0].address_components)
              };
    
              this.setState({
                addressData: makedata,
                currentLat: makedata.lat,
                currentLong: makedata.lng
              });
            }
          })
      }
    });
  };
  handleConfrom = () => {
    if (this.props.header) {
      this.props.handleAddressModel()
      setCookie('ucity', this.state.addressData.city)
    } else {
      this.props.handleModelScreen()
      this.props.handleGetAddressFromMap(this.state.addressData)
    }
  }
  handleChange = (e) => {
    getExternalSearch(e.target.value).then((res) => {
    })
  }
  updateUserAddress = (data) => {
    this.setState({
      addressData: data,
      currentLat: data.lat,
      currentLong: data.lng
    }, () => {
      this.props.handleGetAddressFromMap(this.state.addressData)
    });
  }
  render() {
    const {isMobile,locale} =this.props
    const { currentLat, currentLong } = this.state;
    const iconMarker = new window.google.maps.MarkerImage(
      Current_Location,
      null, /* size is determined at runtime */
      null, /* origin is 0,0 */
      null, /* anchor is bottom center of the scaled image */
      new window.google.maps.Size(32, 32)
      );
    return (
      <div className="position-relative" style={{ height: "100%" }}>
        <div className="address_module">
          <div className="position-releative drawerWidth mt-2 crossIcon" style={{ width: "100%" }}>
            <LocationSearchInput
              updateLocation={this.updateUserAddress}
              handleChange={this.updateUserAddress}
              showOnlyAddress={true}
              address={this.state.addressData && this.state.addressData.address}
              locale={locale}
            ></LocationSearchInput>
          </div>
        </div>
        <Map
          {...this.props}
          center={{
            lat: this.state.currentLat,
            lng: this.state.currentLong,
          }}
          fullscreenControl={false}
          initialCenter={{
            lat: currentLat,
            lng: currentLong,
          }}
          centerAroundCurrentLocation={false}
          containerStyle={{
            height: "100%",
            position: "relative",
            width: "100%",
          }}
        >
          <Marker
            position={{ lat: currentLat, lng: currentLong }}
            draggable={true}
            onDragend={(t, map, coord) =>
              this.onMarkerDragEnd(coord)
            }
            icon={iconMarker}
          />
        </Map>
        { isMobile ? (
          <Wrapper>
             {/* Continue button */}
             <div className="button_div">
              <button className="locateme_button" onClick={this.handleIpLocation}><Image alt="MY_Location" src={MY_Location} width="13px" className="mr-2" priority/> {locale?.LocateMe}</button>
            </div>
             <div className="col-12 applyBtnContainer">
                <div className="row align-items-center">
                  <div className="col-12">
                    <button
                      type="button"
                      className="applyBtn"
                      onClick={this.handleConfrom}
                    >
                      {locale?.CONTINUE}
                    </button>
                  </div>
                </div>
              </div>
          </Wrapper>
        ) :(
          <Wrapper>
            <div className="button_div pos-Bottom">
              <button className="locateme_button" onClick={this.handleIpLocation}>
                <Image alt="MY_Location" src={MY_Location} width="13px" className="mr-2" priority/> 
                <lable className="mb-0 mt-1">{locale?.LocateMe}</lable>
              </button>
            </div>
            <div className="Confirm_button_div">
              {this.state.addressData && this.state.addressData.address ? 
              <button className="continue_button" onClick={this.handleConfrom}>{locale?.CONFIRMLOCATION}</button>
              : <button className="Discontinue_button">{locale?.CONFIRMLOCATION}</button>}
            </div>
          </Wrapper>
        )}
        
        
        <style jsx>
          {`
          :global(.gmnoprint){
            bottom: 222px!important;
          }
         .locateme_button{
          background: white;
          height: 40px;
          width: 140px;
          color : ${THEME_COLOR};
          border : 1px solid ${THEME_COLOR};
          border-radius : 6px;
          display: flex;
          justify-content: center;
          align-items: center;
         }
         .button_div{
          position: absolute;
          bottom: 10%;
          left: 5%;
         }
         .pos-Bottom{
          bottom: 5%;
         }
         .Confirm_button_div{
          position: absolute;
          bottom: 24px;
          right: 67px;
         }
         .continue_button{
          background: ${THEME_COLOR};
          height: 40px;
          // width: 140px;
          color : ${BLACK_COLOR};
          border : 1px solid ${THEME_COLOR};
          border-radius : 6px;
          width: 140px;
         }
         .Discontinue_button{
          background: ${"#999"};
          height: 40px;
          // width: 140px;
          color : ${WHITE_COLOR};
          border : 1px solid ${"#999"};
          border-radius : 6px;
         }
         .address_module{
         
         
          display: flex;
          align-items: center;
          position: absolute;
          z-index: 5;
          top: 62px;
          left: 14px;
          padding: 10px;
          width: 95%;
         }
         .pTages{
          text-overflow: ellipsis;
          overflow: hidden;
          white-space: nowrap;
          font-size: 14px;
          //font-weight: 600;
         }
         .applyBtnContainer {
          position: fixed;
          bottom: 0px;
          left: 0;
          right: 0;
          padding: 10px 10px;
          background:${WHITE_COLOR}!important;
          overflow-x: hidden;
          box-shadow: 0px 0 10px rgba(0, 0, 0, 0.2);
        }
        .applyBtn{
          width: 100%;
          height: 35px;
          border-radius: 4px;
          background: ${THEME_COLOR};
          border: 1px solid ${THEME_COLOR};
          color: #2F2F2F;
          font-family: 'clanpro-medium';
          font-family: ${FONT_FAMILY};
          font-size: 13px;
        }
        `}
        </style>
      </div>

      // Important! Always set the container height explicitly

    );
  }
}

const mapStateToProp = (state) => {
  return {
    locale: state.locale,
  };
};
export default connect(mapStateToProp)(MapAddress);

