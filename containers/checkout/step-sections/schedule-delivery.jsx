// Main React Components
import React from "react";
import _JSXStyle from "styled-jsx/style";

// wrapper Components
import Wrapper from "../../../hoc/wrapper";
import Context from "../../../context/context";

// Imported Components
import { formatOrderDateSlots } from "../../../lib/date-operation/date-operation";
import { getSheduleBookingType } from "../../../lib/checkoutDelivery";
import { getCookie, getLocalStorage } from "../../../lib/session";
import CustomSlotsTab from "../../../components/tabs/slots";
import { getDeliverySlots } from "../../../services/checkout";
import { getStoreDetails } from "../../../services/servicecity";
import Model from "../../../components/model/model";

// Date Picker material UI Components
import "date-fns";
import DateFnsUtils from "@date-io/date-fns";
import {
  MuiPickersUtilsProvider,
  DatePicker,
  TimePicker,
} from "material-ui-pickers";

// Img && Color
import {
  CAT_FLOW,
  THEME_COLOR,
  CROSS_ICON,
} from "../../../lib/config";

// moment Components
import moment from "moment";

const NOW = 1;
const SCHEDULE = 3;
let PayloadArray = [];

const Now_txt = "now";
const Later_txt = "later";
const Both_txt = "both";

class ScheduleDelivery extends React.Component {
  state = {
    slotList: [],
    selectedSlot: {},
    deliveryInfo: [],
    catData: "",
    SlotTiming: false,
    Defaultbtn: true,
    selecedStoreIndex: 0,
    ShowSchudleDelivery: false,
    SelectedMethod: "",
    SellerProductId: [],
    disabled: true,
    selectedTime: null,
    showTiming: false,
  };

  componentDidMount() {
    const { myCart, selfpickup } = this.props;
    const { sellers } = myCart || {};

    this.setState(
      {
        selectedSellerPickUp: sellers && sellers[0] ? sellers[0] : "",
        catData: JSON.parse(getLocalStorage(CAT_FLOW)),
      },
      () => {
        selfpickup == "selfpickup" ? "" : this.handleSlots(); // Get Slots API Call
        this.storeDetails(); // Get Store Details API Call
      }
    );
  }

  // Api call to get storeDetails
  storeDetails = () => {
    const { selectedSellerPickUp } = this.state;

    let params = {
      s_id: selectedSellerPickUp && selectedSellerPickUp.fullFillMentCenterId,
      lat: getCookie("lat"),
      long: getCookie("long"),
      timezone: moment().utcOffset(),
    };

    getStoreDetails(params)
      .then((response) => {
        this.setState({
          storeData: response && response.data,
        });
      })
      .catch((err) => {
        this.setState({
          storeData: [],
        });
      });
  };

  // Promise for Slot API
  handleSlots = () => {
    const { Store } = this.props;

    let driverType = Store && Store[0] ? Store[0].driverTypeId : "";
    let StoreMainId = Store && Store[0] ? Store[0].fullFillMentCenterId : "";
    let dateRange = [];

    Array.from(new Array(7)).map((item, itemIndex) => {
      dateRange.push(
        moment(new Date()).add(itemIndex, "days").format("YYYY-MM-DD")
      );
    });

    Promise.all(
      dateRange.map((date) => this.getSlotByDate(date, driverType, StoreMainId))
    ).then((values) => {
      this.setState({
        slotList: values,
      });
    });
  };

  // Get Slots API Call
  getSlotByDate = (date, driverType, StoreMainId) => {
    return new Promise((resolve, reject) => {
      let payload = {
        // storeId: driverType == 1 ? StoreMainId : "0",
        storeId: 0,
        date: date,
        bufferTime: 0,
        latitude: getCookie("lat"),
        longitude: getCookie("long"),
        zoneId: getCookie("Zoneid"),
      };

      getDeliverySlots(payload)
        .then((data) => {
          return resolve({ date: date, slots: data.data && data.data.data });
        })
        .catch((err) => {
          return reject(0);
        });
    });
  };

  // Show Date in UI Module
  handleDate = (item, index) => {
    switch (index) {
      case 0:
        return "Today";
        break;

      case 1:
        return "Tomorrow";
        break;

      case 2:
        return moment(item.date).format("dddd");
        break;

      case 3:
        return moment(item.date).format("dddd");
        break;

      case 4:
        return moment(item.date).format("dddd");
        break;

      case 5:
        return moment(item.date).format("dddd");
        break;

      case 6:
        return moment(item.date).format("dddd");
        break;
    }
  };

