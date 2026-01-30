import React, { Component } from "react";
import { connect } from "react-redux";
import {
  trackingBike,
  home,
  store,
  GEOLOCATION_TEST_KEY,
} from "../../lib/config";
import {
  withGoogleMap,
  Marker,
  GoogleMap,
  DirectionsRenderer,
} from "react-google-maps";

class Map extends Component {

  state = {
    directions: null,
  };
  

  componentDidMount() {

     setTimeout(()=>{
      const directionsService = new google.maps.DirectionsService();
      let origin = {
        lat: this.props.drawerData.pickupAddress.lat,
        lng: this.props.drawerData.pickupAddress.long,
      };         
      if(this.props.drawerData &&
      this.props.drawerData.status &&
      this.props.drawerData.status.status >= 5 &&
      this.props.drawerData.status.status != 13 &&
      this.props.drawerData.status.status != 7 &&
      this.props.drawerData.driverDetails &&
      this.props.drawerData.driverDetails.firstName!=''){
        origin = {
          lat: this.props.onlineTracking.latitude,
          lng: this.props.onlineTracking.longitude,
        };   
      }
      const destination = {
        lat: this.props.drawerData.deliveryAddress.latitude,
        lng: this.props.drawerData.deliveryAddress.longitude,
      };
      if(destination.lat){
      directionsService.route(
        {
          origin: origin,
          destination: destination,
          travelMode: 'DRIVING',
        },
        (result, status) => {

          if (status === google.maps.DirectionsStatus.OK) {

            this.setState({
              directions: result,
            });
          } else {
            console.error(`error fetching directions ${result}`);
          }
        }
      );
      }
      //Will execute when screen is focused
    },500)

    this.setState({
      demoFancyMapStyles: [
        {
            "featureType": "water",
            "elementType": "geometry",
            "stylers": [
                {
                    "color": "#e9e9e9"
                },
                {
                    "lightness": 17
                }
            ]
        },
        {
            "featureType": "landscape",
            "elementType": "geometry",
            "stylers": [
                {
                    "color": "#f5f5f5"
                },
                {
                    "lightness": 20
                }
            ]
        },
        {
            "featureType": "road.highway",
            "elementType": "geometry.fill",
            "stylers": [
                {
                    "color": "#ffffff"
                },
                {
                    "lightness": 17
                }
            ]
        },
        {
            "featureType": "road.highway",
            "elementType": "geometry.stroke",
            "stylers": [
                {
                    "color": "#ffffff"
                },
                {
                    "lightness": 29
                },
                {
                    "weight": 0.2
                }
            ]
        },
        {
            "featureType": "road.arterial",
            "elementType": "geometry",
            "stylers": [
                {
                    "color": "#ffffff"
                },
                {
                    "lightness": 18
                }
            ]
        },
        {
            "featureType": "road.local",
            "elementType": "geometry",
            "stylers": [
                {
                    "color": "#ffffff"
                },
                {
                    "lightness": 16
                }
            ]
        },
        {
            "featureType": "poi",
            "elementType": "geometry",
            "stylers": [
                {
                    "color": "#f5f5f5"
                },
                {
                    "lightness": 21
                }
            ]
        },
        {
            "featureType": "poi.park",
            "elementType": "geometry",
            "stylers": [
                {
                    "color": "#dedede"
                },
                {
                    "lightness": 21
                }
            ]
        },
        {
            "elementType": "labels.text.stroke",
            "stylers": [
                {
                    "visibility": "on"
                },
                {
                    "color": "#ffffff"
                },
                {
                    "lightness": 16
                }
            ]
        },
        {
            "elementType": "labels.text.fill",
            "stylers": [
                {
                    "saturation": 36
                },
                {
                    "color": "#333333"
                },
                {
                    "lightness": 40
                }
            ]
        },
        {
            "elementType": "labels.icon",
            "stylers": [
                {
                    "visibility": "off"
                }
            ]
        },
        {
            "featureType": "transit",
            "elementType": "geometry",
            "stylers": [
                {
                    "color": "#f2f2f2"
                },
                {
                    "lightness": 19
                }
            ]
        },
        {
            "featureType": "administrative",
            "elementType": "geometry.fill",
            "stylers": [
                {
                    "color": "#fefefe"
                },
                {
                    "lightness": 20
                }
            ]
        },
        {
            "featureType": "administrative",
            "elementType": "geometry.stroke",
            "stylers": [
                {
                    "color": "#fefefe"
                },
                {
                    "lightness": 17
                },
                {
                    "weight": 1.2
                }
            ]
        }
    ]
    });



  }

