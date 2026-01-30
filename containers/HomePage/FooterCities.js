// Main React Components
import React from "react";
import _JSXStyle from "styled-jsx/style";
import Router from "next/router";

// Wrapper Components
import Wrapper from "../../hoc/wrapper";

// Imported Components
import { setCookie } from "../../lib/session";
import { getZones } from "../../services/address";
import CustomSnackbar from "../../components/snackbar/snackbar";
import { SHOW_SNACKBAR } from "../../redux/actions/actionTypes";
import { connect } from "react-redux";

class FooterCities extends React.Component {
  state = {
    SelectedCity: "",
  };

  // Cities Click Zone API Call
  setLocation = (city) => {
    this.setState(
      {
        SelectedCity: city,
      },
      () => {
        getZones(
          city && city.coordinates ? city.coordinates.latitude : "",
          city && city.coordinates ? city.coordinates.longitude : ""
        )
          .then((response) => {
            setCookie(
              "lat",
              city && city.coordinates ? city.coordinates.latitude : ""
            );
            setCookie(
              "long",
              city && city.coordinates ? city.coordinates.latitude : ""
            );
            setCookie("ucity", city && city.cityName);
            window.location.href = "/Home";
          })
          .catch((err) => {
            this.throwError(err.response);
          });
      }
    );
  };

  // Throw Error Module
  throwError = (errData) => {
    switch (errData ? errData.status : "DEFAULT") {
      case 404:
        this.props.dispatch({
          type:SHOW_SNACKBAR,
          data:{
            message: "Sorry! We don't serve at your location currently.",
            variant: "error",
            timeout: 3000,
            horizontal: "left",
            vertical: "bottom",
            open:true,
          }
        });
        break;
      case 400:
        this.props.dispatch({
          type:SHOW_SNACKBAR,
          data:{
            message: errData.data.message,
            variant: "error",
            timeout: 3000,
            horizontal: "left",
            vertical: "bottom",
            open:true,
          }
        });
        break;
      default:
    }
  };

  render() {
    const { cities } = this.props;

    return (
      <Wrapper>
        <div className="row py-lg-4 py-3 footerBackground">
          <div className="container">
            <h5 className="footerHeading font-weight-bold">We deliver to</h5>
            <ul className="nav commUL" id="footerUL">
              {cities && cities.length > 0
                ? cities.map((city) => (
                    <li className="nav-item" key={city._id}>
                      <a
                        className="nav-link pointer"
                        onClick={() => {
                          this.setLocation(city);
                        }}
                      >
                        {city.cityName}
                      </a>
                    </li>
                  ))
                : ""}
            </ul>
          </div>
        </div>

        <div className="row bottomfooterbg m-0">
          <div className="col-12">
            <p className="mb-0 text-center py-2" style={{ fontSize: "12px" }}>
              © 1999-2020 Medme. All rights reserved.
            </p>
          </div>
        </div>
        <style jsx>{`
          .commUL li a {
            padding: 0;
            color: #000000;
            margin-bottom: 10px;
            text-transform: capitalize;
            opacity: 0.8;
            font-size: 13px;
            //font-weight: 600;
          }
          .footerBackground {
            background-color: #f7faff;
          }
          #footerUL li {
            flex-basis: 25%;
          }
          .bottomfooterbg {
            background-color: #eff5ff;
          }
          .footerHeading {
            margin-bottom: 15px;
            font-size: 15px;
          }
          .pointer {
            cursor: pointer;
          }
        `}</style>
      </Wrapper>
    );
  }
}

export default  connect() (FooterCities);
