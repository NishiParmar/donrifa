import React from "react";
import _JSXStyle from "styled-jsx/style";
import Wrapper from "../../../hoc/wrapper";

const NOW = 1;
const SCHEDULE = 3;

class GetDeliveryType extends React.Component {
  render() {
    const { type, Deliverybtn, seller, SelectedNow, sellerIndex } = this.props;

    let CurrentScreen = "";

    switch (type) {
      case "both":
        CurrentScreen = (
          <div>
            <div className="row pt-4">
              <div className="col-8">
                <label className="container">
                  <div className="p-0 col-12">
                    <div className="row align-items-center">
                      <div className="col-auto">
                        <p className="addressTitle">Deliver Now</p>
                      </div>
                    </div>
                  </div>
                  <p className="userAddress mt-2 mb-1">
                  ASAP orders will be delivered as soon as possible based on driver availability
                  </p>
                  <input
                    type="radio"
                    name={seller.name}
                    checked={
                      Deliverybtn &&
                      typeof Deliverybtn[seller.fullFillMentCenterId] !=
                        "undefined" &&
                      Deliverybtn[seller.fullFillMentCenterId] === NOW
                      // (!Deliverybtn[seller.fullFillMentCenterId] &&
                      //   SelectedNow)
                    }
                    id={sellerIndex + "Now"}
                    onClick={() =>
                      this.props.handleTiming(
                        NOW,
                        seller.fullFillMentCenterId,
                        seller.name
                      )
                    }
                  />
                  <span className="checkmark"></span>
                </label>
              </div>
              <div className="col-4 text-center">
                <div className="py-2 row justify-content-end">
                  <div className="col-10 text-right"></div>
                </div>
              </div>
            </div>

            <div className="row pt-3">
              <div className="col-8">
                <label className="container">
                  <div className="p-0 col-12">
                    <div className="row align-items-center">
                      <div className="col-auto">
                        <p className="addressTitle">Schedule Delivery</p>
                      </div>
                    </div>
                  </div>
                  <p className="userAddress mt-2 mb-1">
                    Select a delivery slot on your preferred day
                  </p>
                  <input
                    type="radio"
                    name={seller.name}
                    checked={
                      Deliverybtn &&
                      Deliverybtn[seller.fullFillMentCenterId] &&
                      Deliverybtn[seller.fullFillMentCenterId] === SCHEDULE
                    }
                    id={sellerIndex + "Schdule"}
                    onClick={() =>
                      this.props.handleTiming(
                        SCHEDULE,
                        seller.fullFillMentCenterId,
                        seller.name
                      )
                    }
                  />
                  <span className="checkmark"></span>
                </label>
              </div>
              <div className="col-4 text-center">
                <div className="py-2 row justify-content-end">
                  <div className="col-10 text-right"></div>
                </div>
              </div>
            </div>
          </div>
        );
        break;

      case "later":
        CurrentScreen = (
          <div className="row pt-3">
            <div className="col-8">
              <label className="container">
                <div className="p-0 col-12">
                  <div className="row align-items-center">
                    <div className="col-auto">
                      <p className="addressTitle">Schedule Delivery</p>
                    </div>
                  </div>
                </div>
                <p className="userAddress mt-2 mb-1">
                  Select a delivery slot on your preferred day
                </p>
                <input
                  type="radio"
                  name={seller.name}
                  checked={
                    Deliverybtn &&
                    Deliverybtn[seller.fullFillMentCenterId] &&
                    Deliverybtn[seller.fullFillMentCenterId] === SCHEDULE
                  }
                  id={sellerIndex + "Schdule"}
                  onClick={() =>
                    this.props.handleTiming(
                      SCHEDULE,
                      seller.fullFillMentCenterId,
                      seller.name
                    )
                  }
                />
                <span className="checkmark"></span>
              </label>
            </div>
            <div className="col-4 text-center">
              <div className="py-2 row justify-content-end">
                <div className="col-10 text-right"></div>
              </div>
            </div>
          </div>
        );
        break;

      case "now":
        CurrentScreen = <h1>nownow</h1>;
        break;
    }

    return (
      <Wrapper>
        {CurrentScreen}

        <style jsx>
          {`
            .next {
              width: 150px !important;
              font-size: 14px !important;
            }

            .next:disabled {
              background: #999;
            }

            :global(.seller_info) {
              cursor: pointer;
            }

            :global(.store-liners) {
              margin: 0;
              font-size: 12px;
            }

            :global(.store-liners.name) {
              margin: 0;
              font-size: 12px;
              // font-weight: 500;
            }

            :global(.store-liners.number) {
              margin: 0;
              font-size: 10px;
              color: #767676;
            }

            :global(.store-logo) {
              border-radius: 2px;
              height: 30px;
              margin: auto;
              display: block;
              width: 30px;
              object-fit: cover;
            }

            :global(.slot) {
              margin: 0;
            }

            :global(.slot span) {
              display: block;
              // color: #fff !important;
            }

            .store-info {
              border-right: solid 1px #d8d6d6;
            }
          `}
        </style>
      </Wrapper>
    );
  }
}

export default GetDeliveryType;