  render() {

    const GoogleMapExample = withGoogleMap((props) => (
      <GoogleMap
        defaultZoom={15}
        defaultOptions={{ mapTypeControl: false,styles: this.state.demoFancyMapStyles }}
        center={{
          lat: this.props.drawerData.deliveryAddress.latitude,
          lng: this.props.drawerData.deliveryAddress.longitude,
        }}
        centerAroundCurrentLocation={true}
        defaultCenter={{
          lat: parseFloat(
            this.props &&
              this.props.onlineTracking &&
              this.props.onlineTracking.latitude
          )
            ? parseFloat(
                this.props &&
                  this.props.onlineTracking &&
                  this.props.onlineTracking.latitude
              )
            : parseFloat(this.props && this.props.driverDefLat),
          lng: parseFloat(
            this.props &&
              this.props.onlineTracking &&
              this.props.onlineTracking.longitude
          )
            ? parseFloat(
                this.props &&
                  this.props.onlineTracking &&
                  this.props.onlineTracking.longitude
              )
            : parseFloat(this.props.driverDefLon),
        }}
      >
        {this.state.directions ? (
        <DirectionsRenderer 
          directions={this.state.directions}
          defaultOptions={{suppressMarkers: true, polylineOptions: {strokeColor: '#3a235f', strokeWeight: 5}}}
        />
        ) :""}
        <Marker
          // defaultIcon={
          //   Object.keys(this.props.onlineTracking).length > 0
          //     ? 'http://www.developerdrive.com/wp-content/uploads/2013/08/ddrive.png'
          //     : ""
          // }
          icon={trackingBike}
          position={{
            lat: parseFloat(this.props.onlineTracking.latitude),
            lng: parseFloat(this.props.onlineTracking.longitude),
          }}
        >
          {this.props.drawerData &&
          this.props.drawerData.status &&
          this.props.drawerData.status.status >= 5 &&
          this.props.drawerData.status.status != 13 &&
          this.props.drawerData.status.status != 7 &&
          this.props.drawerData.driverDetails &&
          this.props.drawerData.driverDetails.firstName!='' ? (
            <div className="blueBox">
              <div>Arriving in</div>
              <div>
                {this.props.onlineTracking && this.props.onlineTracking.eta}
              </div>
            </div>
          ) : (
            ""
          )}
        </Marker>
        <Marker
          icon={home}
          position={{
            lat: parseFloat(this.props.drawerData.pickupAddress.lat),
            lng: parseFloat(this.props.drawerData.pickupAddress.long),
          }}
        ></Marker>
        <Marker
          icon={store}
          position={{
            lat: parseFloat(this.props.drawerData.deliveryAddress.latitude),
            lng: parseFloat(this.props.drawerData.deliveryAddress.longitude),
          }}
        ></Marker>
      </GoogleMap>
    ));

    return (
      <div>
        <GoogleMapExample
          loadingElement={<div style={{ height: `100%` }} />}
          containerElement={<div style={{ height: `50vh` }} />}
          mapElement={<div style={{ height: `100%` }} />}
          googleMapURL={`https://maps.googleapis.com/maps/api/js?key=${GEOLOCATION_TEST_KEY}&libraries=geometry,drawing,places`}
        />
      </div>
    );
  }
}

const mapStateToProps = (state) => {
  return {
    onlineTracking: state.orderTracking,
    drawerData: state.drawerData,
    driverDefLat:
      state.drawerData &&
      state.drawerData.driverDetails &&
      state.drawerData.driverDetails.location &&
      state.drawerData.driverDetails.location.lat,
    driverDefLon:
      state.drawerData &&
      state.drawerData.driverDetails &&
      state.drawerData.driverDetails.location &&
      state.drawerData.driverDetails.location.lon,
  };
};

export default connect(mapStateToProps, null)(Map);
