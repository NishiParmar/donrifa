// Main react components
import React, { Component } from "react";

// Wrapper components
import Wrapper from "../../../hoc/wrapper";

// Redux Components
import { connect } from "react-redux";

import dynamic from "next/dynamic";
import { GiveDayfromTime, GiveHourfromTime, GiveMinutesfromTime, GiveSecondfromTime } from "../../../lib/date-operation/date-operation";
import { BLACK_COLOR, BebasNeue_REGULAR, Dummy_user_img, FONT_FAMILY, FONT_FAMILY2, FONT_FAMILY3_BOLD, FONT_FAMILY3_REGULAR, FONT_FAMILY_IM, FONT_FAMILY_LIGHT, FONT_FAMILY_NEWS, PAYCARD, PAYONLINE, RIGHTARROW, THEME_COLOR, TICEKT, WHITE_COLOR } from "../../../lib/config";
import moment from "moment/moment";
import { convertToFloat } from "../../../lib/math/convertToFloat";

const StaticMobileHeader = dynamic(() => import("../../header/static-mobile-header"));
const NewStepperDon = dynamic(() => import("../../../components/DonRifa-stepper/NewStepper"));
const StepperMobile = dynamic(() => import("../../../components/DonRifa-stepper/stepper-mobile"),{ ssr: false });

class MyEntriesDetails extends Component {
  state = {
    timerrun: 0,
  };

  componentDidMount() {
    setInterval(() => {
      let Time = parseInt(Date.now() / 1000);
      this.setState({
        timerrun: Time,
      });
    }, 1000);
  }

  CountDown = (endTimeStamp) => {
    let runningtime = endTimeStamp - this.state.timerrun;
    const { locale } = this.props;

    return (
      <Wrapper>
        {/* Timer */}
        <div className="w-100 px-1 d-flex timer ml-auto">
          <div className="coundDown">
            <div className="day back">
              <div className="under_time px-2 py-0">{GiveDayfromTime(runningtime)}</div>
              <div className="common text-center py-0">{locale?.days}</div>
            </div>
          </div>
          <div className="coundDown">
            <div className="day back">
              <div className="under_time px-2 py-0">{GiveHourfromTime(runningtime)}</div>
              <div className="common text-center py-0">{locale?.hrs}</div>
            </div>
          </div>
          <div className="coundDown">
            <div className="day back">
              <div className="under_time px-2 py-0">{GiveMinutesfromTime(runningtime)}</div>
              <div className="common text-center py-0">{locale?.mins}</div>
            </div>
          </div>
          <div className="coundDown">
            <div className="day back">
              <div className="under_time px-2 py-0">{GiveSecondfromTime(runningtime)}</div>
              <div className="common text-center py-0">{locale?.sec}</div>
            </div>
          </div>
        </div>

        <style jsx>
          {`
            .coundDown {
              padding: 2px;
              width: 25%;
            }
            .back {
              background: #f6cb02;
            }
            .timer {
              align-items: end;
            }
            .under_time {
              display: flex;
              align-items: center;
              justify-content: center;
              font-family: ${FONT_FAMILY2};
              font-size: 23px;
            }
            .common {
              font-family: ${FONT_FAMILY2};
              font-size: 16px;
              text-transform: uppercase;
            }
          `}
        </style>
      </Wrapper>
    );
  };

  changeSqeuance = (myArray) => {
    let getKeys = ["startDateTimeStemp", "firstEndDateTimeStemp", "secondParticipationDateTimeStemp", "thirdParticipationDateTimeStemp", "drawDateTimeStemp"];
    if (myArray?.length > 0) {
      getKeys.reverse().forEach((mainSeq) => {
        const indexToMove = myArray?.findIndex(({ key }) => key === mainSeq);
        const elementToMove = myArray?.splice(indexToMove, 1)[0];
        myArray.splice(0, 0, elementToMove);
      });
      return myArray;
    }
  };

  getStepperData = () => {
    const { Details } = this.props;
    let entries = Object?.entries(Details);
    let getKeys = ["startDateTimeStemp", "firstEndDateTimeStemp", "secondParticipationDateTimeStemp", "thirdParticipationDateTimeStemp", "drawDateTimeStemp"];
    let data = entries
      .map(([key, val] = entry) => {
        let isActive = true;
        if (key === "firstEndDateTimeStemp") {
          isActive = true;
        } else if (key === "secondParticipationDateTimeStemp") {
          isActive = Details.isSecondParticipation;
        } else if (key === "thirdParticipationDateTimeStemp") {
          isActive = Details.isThirdParticipation;
        }

        return getKeys.includes(key) ? { key, date: val, isActive } : undefined;
      })
      .filter((item) => item);

    return this.changeSqeuance(data);
  };

