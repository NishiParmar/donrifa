import React from "react";
import dynamic from "next/dynamic";
import Wrapper from "../../hoc/wrapper";
import { AllRaffles, StoreRaffles } from "../../services/raffles";
import { useState, useEffect } from "react";
import { CountPercentage } from "../../lib/math/convertToFloat";
import { GiveDayfromTime, GiveHourfromTime, GiveMinutesfromTime, GiveSecondfromTime } from "../../lib/date-operation/date-operation";
import { SCROLL } from "../../listeners/listener";
import { EmptyRaffles, FONT_FAMILY, FONT_FAMILY2, WHITE_COLOR } from "../../lib/config";

const EmptyDonrifa = dynamic(() => import("../empty-screens/empty-donrifa"));

const StoreRafflesGrid = (props) => {
  const { catid, locale, Storeid } = props;
  const [RafflesCat, setRafflesCat] = useState("");
  const [loading, setLoading] = useState(false);
  const [timer, setTimer] = useState("");

  useEffect(() => {
    if (catid) {
      RafflesbyCategory();
      setLoading(true);
    } else {
      setLoading(true);
      getStoreRaffles(Storeid);
      document.addEventListener(SCROLL, trackScrolling);
    }
    setInterval(() => {
      let Time = parseInt(Date.now() / 1000);
      setTimer(Time);
    }, 1000);

    return () => {
      document.removeEventListener(SCROLL, trackScrolling);
    };
  }, []);

  const getStoreRaffles = (storeId) => {
    StoreRaffles(storeId)
      .then((res) => {
        setRafflesCat(res?.data?.data);
        setLoading(false);
      })
      .catch(() => {
        setRafflesCat("");
        setLoading(false);
      });
  };

  const trackScrolling = () => {
    props.trackScrollingforSc();
  };

  const RafflesbyCategory = () => {
    const { catid } = props;
    AllRaffles(catid)
      .then((res) => {
        setRafflesCat(res?.data?.data);
        setLoading(false);
      })
      .catch(() => {
        setRafflesCat("");
        setLoading(false);
      });
  };

  const CountDown = (endTimeStamp) => {
    const { locale } = props;
    let countDown = endTimeStamp - timer;
    return (
      <Wrapper>
        {timer && (
          <Wrapper>
            <div className="w-100 px-1 d-flex timer">
              <div className="coundDown">
                <div className="day back">
                  <div className="under_time px-2 py-0">{GiveDayfromTime(countDown)}</div>
                  <div className="common text-center py-0">{locale?.days}</div>
                </div>
              </div>
              <div className="coundDown">
                <div className="day back">
                  <div className="under_time px-2 py-0">{GiveHourfromTime(countDown)}</div>
                  <div className="common text-center py-0">{locale?.hrs}</div>
                </div>
              </div>
              <div className="coundDown">
                <div className="day back">
                  <div className="under_time px-2 py-0">{GiveMinutesfromTime(countDown)}</div>
                  <div className="common text-center py-0">{locale?.mins}</div>
                </div>
              </div>
              <div className="coundDown">
                <div className="day back">
                  <div className="under_time px-2 py-0">{GiveSecondfromTime(countDown)}</div>
                  <div className="common text-center py-0">{locale?.sec}</div>
                </div>
              </div>
            </div>
          </Wrapper>
        )}

        <style jsx>{`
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
            font-family: ${FONT_FAMILY};
            font-size: 21px;
          }
          .common {
            font-family: ${FONT_FAMILY};
            font-size: 12px;
            text-transform: uppercase;
          }
        `}</style>
      </Wrapper>
    );
  };

  return (
    <Wrapper>
      {loading ? (
        <Wrapper>
          <div className="row">
            {[...Array(4)].map((item, index) => (
              <div className="col-6 col-md-3 px-3 py-2" key={index}>
                <span className="animate mt-2 d-inline-block" style={{ height: 70, width: "100%", borderRadius: 5 }} />
                <div style={{ aspectRatio: "1/1" }} className="w-100 animate" />
                <span className="animate mt-2 d-inline-block" style={{ height: 50, width: "100%", borderRadius: 5 }} />
              </div>
            ))}
          </div>
        </Wrapper>
      ) : (
        <Wrapper>
          {RafflesCat.length > 0 ? (
            <div className="row">
              {RafflesCat.map((data, index) => (
                <div className="col-6 col-md-3 px-3 py-2" key={index}>
                  <a
                    href={`/raffelse-details/${data?.productName?.replace(/\//g, "-").replace("&", "").replace("%", "").replace("0.5%", "").replace(/ /g, "-").replace("10%", "").replace("+", "").replace(/#/g, "%23")}?pid=${data?._id}&cpid=${data?.childProductId}`}
                    as={`/product/${data?.productName?.replace(/\//g, "-").replace("&", "").replace("%", "").replace("10%", "").replace("0.5%", "").replace("+", "").replace(/#/g, "%23")}?pid=${data?._id}`
                      .replace(/%20/g, "-")
                      .replace(/,/g, "")
                      .replace(/ /g, "-") + `&cpid=${data?.childProductId}`}
                    style={{ textDecoration: "none", color: "#000" }}
                  >
                    <div className="">
                      {/* <div className="imgsection">
                        <img src={data?.mobileImage?.[0]?.medium} className="subimg" alt={data?.mobileImage?.[0]?.altText} />
                      </div> */}
                      <div className="product_img">
                        <img src={data?.image?.[0]?.medium} className="prod_img" alt={data?.image?.[0]?.altText} />
                      </div>
                      <div className="pt-1">
                        <div className="product_Det w-100">
                          <label className="m-0 rafflename">{data?.campaignTitle}</label>
                          <p className="m-0">{data?.productName}</p>
                        </div>

                        <div className="d-flex subdiv">
                          <div className="w-50 pl-0 pr-1 timer">
                            {/* Price and Goal in one line */}
                            <div className="PriceGoal">
                              <span className="Price">
                                {data?.currencySymbol} {data?.goalValue}
                              </span>
                              <span className="Goal">GOAL</span>
                            </div>

                            {/* Percentage and Ticket */}
                            <div className="d-flex align-items-end mt-1">
                              <div className="flex-grow-1 ">
                                <div className="w-full h-2 mainprogress relative">
                                  <div
                                    style={{ width: `${CountPercentage(data?.goalValue, data?.ticketGoalAmount)}%` }}
                                    className={`text p-1 h-2 bg-yellow top-0 bottom-0 left-0 subProgress absolute`}
                                  ></div>
                                </div>
                              </div>
                              <div className="pl-1 perce">{CountPercentage(data?.goalValue, data?.ticketGoalAmount)}{"%"}</div>
                            </div>
                          </div>
                          {/* CountDownUI */}
                          {CountDown(data?.drawDateTimeStemp)}
                        </div>
                      </div>
                    </div>
                  </a>
                </div>
              ))}
            </div>
          ) : (
            <Wrapper>
              <div className="col-12 py-5">
                <EmptyDonrifa
                  image={EmptyRaffles}
                  message={"No raffles found yet, please try after some time, and try your luck with us"}
                  MainMsg={"no raffles found!"}
                />
              </div>
            </Wrapper>
          )}
        </Wrapper>
      )}

      <style jsx>{`
              .PriceGoal {
                display: flex;
                justify-content: space-between;
                align-items: center;
                font-family: ${FONT_FAMILY};
              }
              .Price {
                font-size: 12px;
                font-weight: 600;
                color: #000;
              }
              .Goal {
                font-size: 12px;
                font-weight: 600;
                color: #9599b9; /* grey like in screenshot */
                margin-left: 6px;
              }
              .mainprogress {
                background: #e6eaff;
                border-radius: 4px;
              }
              .subProgress {
                background: #f7cf46;
                border: 1px solid #f7cf46;
                border-radius: 4px;
              }
              .perce {
                font-size: 13px;
                font-weight: 500;
              }
              .product_img {
                  position: relative;
                  width: 100%;
                  height: 14.725vw;
                  background:${WHITE_COLOR};
              
              }
              .rafflename {
                  color: #F6CB02;
                  font-family: ${FONT_FAMILY};
                  font-size: 15px;
              }
              .perce {
                  font-family: ${FONT_FAMILY2};
                  font-size: 13px;
              }
              .Raffels_plp {
                  padding:10px 10px;
              }
              .coundDown{
                  padding: 2px;
                  width: 25%;
              }
              .prod_img {
                  height: 100%;
                  width: 100%;
                  object-fit: contain;
              }
              .Linktag {
                  cursor:pointer;
              }
              .subdiv {
                  align-items: end;
              }
              .back {
                  background: #F6CB02;
              }
              .product_details {
                  display:flex;
              }
              .product_Det p {
                  font-size:16px;
                  height: 48px;
                  font-family: ${FONT_FAMILY2};
              }
              .product_Det label {
                  font-size:16px;
                  font-family: ${FONT_FAMILY2};
              }
              .price-stop {
                  display:flex;
                  justify-content: space-between;
              }
              .mainprogress { 
                  background: #E6EAFF;
                  border-radius: 4px;
              }
              .subProgress {
                  background: #f7cf46;
                  border: 1px solid #f7cf46;
                  border-radius: 4px;
              }
              .timer {
                  align-items: end;   
              }
              .price {
                  font-size: 18px;
                  font-family: ${FONT_FAMILY2};
              }
              .goal {
                  font-size: 14px;
                  color: #9599B9;
                  // //font-weight: 600;
                  font-family: ${FONT_FAMILY2};
      
              }
              .under_time {
                  display: flex;
                  align-items: center;
                  justify-content: center;
                  font-family: ${FONT_FAMILY2};
      
                  font-size: 21px;
              }
              .common {
                  font-family: ${FONT_FAMILY};
                  font-size: 12px;
                  text-transform: uppercase;
              }
              `}
      </style>
    </Wrapper>
  );
};

export default StoreRafflesGrid;