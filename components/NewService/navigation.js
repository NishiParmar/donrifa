import { connect } from "react-redux";
import React from "react";

import { FONT_FAMILY } from "../../lib/config";
import _JSXStyle from "styled-jsx/style";
import { getCity } from "../../services/city";
import Cities from "../cities/cities";
import { CITIES } from "../../redux/actions/actionTypes";

class Navigation extends React.Component {
  state = {
    cities: [],
  };

  componentDidMount() {
    // this.handleCity();
  }

  handleCity = () => {
    if(this.props.cities && Object.keys(this.props.cities).length){
      this.setState({ cities: this.props.cities , loading: false });
    } else {
      getCity()
        .then((response) => {
          this.props.dispatch({type: CITIES, data: response.data.data});
          this.setState({ cities: response.data.data, loading: false });
        })
        .catch((err) => {
          this.setState({ loading: false, cities: [] });
        });
    }
  };

  render() {
    return (
      <>
        <div className="row py-lg-4 py-3 bg-color">
          <div className="container">
            <h3 className="text-center mb-4 heading">We deliver to</h3>
            <Cities cities={this.state.cities} />
          </div>
        </div>
        <style jsx>
          {`
            .heading {
              font-family: ${FONT_FAMILY};
              //font-weight: 700;
            }
            .nav-item {
              flex-basis: 25%;
            }
            .bg-color {
              background-color: #f7faff;
            }
            .container {
              /* max-width: 1080px; */
              max-width: 1200px;
              position: relative;
            }
            @media (min-width: 992px) and (max-width: 1199.98px) {
              .container {
                /* max-width: 860px; */
                max-width: 100%;
              }
            }
            @media (min-width: 576px) and (max-width: 991.98px) {
              .container {
                max-width: 860px;
              }
            }
            .commUL li a {
              padding: 0;
              color: #000000;
              margin-bottom: 10px;
              text-transform: capitalize;
              opacity: 0.8;
            }
          `}
        </style>
      </>
    );
  }
}

const mapStateToProps = (state) => {
  return {
    cities: state.cities,
  };
}

export default connect(mapStateToProps)(Navigation);