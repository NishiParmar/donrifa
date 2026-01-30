import React, { Component } from "react";
import _JSXStyle from "styled-jsx/style";

// wrapping component
import Wrapper from "../../../hoc/wrapper";
import { dummy, GREY_VARIANT_5, THEME_COLOR } from "../../../lib/config";
import Context from "../../../context/context";
// star-rating component
// import StarRating from "../../components/Rating/StarRating";

import { ProductSizes } from "../../../fixtures/products/product-data";
import SellerInfo from "./seller-data/seller-data";
import SellerFilterSec from "./filters/seller-filter";

class ChooseSeller extends Component {
  constructor(props) {
    super(props);
    this.state = {
      activeLink: "",
      openrating: false
    };
  }

  componentDidMount() {
    this.setState({
      openrating: true
    });
  }
  // Function for adding slug in URL
  handelTabClick = data => {
    this.setState({
      activeLink: data
    });
  };
  render() {
    return (
      <Context.Consumer>
        {Context => {
          return (
            <Wrapper>
              <div className="container-fluid">
                <div className="col-12">
                  <div className="row mx-4 py-3">
                    <div className="col-2 ProductPicSec">
                      <img src={dummy} alt=""></img>
                    </div>
                    <div className="col">
                      <div className="ProductCard">
                        <h5>{Context.locale.Product_Name}</h5>
                        <p className="m-0">{Context.locale.Brand_Name}</p>
                        {/* Rating Module */}
                        <p className="m-0 rating d-flex align-items-center">
                          {/* <StarRating />  */}
                          <span>132</span>{" "}
                        </p>
                        <p id="P_color">Color: Navy Blue</p>
                        <ul className="list-unstyled ProductSize">
                          {ProductSizes &&
                            ProductSizes.map((data, index) => (
                              <li
                                key={index}
                                className={
                                  data === this.state.activeLink
                                    ? "activeLink"
                                    : "inactiveLink"
                                }
                                onClick={this.handelTabClick.bind(this, data)}
                              >
                                <span>{data}</span>
                              </li>
                            ))}
                        </ul>
                      </div>
                    </div>
                  </div>
                  <div className="row mx-4 py-3">
                    <div className="col-2 p-0 SellerFilterSec">
                      <SellerFilterSec />
                    </div>
                    <div className="col">
                      <SellerInfo />
                    </div>
                  </div>
                </div>
              </div>
              <style jsx>
                {`
                  .ProductPicSec,
                  .SellerFilterSec {
                    max-width: 180px;
                  }
                  .ProductPicSec > img {
                    width: 100%;
                    object-fit: cover;
                  }
                  .rating span {
                    font-size: 12px;
                  }
                  .ProductCard #P_color {
                    font-size: 15px;
                  }
                  .ProductSize {
                    display: flex;
                  }
                  .ProductSize .inactiveLink {
                    width: 60px;
                    height: 30px;
                    border: 1px solid ${GREY_VARIANT_5};
                    margin: 0 8px 0 0;
                    position: relative;
                  }
                  .ProductSize li span {
                    position: absolute;
                    top: 50%;
                    left: 50%;
                    transform: translate(-50%, -50%);
                    font-size: 12px;
                  }
                  .ProductSize .activeLink {
                    width: 60px;
                    height: 30px;
                    border: 1px solid ${THEME_COLOR};
                    margin: 0 8px 0 0;
                    position: relative;
                  }
                `}
              </style>
            </Wrapper>
          );
        }}
      </Context.Consumer>
    );
  }
}

export default ChooseSeller;
