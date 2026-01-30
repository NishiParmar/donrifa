// Main React Components
import React from "react";
import _JSXStyle from "styled-jsx/style";

// Wrapper Components
import Wrapper from "../../hoc/wrapper";

// Imported Components
import Banner from "./Banner";
import Service from "./Services";
import SubFooter from "./SubFooter";
import FooterCities from "./FooterCities";
import { Features } from "./Features";
import { Essentials } from "./Essentials";
import { Browse } from "./Browse";
import { Delivery } from "./Delivery";
import SubFooter from "../../components/subfooter/home-subFooter";
import Footerbottom from "../../components/Footer/footer";

// Service Components
import { getCitiesHome } from "../../services/generic";

export default class MainIndex extends React.Component {
  state = {
    cities: [],
  };

  componentDidMount() {
    this.handleGetCity();
  }

  // Get City List
  handleGetCity = () => {
    getCitiesHome()
      .then((response) => {
        this.setState({ cities: response.data.data });
      })
      .catch((err) => {
        this.setState({ cities: [] });
      });
  };

  render() {
    const { cities } = this.state;

    return (
      <Wrapper>
        {/* Banner Module */}
        <Banner cities={cities} />

        {/* Services Module */}
        {/* <Service /> */}

        <Features />

        <Essentials />

        <Browse />

        <Delivery />

        {/* Delivery Instruction Module */}
        {/* SubFooter Module */}
        <div className="pt-5">
          <SubFooter />
        </div>

        {/* Footer Module */}
        <Footerbottom />

        {/* Footer City Module */}
        <FooterCities cities={cities} />

        <style jsx>
          {`
            :global(.fontsz10) {
              font-size: 10px;
            }
            :global(.fontsz13) {
              font-size: 13px;
            }
            :global(.fontsz14) {
              font-size: 14px;
            }
            :global(.fontWt5) {
              // font-weight: 500;
            }
            :global(.fontWt6) {
              //font-weight: 600;
            }
            :global(.fontWt7) {
              //font-weight: 700;
            }
            :global(.bg-coolBlue) {
              background: #f7faff !important;
            }

            :global(.subHdrColr) {
              color: #1c1b46;
            }
            :global(.ashClrDark) {
              color: #2c2c2c;
            }
            :global(.savingBtn, .savingBtn:hover) {
              color: #157667;
              font-size: 10px;
              //font-weight: 600;
              background: #bae7e4;
            }
            :global(.getStartBrwnBtn) {
              color: #bc611e;
              font-size: 10px;
              //font-weight: 600;
              background: #f2781f45;
            }
            :global(.getStartBluBtn) {
              color: #3e5e9a;
              font-size: 10px;
              //font-weight: 600;
              background: #0f87ff45;
            }

            @media (max-width: 575.98px) {
              :global(.subHdrmobFtSz) {
                font-size: 14px !important;
              }
              :global(.descMobFtSz) {
                font-size: 13px !important;
              }
              :global(.medicineDeliverImg) {
                height: 150px;
              }
            }
          `}
        </style>
      </Wrapper>
    );
  }
}
