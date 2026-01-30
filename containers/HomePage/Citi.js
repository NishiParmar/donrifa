// Main React Components
import React from "react";
import _JSXStyle from "styled-jsx/style";
import Router from "next/router";

// Wrapper Components
import Wrapper from "../../hoc/wrapper";

// Imported Components
import { getCookie, setCookie } from "../../lib/session";
import CustomSnackbar from "../../components/snackbar/snackbar";

// Img && Color
import { Crossmark, CROSS } from "../../lib/config";

// Services Components
import { getCitiesHome } from "../../services/generic";
import { getZones } from "../../services/address";
import { SHOW_SNACKBAR } from "../../redux/actions/actionTypes";
import { connect } from "react-redux";

class Cities extends React.Component {
  state = {
    cities: [],
    status: false,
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
        <div className="position-relative">
          <ul className="nav commUL" id="bannerUL">
            {cities && cities.length > 0
              ? cities.map((city) => (
                  <li className="nav-item" key={city._id}>
                    <a
                      className="nav-link citi"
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
        <style jsx>
          {`
            #bannerUL li {
              flex-basis: 25%;
            }
            .commUL li a {
              padding: 0;
              color: #000000;
              margin-bottom: 10px;
              text-transform: capitalize;
              opacity: 0.8;
            }
            #bannerUL li a {
              opacity: 0.8;
              //font-weight: 600;
              padding-bottom: 5px;
            }
            .nav a {
              font-size: 13px;
            }
            .citi {
              cursor: pointer;
            }
            .noData {
              top: -56px;
              width: 100%;
              background: #fa4a5b;
              border-top-width: 0;
              box-shadow: 0 1px 7px 0 #d4d5d9;
              padding: 10px;
              color: #fff;
              // font-weight: 500;
              position: absolute;
              font-size: 13px;
            }
            .cross-icon {
              position: absolute;
              right: 14px;
              top: 15px;
              cursor: pointer;
            }
          `}
        </style>
      </Wrapper>
    );
  }
}

export default connect() (Cities);