  // Delivery Now / Later Radio Button Function
  handleTiming = (delivery, sellerId, sellername, seller) => {
    this.setState({
      disabled: true,
    });

    let SellerProductId = [];
    seller &&
      seller.products &&
      seller.products.map((productdata, index) => {
        return SellerProductId.push(productdata._id);
      });

    if (delivery == 3) {
      this.setState({
        ShowSchudleDelivery: true,
        SelectedMethod: 3,
        StoreFullfillmentId: sellerId,
        SellerProductId: SellerProductId,
        SellerName: sellername,
      });
    } else {
      this.setState({
        ShowSchudleDelivery: false,
        SelectedMethod: 1,
        StoreFullfillmentId: sellerId,
        SellerProductId: SellerProductId,
        SellerName: sellername,
        disabled: false,
      });
    }
  };

  // Slot Selection
  handleSlotSelection = (slot, selectedSeller) => {
    this.setState({
      selectedSlot: slot,
      disabled: false,
    });
  };

  // Tabs Change Module
  handleChange = async (index, seller) => {
    if (index > -1) {
      this.setState({
        selecedStore: seller[index].fullFillMentCenterId,
        SlotTiming: false,
        selecedStoreIndex: index,
      });
    }
  };

  // Save Btn Module and Making Payload
  saveDeliverySlot = async () => {
    let payload = {
      storeId: this.state.StoreFullfillmentId,
      type: this.state.SelectedMethod,
      slotId:
        this.state.selectedSlot && this.state.selectedSlot._id
          ? this.state.selectedSlot._id
          : "",
      productId: this.state.SellerProductId,
    };

    PayloadArray.push(payload);

    await this.props.handleOrderPayload(
      PayloadArray,
      this.state.SellerName,
      this.state.SelectedMethod
    );
    await this.props.handleSaveSlotSelection(this.state.StoreFullfillmentId);
    await this.props.handleNext();
  };

  // Open / Close Store Timing Module
  handleStoreTiming = () => {
    this.setState({
      showTiming: !this.state.showTiming,
    });
  };