  stapperUI = (data) => {
    const { isMobile } = this.props;
    return (
      <Wrapper>
        <Wrapper>{isMobile ? <StepperMobile stapperData={data} /> : <NewStepperDon stapperData={data} />}</Wrapper>
      </Wrapper>
    );
  };

  // Convert timestamp into date Forrmat
  newDateFormat = (timestamp) => {
    let newDat = moment.unix(timestamp);
    return newDat.format("DD MMM yyyy");
  };

  render() {
    const { handleEntriesDetailsClose, Details, userProfileData, locale, isMobile, onClose } = this.props;
    let Product = Details?.product;
    let Accounting = Details?.product?.accounting;
    let Currency = Details?.product?.accounting?.currencySymbol || "$";
    const { billingAddress } = Details || {};
    return (
      <Wrapper>
        {isMobile ? (
          // Mobile view
          <Wrapper>
            <div className="Mbl_details">
              <div className="row m-0">
                <div className="col-12 p-0">
                  <StaticMobileHeader HeaderName={""} img={RIGHTARROW} onClose={onClose} color={true} />
                </div>

                <div className="entries_detail_section">
                  <div className="col-12 pt-0 d-flex justify-content-center ">
                    <img src={Product?.images?.medium} alt={Product?.images?.altText} className="Mbl_Image" />
                  </div>

                  <div className="col-12 px-4">
                    <p className="pt-2 pb-0 m-0 mbl_product_name">{Product?.name}</p>
                    <span className="mbl_priceid">{locale.PriceId}</span>{"  "}{" "}
                      <span className="mbl_priceid">
                        {"#"} {Details?._id}
                      </span>{" "}
                    <br />
                    <span className="mbl_pricevalue py-2">{locale.PrizeValue}: </span>{"  "}{" "}
                      <span className="mbl_pricevalue py-2">
                        {Currency} {Details?.goalValue}
                      </span>
                  </div>

                  {/* Stepper section Mobile */}
                  <div className="col-12 Mbl_stepper py-2">
                    <div className="w-100 d-flex justify-content-center">{this.stapperUI(this.getStepperData())}</div>
                  </div>

                  {/* Count Down section mobile */}
                  {Details?.raffleStatus == 1 && (
                    <Wrapper>
                      <div className="Mbl_countDown">
                        <h5 className="pt-1">{locale.DRAWIN}</h5>
                        <div className="p-2">{this.CountDown(Details?.drawDateTimeStemp)}</div>
                      </div>
                    </Wrapper>
                  )}
                </div>

                {/*  3 BOX Count Mobile */} 
                <div className="winner_mobile_bottom_section py-2 col-12">
                  <div className="mobile_box mt-2 d-flex justify-content-between align-items-center">
                    <div className="Mbl_box">
                      <h6>{Details?.totalParticipant}</h6>
                      <p className="w-25">{locale.TotalParticipants}</p>
                    </div>
                    <div className="Mbl_box">
                      <h6>{Details?.freeParticipant}</h6>
                      <p className="w-25">{locale.FreeParticipants}</p>
                    </div>
                    <div className="Mbl_box">
                      <h6>{Details?.paidParticipant}</h6>
                      <p className="w-25">{locale.PaidParticipants}</p>
                    </div>
                  </div>
            </div>

                {/* Ticekt section mobile */}
                <div className="col-12 py-1">
                  <div className="ticketSection py-2 position-relative">
                    <img src={TICEKT} className="ticket-img-entris" alt=""/>
                    <div className="Mbl_numberOfTicket">
                      <div className="Mbl_ticket">{Product?.ticketDetails?.numberOfTicket}</div>
                      <div className="Mbl_ticket">{locale.TICKETS}</div>
                    </div>
                    <div className="drawDate_mbl">
                      {locale.DrawOn} {this.newDateFormat(Details?.drawDateTimeStemp)}
                    </div>
                  </div>
                </div>
                {/* Border Line */}

                <div className="col-12 border-line"></div>

                {/* Winner section mobile */}
                {Details?.raffleStatus == 3 && (
                  <Wrapper>
                    <div className="col-12 pt-5">
                      <div className="mbl_boxSHadow pb-3">
                        <div className="text-center">
                          <span className="Mbl_youWOn">{locale?.YOUWONFIRST}</span>
                        </div>
                        <div className="Mbl_userImg text-center pt-5">
                          <img src={userProfileData?.profilePic || Dummy_user_img} className="MbluserSub_img" alt=""/>
                        </div>

                        <div className="mbl_username text-center">
                          <span>{userProfileData?.name || "Username not Found"}</span>
                          <p>{userProfileData?.city || "City not Found"}</p>
                        </div>

                        <div className="Mbl_win_productname text-center">
                          <span className="Mbl_win_product">
                            {locale.Won} {Product?.name}
                          </span>
                        </div>
                      </div>
                    </div>
                  </Wrapper>
                )}

                {/* Billing address section mobile */}
                {billingAddress && (
                  <div className="col-12 border-line">
                    <div className="address_content py-2">
                      <h6>{locale.BillingAddress}</h6>
                      <p className="mb-0">
                        {billingAddress?.name ? (
                          billingAddress?.name
                        ) : (
                          <>
                            {billingAddress?.firstName} {billingAddress?.lastName}
                          </>
                        )}{" "}
                        <span>{locale?.home}</span>
                      </p>
                      <p className="mb-0 miniadd">
                        {billingAddress?.flatNumber} <br />
                        {billingAddress?.addLine1} <br />
                        {billingAddress?.addLine2 && billingAddress?.addLine2.length > 0 ? billingAddress?.addLine2 + "" : ""}
                        {billingAddress?.locality}, {billingAddress?.city}, <br />
                        {billingAddress?.state}, {billingAddress?.pincode}, {billingAddress?.country}.
                      </p>
                      {billingAddress?.landmark && billingAddress?.landmark.length > 0 ? (
                        <p className="m-0 mobile_address text-truncate">
                          {locale.Landmark} : {billingAddress?.landmark}
                        </p>
                      ) : (
                        ""
                      )}
                      <p>
                        {" "}
                        {locale.Phone}: {billingAddress?.mobileNumberCode} {billingAddress?.mobileNumber}
                      </p>
                    </div>
                  </div>
                )}

                {/* Payment section Mobile */}
                <div className="Mbl_paymentsection col-12 mb-5 py-2">
                  <h6>{locale.PAYMENTINFORMATION}</h6>
                  <div className="">
                    <div className="col-12 cart_box px-0">
                      <div className="pt-3">
                        <div className="row cart_pricing">
                          <div className="col-6 text-left subpricemobile">
                            <p className="m-0">{locale.Sub_Total}</p>
                          </div>
                          <div className="col-6 text-right subpricemobile">
                            <p className="m-0">
                              {Currency} {convertToFloat(Accounting && Accounting?.finalUnitPrice, 2)}
                            </p>
                          </div>
                        </div>
                      </div>

                      {Accounting && Accounting?.tax.length > 0
                        ? Accounting?.tax.map((producttax) => (
                            <Wrapper>
                              <div className="row cart_pricing">
                                <div className="col-6 text-left subpricemobile">
                                  <p className="m-0">{producttax && producttax.taxName}</p>
                                </div>
                                <div className="col-6 text-right subpricemobile">
                                  <p className="m-0">
                                    {Currency} {convertToFloat(producttax && producttax.totalValue, 2)}
                                  </p>
                                </div>
                              </div>
                            </Wrapper>
                          ))
                        : ""}

                      <div className="p-0 mb-2 col-12 cart_Total">
                        <div className="py-2 row">
                          <div className="col-6 text-left subpricemobile">
                            <p className="m-0">{locale.orderTotal}</p>
                          </div>
                          <div className="col-6 text-right subpricemobile">
                            <p className="m-0">
                              {Currency} {convertToFloat(Accounting && Accounting?.finalTotal, 2)}
                            </p>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="p-0 mb-2 col-12 grand_total">
                      <div className="py-2 row">
                        <div className="col-6 text-left subpricemobile">
                          <p className="m-0">{locale.GRANDTOTAL}</p>
                        </div>
                        <div className="col-6 text-right subpricemobile">
                          <p className="m-0">
                            {Currency} {convertToFloat(Accounting && Accounting?.finalTotal, 2)}
                          </p>
                        </div>
                      </div>
                    </div>
                    <div className="py-3 d-flex justify-content-between">
                      <Wrapper>
                        {Accounting && Accounting?.payBy && Accounting?.payBy?.card && Accounting?.payBy?.card > 0 ? (
                          <div className="row m-0 w-100 cart_pricing">
                            <div className="col-6 text-left pl-0 d-felx aligne-items-center">
                              <span>
                                <img src={PAYONLINE} className="pr-2" alt=""/>
                              </span>
                              <span className="m-0 Mbl_payment_breakdown">
                                {" "}
                                {locale.onlineCard}
                              </span>
                            </div>
                            <div className="col-6 text-right pr-0">
                              <p className="m-0 Mbl_payment_breakdown">
                                {Currency} {convertToFloat(Accounting?.payBy?.card, 2)}
                              </p>
                            </div>
                          </div>
                        ) : (
                          ""
                        )}

                        {Accounting && Accounting?.payBy && Accounting?.payBy?.cash && Accounting?.payBy?.cash > 0 ? (
                          <div className="row m-0 w-100 cart_pricing">
                            <div className="col-6 text-left pl-0">
                              <p className="m-0 Mbl_payment_breakdown">
                                {" "}
                                {locale.PayCash}
                              </p>
                            </div>
                            <div className="col-6 text-right pr-0 Mbl_payment_breakdown">
                              <p className="m-0">
                                {Currency} {convertToFloat(Accounting?.payBy?.cash, 2)}
                              </p>
                            </div>
                          </div>
                        ) : (
                          ""
                        )}

                        {Accounting && Accounting?.payBy && Accounting?.payBy?.rewardWallet > 0 ? (
                          <div className="row cart_pricing">
                            <div className="col-6 text-left Mbl_payment_breakdown">
                              <p className="m-0">{locale.PaidByRewardPoint}</p>
                            </div>
                            <div className="col-6 text-right">
                              <p className="m-0 Mbl_payment_breakdown">
                                {Currency} {Accounting?.payBy?.rewardWallet ? convertToFloat(Accounting?.payBy?.rewardWallet, 2) : 0.0}
                              </p>
                            </div>
                          </div>
                        ) : (
                          ""
                        )}

                        {Accounting && Accounting?.payBy && Accounting?.payBy?.wallet > 0 ? (
                          <div className="row cart_pricing">
                            <div className="col-6 text-left d-flex aligne-items-center">
                              <span>
                                <img src={PAYCARD} className="pr-2" alt=""/>
                              </span>
                              <sapn className="m-0 Mbl_payment_breakdown">{locale.PaidByWallet}</sapn>
                            </div>
                            <div className="col-6 text-right">
                              <p className="m-0 Mbl_payment_breakdown">
                                {Currency} {Accounting?.payBy?.wallet ? convertToFloat(Accounting?.payBy?.wallet, 2) : 0.0}
                              </p>
                            </div>
                          </div>
                        ) : (
                          ""
                        )}
                      </Wrapper>
                    </div>
                  </div>
                </div>

                {/* Winner and Looser Msg */}
                {Details?.raffleStatus == 3 || Details?.raffleStatus == 2 && (
                    <Wrapper>
                      <div className="col-12 Mbl_Msg p-0">
                        {Details?.raffleStatus == 3 && (
                          <Wrapper>
                            <div className="wiinnerheader">
                              <span>{locale.MainWinner}</span>
                            </div>
                          </Wrapper>
                        )}
                        {Details?.raffleStatus == 2 && (
                          <Wrapper>
                            <div className="looseheader_Mbl text-center">
                              <span>{locale.MainLooser}</span>
                            </div>
                          </Wrapper>
                        )}
                      </div>
                    </Wrapper>
                )}
              </div>
            </div>
          </Wrapper>
        ) : (
          // Web View
          <div className="row m-0">
            <div className="col-12 pt-4 px-4 d-flex mainheader">
              <div className="col-6">
                <h6 className="web_ID m-0">
                  {"#"}
                  {Details?._id}
                </h6>
                <p className="WEB_Price">
                  {/* {locale.PriceId} */}
                  </p>
              </div>
              <div className="col-6 close_btn px-0" onClick={handleEntriesDetailsClose}>
                <button className="colse px-3 py-1">{locale.close}</button>
              </div>
            </div>

            <div className="col-12 pt-3 d-flex px-4 d-flex">
              <div className="col-8 d-flex">
                {/* Image Section */}
                <div className="col-6 border_right">
                  <div className="w-100 d-flex justify-content-center">
                    <div className="img_section">
                      <img src={Product?.images?.medium} alt={Product?.images?.altText} className="img-sec" />
                    </div>
                  </div>
                  <div className="priceandall pl-4">
                    <p className="product_name w-100">{Product?.name}</p>
                    <span className="price_value">{locale.PrizeValue}: </span>
                    <span className="priceno">
                      {Currency} {Details?.goalValue}
                    </span>
                  </div>
                  <div className="w-100 d-flex justify-content-center">{this.stapperUI(this.getStepperData())}</div>
                </div>
                <div className="col-6 border_right">
                  <div className="col-12">
                    <div className="winner">
                      {Details?.raffleStatus == 3 && (
                        <Wrapper>
                          <div className="wiinnerheader">
                            <span>{locale.MainWinner}</span>
                          </div>
                        </Wrapper>
                      )}
                      {Details?.raffleStatus == 2 && (
                        <Wrapper>
                          <div className="looseheader">
                            <span>{locale.MainLooser}</span>
                          </div>
                        </Wrapper>
                      )}
                      {Details?.raffleStatus == 3 && (
                        <Wrapper>
                          <div className="winner-details pt-2 pb-3">
                            <div className="winnerimg col-3">
                              <img src={userProfileData?.profilePic || Dummy_user_img} className="h-100 userPro" alt=""/>
                            </div>
                            <div className="winnername col-6 pl-0">
                              <p className="p-0 m-0 username">{userProfileData?.name || "Username not Found"}</p>
                              <p className="p-0 m-0">{userProfileData?.city}</p>
                            </div>
                            <div className="col-3"></div>
                          </div>
                          <div className="winnerStatus pb-3 px-3">
                            <span>
                              {locale.Won} {Product?.name}
                            </span>
                          </div>
                        </Wrapper>
                      )}
                      {Details?.raffleStatus == 1 && (
                        <Wrapper>
                          <div className="countDown">
                            <h5 className="pt-1">{locale.DRAWIN}</h5>
                            <div className="entri-count p-2">{this.CountDown(Details?.drawDateTimeStemp)}</div>
                          </div>
                        </Wrapper>
                      )}
                    </div>
                  </div>

                  {/* 3BOX */}
                  <div className="col-12">
                    <div className="d-flex mt-2">
                        <div className="Box_WEB h-100 col-4">
                          <div className="pl-0 pt-2">
                              <h6>{Details?.totalParticipant}</h6>
                              <p className="w-25">{locale.TotalParticipants}</p>
                          </div>
                        </div>
                        <div className="Box_WEB h-100 col-4">
                        <div className="px-2  pt-2">
                            <h6>{Details?.freeParticipant}</h6>
                            <p className="w-25">{locale.FreeParticipants}</p>
                        </div>
                        </div>
                        <div className="Box_WEB h-100 col-4">
                      <div className="pr-0  pt-2">
                          <h6>{Details?.paidParticipant}</h6>
                          <p className="w-25">{locale.PaidParticipants}</p>
                      </div>
                        </div>
                    </div>
                  </div>

                  {/* Ticket Web */}
                  <div className="col-12">
                    <div className="ticketSection py-2 position-relative">
                      <img src={TICEKT} className="ticket-img-entris" alt=""/>
                      <div className="numberOfTicket">
                        <div className="">{Product?.ticketDetails?.numberOfTicket}</div>
                        <div className="">{locale.TICKETS}</div>
                      </div>
                      <div className="drawDate">
                        {locale.DrawOn} {this.newDateFormat(Details?.drawDateTimeStemp)}
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="col-4 billing-address pl-0 pr-2 border_right">
                {billingAddress && (
                  <div className="col-12 Billing_address pl-0 pb-2">
                    <h5>{locale.BillingAddress}</h5>
                    <span className="pr-1">
                      {billingAddress?.name ? (
                        billingAddress?.name
                      ) : (
                        <>
                          {billingAddress?.firstName} {billingAddress?.lastName}
                        </>
                      )}
                    </span>
                    {","}
                    <span className="pl-1">
                      {locale.Phone}: {billingAddress?.mobileNumberCode} {billingAddress?.mobileNumber}
                    </span>
                    <p className="address-data m-0">
                      {billingAddress?.flatNumber} {billingAddress?.addLine1} {billingAddress?.addLine2 && billingAddress?.addLine2.length > 0 ? billingAddress?.addLine2 + "" : ""} {billingAddress?.locality}, {billingAddress?.city},{" "}
                      {billingAddress?.state}, {billingAddress?.pincode}, {billingAddress?.country}.
                    </p>
                    {billingAddress?.landmark && billingAddress?.landmark.length > 0 ? (
                      <p className="m-0 mobile_address pb-2 text-truncate">
                        {locale.Landmark} : {billingAddress?.landmark}
                      </p>
                    ) : (
                      ""
                    )}
                  </div>
                )}
                <div className="paymentsection col-12 mb-5 px-0 pt-2">
                  <h5 className="m-0">{locale.PAYMENTINFORMATION}</h5>
                  <div className="">
                    <div className="col-12 cart_box px-0">
                      <div className="pt-2">
                        <div className="row cart_pricing">
                          <div className="col-6 text-left">
                            <p className="m-0 web_sub_total">{locale.Sub_Total}</p>
                          </div>
                          <div className="col-6 text-right">
                            <p className="m-0 web_sub_total_price">
                              {Currency} {convertToFloat(Accounting && Accounting?.finalUnitPrice, 2)}
                            </p>
                          </div>
                        </div>
                      </div>

                      {Accounting && Accounting?.tax.length > 0
                        ? Accounting?.tax.map((producttax) => (
                            <Wrapper>
                              <div className="row cart_pricing">
                                <div className="col-6 text-left">
                                  <p className="m-0">{producttax && producttax.taxName}</p>
                                </div>
                                <div className="col-6 text-right">
                                  <p className="m-0">
                                    {Currency} {convertToFloat(producttax && producttax.totalValue, 2)}
                                  </p>
                                </div>
                              </div>
                            </Wrapper>
                          ))
                        : ""}

                      <div className="p-0 mb-2 col-12 cart_Total">
                        <div className="py-2 row">
                          <div className="col-6 text-left">
                            <p className="m-0">{locale.orderTotal}</p>
                          </div>
                          <div className="col-6 text-right">
                            <p className="m-0">
                              {Currency} {convertToFloat(Accounting && Accounting?.finalTotal, 2)}
                            </p>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="p-0 mb-2 col-12 grand_total">
                      <div className="py-2 row">
                        <div className="col-6 text-left">
                          <p className="m-0 web_grandtotal">{locale.GRANDTOTAL}</p>
                        </div>
                        <div className="col-6 text-right">
                          <p className="m-0 web_grandtotal">
                            {Currency} {convertToFloat(Accounting && Accounting?.finalTotal, 2)}
                          </p>
                        </div>
                      </div>
                    </div>
                    <h6 className="payment_details">{locale.PAYMENTDETAILS}</h6>
                    <div className="py-3 d-flex justify-content-between">
                      <Wrapper>
                        {Accounting && Accounting?.payBy && Accounting?.payBy?.card && Accounting?.payBy?.card > 0 ? (
                          <div className="row m-0 w-100 cart_pricing">
                            <div className="col-6 text-left pl-0">
                              <p className="m-0 payByCard" >
                                {" "}
                                {locale.onlineCard}
                              </p>
                            </div>
                            <div className="col-6 text-right pr-0">
                              <p className="m-0">
                                {Currency} {convertToFloat(Accounting?.payBy?.card, 2)}
                              </p>
                            </div>
                          </div>
                        ) : (
                          ""
                        )}

                        {Accounting && Accounting?.payBy && Accounting?.payBy?.cash && Accounting?.payBy?.cash > 0 ? (
                          <div className="row m-0 w-100 cart_pricing">
                            <div className="col-6 text-left pl-0">
                              <p className="m-0 payByCard">
                                {" "}
                                {locale.PayCash}
                              </p>
                            </div>
                            <div className="col-6 text-right pr-0">
                              <p className="m-0">
                                {Currency} {convertToFloat(Accounting?.payBy?.cash, 2)}
                              </p>
                            </div>
                          </div>
                        ) : (
                          ""
                        )}

                        {Accounting && Accounting?.payBy && Accounting?.payBy?.rewardWallet > 0 ? (
                          <div className="row cart_pricing">
                            <div className="col-6 text-left">
                              <p className="m-0">{locale.PaidByRewardPoint}</p>
                            </div>
                            <div className="col-6 text-right">
                              <p className="m-0">
                                {Currency} {Accounting?.payBy?.rewardWallet ? convertToFloat(Accounting?.payBy?.rewardWallet, 2) : 0.0}
                              </p>
                            </div>
                          </div>
                        ) : (
                          ""
                        )}

                        {Accounting && Accounting?.payBy && Accounting?.payBy?.wallet > 0 ? (
                          <div className="row cart_pricing">
                            <div className="col-6 text-left">
                              <p className="m-0">{locale.PaidByWallet}</p>
                            </div>
                            <div className="col-6 text-right">
                              <p className="m-0">
                                {Currency} {Accounting?.payBy?.wallet ? convertToFloat(Accounting?.payBy?.wallet, 2) : 0.0}
                              </p>
                            </div>
                          </div>
                        ) : (
                          ""
                        )}
                      </Wrapper>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        <style jsx>
          {`
          .drawDate_mbl {
            position: absolute;
            bottom: 29px;
            width: 100%;
            text-align: center;
            color: #ffffff;
            font-size: 18px;
            text-transform: uppercase;
          }
            .Mbl_paymentsection h6 {
              font-family: ${FONT_FAMILY2};
            }
            .Mbl_payment_breakdown {
              font-size:14px;
              font-family:${FONT_FAMILY_IM};
            }
            .subpricemobile {
              font-family:${FONT_FAMILY_LIGHT};
            }
            .winner_mobile_bottom_section{
              background:var(--border-light);
            }
            .border-line {
              border-bottom:10px solid #F7F8FF;
            }
            .mobile_box{
              padding:0 5px;
            }.Mbl_box {
              box-shadow: 0px 3px 6px #717ba529;
              background:${WHITE_COLOR};
              border-radius:8px;
              padding:15px 0 0 10px;
            }
            .Mbl_box h6 {
              font-family: ${FONT_FAMILY2};
            }
            
            .Mbl_box p {
              font-family: ${FONT_FAMILY_LIGHT};
              color:#9599B9;
            }
            .address_content {
              color: #2f2f2f;
            }
            .border_right {
              border-right:0.5px solid #eceefb;
            }
            .address_content h6 {
              font-family: ${FONT_FAMILY2};
            }
            .address_content p:nth-child(2) {
              font-family: ${FONT_FAMILY};
            }
            .address_content p > span {
              background: #2f2f2f;
              color: ${WHITE_COLOR};
              border-radius: 4px;
              font-size: 10px;
              padding: 5px;
              border: none;
              margin-left: 5px;
            }
            .miniadd {
              font-family:${FONT_FAMILY_LIGHT};
              color: #2F2F2F;
            }
            .mobile_address  {
              font-family:${FONT_FAMILY_LIGHT};
              color:#333333;
            }
            .Mbl_Msg {
              position: fixed;
              bottom: 0px;
              right: 0;
              left: 0;
              width: 100%;
              z-index: 9999;
            }
            .Mbl_youWOn {
              background: #c00ad8;
              padding: 10px;
              border-radius: 33px;
              font-size: 16px;
              font-family: ${FONT_FAMILY};
              color: ${WHITE_COLOR};
            }
            .Mbl_win_product {
              font-size: 15px;
              color: ${BLACK_COLOR};
              background: #717ba529;
              padding: 5px;
              border-radius: 4px;
            }
            .mbl_username span {
              font-family: ${FONT_FAMILY};
              font-size: 16px;
              padding-top: 5px;
            }
            .mbl_username span {
              font-size: 14px;
              font-family: ${FONT_FAMILY};
            }
            .MbluserSub_img {
              width: 100px;
              border-radius: 50px;
            }
            .Mbl_numberOfTicket {
              position: absolute;
              top: 43px;
              left: 22px;
              padding: 5px 29px;
              font-weight: bolder;
              overflow: hidden;
            }
            .Mbl_ticket {
              font-size: 30px;
            }
            .Mbl_box {
              box-shadow: 0.5px 2px #717ba529;
            }
            .Mbl_box p {
              font-family: ${FONT_FAMILY_LIGHT};
              color: #9599b9;
            }
            .mbl_boxSHadow {
              box-shadow: 0 0 5px 5px #717ba529;
              border-radius: 5px;
            }
           
            .Mbl_countDown {
              background: #2f2f2f;
            }

            .Mbl_countDown h5 {
              color: #f6cb02;
              font-family: ${FONT_FAMILY};
              font-size: 20px;
              text-align: center;
            }
            .mbl_priceid {
              font-family: ${FONT_FAMILY_LIGHT};
              color: #6a6c7b;
              font-size: 13px;
            }
            .mbl_pricevalue {
              font-family: ${FONT_FAMILY_LIGHT};
              color: #2F2F2F;
              font-size: 13px;
            }
            .mbl_product_name {
              font-family: ${FONT_FAMILY_LIGHT};
              font-size: 16px;
              color: #2f2f2f;
            }
            .Mbl_Image {
              height: 100%;
              width: 97%;
              border: 1px solid;
              border-radius: 6px;
              aspect-ratio: 3/2;
            }
            .entries_detail_section {
              padding-top: 60px;
              background: ${THEME_COLOR};
            }
            .Mbl_details {
              width: 100vw;
            }
            .common h6 {
              font-family: ${FONT_FAMILY};
              font-size: 19px;
            }
            .countDown {
              background: #2f2f2f;
              border-radius: 5px;
            }
            .countDown h5 {
              color: #f6cb02;
              font-family: ${FONT_FAMILY};
              font-size: 20px;
              text-align: center;
            }
            .username {
              font-family: ${FONT_FAMILY};
              font-size: 13px;
              text-transform: capitalize;
            }
            .grand_total {
              border-top: 1px solid #c9cbdd;
            }
            .billing-address {
              // box-shadow: 0px 0px 10px #717ba529;
            }
            .grand_total p {
              font-size: 16px;
              font-family: ${FONT_FAMILY2};
            }
            .Billing_address span {
              font-size: 17px;
              font-family: ${FONT_FAMILY2};
            }
            .Billing_address h5 {
              font-family: ${FONT_FAMILY2};
              text-transform: uppercase;
              font-size:25px;
            }
            .address-data {
              color:#333333;
              font-family:${FONT_FAMILY_LIGHT};
            }
            .ticketSection {
            }
            .ticket-img-entris {
              width: 100%;
            }
            .ticket_img {
              width: 100%;
            }
            .numberOfTicket {
              position: absolute;
              font-family:${FONT_FAMILY3_BOLD};
              top: 28px;
              font-size: 2.9vw;
              left: 10px;
              padding: 5px 29px;
              font-weight: bolder;
              overflow: hidden;
            }
           
            .drawDate {
              position: absolute;
              bottom: 33px;
              width: 100%;
              text-align: center;
              color: ${WHITE_COLOR};
              font-size: 18px;
              text-transform: uppercase;
            }
          @media only screen and (min-width: 700px) and (max-width: 1300px) {
            .drawDate {
              bottom: 25px;
              font-size: 15px; 
              text-align: center;
              text-transform: uppercase;
            }
          }
          
            .Box_WEB p {
              font-family: ${FONT_FAMILY_LIGHT};
              color: #9599b9;
            }
            .paymentsection  h5{
                font-family:${FONT_FAMILY2};
                font-size:25px;
            }
            .web_sub_total {
              color:${BLACK_COLOR};
              font-family:${FONT_FAMILY_NEWS};
            }
            .web_sub_total_price {
              color:${BLACK_COLOR};
              font-family:${FONT_FAMILY_NEWS};
            }
            .web_grandtotal {
              color:${BLACK_COLOR};
              fomnt-family:${FONT_FAMILY};
            }
            .Box_WEB h6 {
              font-size:16px;
              font-family: ${FONT_FAMILY2};
              color: ${BLACK_COLOR};
            }
            .Box_WEB {
              -webkit-box-shadow: .5px 2px#717ba529;
              -moz-box-shadow: .5px 2px#717ba529;
              box-shadow: 1.5px 1px 1px 1px #717ba529;
              border-radius: 4px;
            }
            .winner {
              box-shadow: 0px 2px #717ba529;
            }
            .winnerStatus span {
              font-size: 10px;
              color: #2f2f2f;
            }
            .winnerimg {
              width: 50px;
              height: 65px;
            }

            .userPro {
              border-radius: 33px;
            }
            .wiinnerheader {
              padding: 10px;
              background: #2fa82d;
              border-top-right-radius: 7px;
              border-top-left-radius: 7px;
              color: #fff;
              font-family: ${FONT_FAMILY};
              font-size: 13px;
            }
            .looseheader {
              padding: 10px;
              background: #0580fc;
              color: #fff;
              font-family: ${FONT_FAMILY};
              font-size: 13px;
            }
            .looseheader_Mbl {
              padding: 10px;
              background: #0580fc;
              color: #fff;
              font-family:${BebasNeue_REGULAR};
              font-size: 21px;
            }
            .winner-details {
              display: flex;
              justify-content: space-between;
              align-items: center;
            }
            .payment_details {
              color:${BLACK_COLOR};
              font-family:${FONT_FAMILY2};
            }
            .payByCard {
              font-family:${FONT_FAMILY};
              color:#2B2B2B;
            }
            .close_btn {
              text-align: end;
            }
            .mainheader {
              background: #f7f8ff;
            }
            .colse {
              border: 1px solid #c9cbdd;
              background: #fff;
              font-family: ${FONT_FAMILY};
            }
            .WEB_Price {
              color: #9699b6;
              font-family: ${FONT_FAMILY_NEWS};
            }
            .web_ID {
              font-family: ${FONT_FAMILY3_REGULAR};
              font-size: 24px;
            }
            .img_section {
              position: relative;
              width: 100%;
              height: 14.725vw;
            }
            .img-sec {
              height: 100%;
              width: 100%;
              object-fit: contain;
            }
            .product_name {
              font-size: 16px;
              font-family: ${FONT_FAMILY_LIGHT};
            }
            .price_value {
              color: #2f2f2f;
              font-size: 13px;
            }
            .priceno {
              font-family: ${FONT_FAMILY3_REGULAR};
              font-size: 16px;
              color: #2f2f2f;
            }
          `}
        </style>
      </Wrapper>
    );
  }
}
const mapStateToProps = (state) => {
  return {
    locale: state.locale,
    myCart: state.myCart,
    cartProducts: state.cartProducts,
    Details: state.EntriesDetails,
    userProfileData: state.userProfileData,
  };
};

export default connect(mapStateToProps)(MyEntriesDetails);