  render() {
    const {
      slotList,
      selectedSlot,
      selecedStore,
      selectedSellerPickUp,
      storeData,
    } = this.state;
    const {
      locale,
      myCart,
      handleOrderPayload,
      Store,
      deliveryType,
      selfpickup,
    } = this.props;
    const { sellers } = myCart || {};

    let selectedSeller =
      (sellers && sellers[0] && sellers[0].fullFillMentCenterId) || "";

    let finalTabData = [];

    slotList &&
      slotList.map((item, index) => {
        item && item.slots && item.slots.length > 0
          ? finalTabData.push({
              label: this.handleDate(item, index),
              content: (
                <div
                  className={
                    item.slots && item.slots.length > 4
                      ? "row pt-2 slot_timing"
                      : "row pt-2"
                  }
                >
                  {item.slots && item.slots.length > 0 ? (
                    item.slots.map((slot, slotIndex) => (
                      <div className="col-12" key={"slot-" + slotIndex}>
                        <label className="container">
                          <div className="p-0 col-12">
                            <div className="row align-items-center">
                              <div className="col-auto">
                                <p className="addressTitle">
                                  {`${formatOrderDateSlots(
                                    slot.startTimeISO
                                  )} - ${formatOrderDateSlots(
                                    slot.endTimeISO
                                  )}`}
                                </p>
                              </div>
                            </div>
                          </div>

                          <input
                            type="radio"
                            name="slot-grp"
                            id={"slot-list-" + slotIndex}
                            checked={selectedSlot._id === slot._id}
                            onClick={() =>
                              this.handleSlotSelection(slot, selectedSeller)
                            }
                          />
                          <span className="checkmark"></span>
                        </label>
                      </div>
                    ))
                  ) : (
                    <div>
                      <p style={{ fontSize: "14px" }}>
                        No slots available for this day.
                      </p>
                    </div>
                  )}
                </div>
              ),
            })
          : "";
      });

    return (
      <Wrapper>
        {/* Store Details Module */}
        {Store && Store.length > 0
          ? Store.map((seller, sellerIndex) => (
              <div>
                <div className="row my-4 pb-3 border-bottom align-items-center">
                  <div className="col-auto">
                    <img
                      src={seller.logo && seller.logo.logoImageweb}
                      className="store-logo"
                      alt=""
                    />
                  </div>
                  <div className="col-auto pl-0">
                    <p className="store-liners name mt-2">{seller.name}</p>
                    <p className="store-liners number">
                      {seller && seller.products && seller.products.length}{" "}
                      Products
                    </p>
                  </div>
                </div>

                {deliveryType && (
                  <div>
                    {(deliveryType == Now_txt || deliveryType == Both_txt) && (
                      <div className="row">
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
                              ASAP orders will be delivered as soon as possible
                              based on driver availability
                            </p>
                            <input
                              type="radio"
                              name={seller.name}
                              id={sellerIndex + "Now"}
                              onClick={() =>
                                this.handleTiming(
                                  NOW,
                                  seller.fullFillMentCenterId,
                                  seller.name,
                                  seller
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
                    )}

                    {(deliveryType == Later_txt ||
                      deliveryType == Both_txt) && (
                      <div className="row pt-3">
                        <div className="col-8">
                          <label className="container">
                            <div className="p-0 col-12">
                              <div className="row align-items-center">
                                <div className="col-auto">
                                  <p className="addressTitle">
                                    Schedule Delivery
                                  </p>
                                </div>
                              </div>
                            </div>
                            <p className="userAddress mt-2 mb-1">
                              Select a delivery slot on your preferred day
                            </p>
                            <input
                              type="radio"
                              name={seller.name}
                              id={sellerIndex + "Schdule"}
                              onClick={() =>
                                this.handleTiming(
                                  SCHEDULE,
                                  seller.fullFillMentCenterId,
                                  seller.name,
                                  seller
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
                    )}
                  </div>
                )}
              </div>
            ))
          : ""}

        {/* Slot Module */}
        {this.state.ShowSchudleDelivery ? (
          <div className="row">
            <div className="col-12">
              <CustomSlotsTab tabsData={finalTabData} />
            </div>
          </div>
        ) : (
          ""
        )}

        {/* Button Module */}

        <div className="row pt-3">
          <div className="col-6">
            <button
              disabled={this.state.disabled}
              className="nextLogin_checkout next"
              onClick={this.saveDeliverySlot}
            >
              {locale.countinue}
            </button>
          </div>
        </div>

        {/* Store Timing Model */}
        <Model open={this.state.showTiming} onClose={this.handleStoreTiming}>
          <div className="timing_container">
            {/* Header Module */}
            <div className="col-12 border-bottom p-0 store_header">
              <div className="row pb-3">
                <div className="col-6 text-left">
                  <p className="m-0">Store Timing</p>
                </div>
                <div className="col-6 text-right">
                  <img
                    src={CROSS_ICON}
                    width="15px"
                    onClick={this.handleStoreTiming}
                    alt=""
                  />
                </div>
              </div>
            </div>

            {/* Table Module */}
            <table className="timing_table w-100 my-3">
              {storeData &&
              storeData.data &&
              storeData.data.timing &&
              storeData.data.timing.length > 0 ? (
                storeData.data.timing.map((time) => (
                  <tr>
                    <th>{time.day}</th>
                    <td>:</td>
                    <td>{time.time}</td>
                  </tr>
                ))
              ) : (
                <div
                  style={{ minHeight: "450px" }}
                  className="w-100 row flex-column justify-content-center align-items-center"
                >
                  <p
                    className="mt-2"
                    style={{ color: "gray", fontSize: "1.2rem" }}
                  >
                    No Data Found
                  </p>
                </div>
              )}
            </table>
          </div>
        </Model>

        <style jsx>
          {`
            .timing_table th {
              color: #5e6696;
              padding-bottom: 10px;
              // font-weight: 500;
              font-size: 13px;
            }

            .timing_table td {
              color: #242a4b;
              // font-weight: 500;
              padding-bottom: 10px;
              font-size: 13px;
              padding-left: 20px;
            }

            .next {
              width: 150px !important;
              font-size: 14px !important;
            }

            :global(.slot_timing) {
              height: 300px;
              overflow-y: scroll;
              overflow-x: hidden;
            }

            .timing_container {
              width: 550px;
              height: 300px;
              padding: 15px;
            }

            .store_header p {
              font-size: 16px;
            }

            .store_header img {
              cursor: pointer;
            }

            :global(.MuiBox-root) {
              padding-bottom: 0 !important;
            }

            .store_timing {
              color: ${THEME_COLOR} !important;
              font-size: 12px;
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
          `}
        </style>
      </Wrapper>
    );
  }
}

export default ScheduleDelivery;
