import React from "react";
import dynamic from "next/dynamic";
import Wrapper from "../../hoc/wrapper";
import { AllRaffles, HomeRaffles, StoreRaffles } from "../../services/raffles";
import { useState } from "react";
import { useEffect } from "react";
import { CountPercentage } from "../../lib/math/convertToFloat";
import { GiveDayfromTime, GiveHourfromTime, GiveMinutesfromTime, GiveSecondfromTime } from "../../lib/date-operation/date-operation";
import { SCROLL } from "../../listeners/listener";
import { BLACK_COLOR, EmptyRaffles, FONT_FAMILY, FONT_FAMILY2, FONT_FAMILY_LIGHT, THEME_COLOR } from "../../lib/config";
import { parseStringToHtml } from "../../lib/parsers/html-parser";
import { getCookie } from "../../lib/session";
import Country_select from "../../containers/header/Country-select";
import { isMobile } from "../../lib/platform/device-data";
const MainDrawer = dynamic(() => import("../../components/Drawer/Drawer"));

const EmptyDonrifa = dynamic(() => import("../empty-screens/empty-donrifa"));

const HomeRafflesGrid = (props) => {
  const { catid, locale, Storeid } = props;
  const [RafflesCat, setRafflesCat] = useState("");
  const [loading, setLoading] = useState(false);
  const [timer, setTimer] = useState("");
  const [direct, setDirect] = useState(false);
  const [countryDrawer, setCountryDrawer] = useState(false);
  const isMobiles = isMobile();

  const lang = getCookie("lang") || 'es';
  const currencyCode = getCookie("C_code") || 'PR';
  const lan_locale = `${lang}-${currencyCode}`;

  useEffect(() => {
    if (catid) {
      RafflesbyCategory();
      setLoading(true);
    } else if (Storeid){
      setLoading(true);
      getStoreRaffles(Storeid);
      document.addEventListener(SCROLL, trackScrolling);
    }else{
      if (!getCookie("C_id")) {
            setCountryDrawer(true);
            return; // stop PDP load until country chosen (optional)
      }
      setLoading(true);
      HomeRafflesData();
    }
    setInterval(() => {
      let Time = parseInt(Date.now() / 1000);
      setTimer(Time);
    }, 1000);

    return () => {
      document.removeEventListener(SCROLL, trackScrolling);
    };
  }, []);


  const HomeRafflesData = () => {
    setDirect(true)
      HomeRaffles()
        .then((res) => {
          setRafflesCat(res?.data?.data);
          setLoading(false);
        })
        .catch((e) => {
          setLoading(false);
          setRafflesCat("");
        });
 };

  const getStoreRaffles = (storeId) => {
    setDirect(false)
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
    setDirect(false)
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
              font-family: ${FONT_FAMILY};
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

  const handleCountry = () => {
     setCountryDrawer(!countryDrawer);
  };

  return (
    <Wrapper>
      {loading ? (
        <Wrapper>
          {[...Array(4)].map((item) => (
            <div className={"col-12"} key={item}>
              <span className="animate mt-2 d-inline-block" style={{ height: 70, width: "100%", borderRadius: 5 }} />
              <div style={{ aspectRatio: "1/1" }} className="w-100 animate" />
              <span className="animate mt-2 d-inline-block" style={{ height: 50, width: "100%", borderRadius: 5 }} />
            </div>
          ))}
        </Wrapper>
      ) : (
        <Wrapper>
          {direct ? 
           <Wrapper>
              {!getCookie("C_id") && (
                <MainDrawer
                  onClose={handleCountry}
                  open={countryDrawer}
                  anchor="bottom"
                >
                  <Country_select isMobile={isMobiles} close={handleCountry} locale={locale} />
                </MainDrawer>
              )}
            {RafflesCat?.length > 0 ? (
              RafflesCat?.map(({ categoryDesc, categoryName, products, _id }, index) => (
                <Wrapper>
                  <div className="col-12 d-flex py-3 px-0 raffelBgSection" key={index}>
                    <div className="col-9">
                      <span className="MainHeading">{categoryName || products[0].raffleCategory.categoryName}</span>
                      <p className="SubHeading m-0">{parseStringToHtml(categoryDesc)}</p>
                    </div>
                    <div className="col-3 d-flex align-items-center">
                      <a
                        href={`/raffles/${categoryName?.replace(/\//g, "-").replace("&", "").replace("%", "").replace("0.5%", "").replace(/ /g, "-").replace("10%", "").replace("+", "").replace(/#/g, "%23")}?catId=${_id}`}
                        as={`/raffles/${categoryName?.replace(/\//g, "-").replace("&", "").replace("%", "").replace("10%", "").replace("0.5%", "").replace("+", "").replace(/#/g, "%23")}?catId=${_id}`
                          .replace(/%20/g, "-")
                          .replace(/,/g, "")
                          .replace(/ /g, "-")}
                        // target="_blank"
                        style={{ textDecoration: "none", color: "#000" }}
                      >
                        <div className="ViewMoreButton">{locale?.viewAll}</div>
                      </a>
                    </div>
                  </div>
                  {products.map((data, index) => (
                    <div className="col-12 px-3 py-2 raffelBgSection" key={index}>
                      <a
                        href={`/raffelse-details/${data?.productName?.replace(/\//g, "-").replace("&", "").replace("%", "").replace("0.5%", "").replace(/ /g, "-").replace("10%", "").replace("+", "").replace(/#/g, "%23")}?pid=${data?._id
                          }&cpid=${data?.childProductId}`}
                        as={
                          `/product/${data?.productName?.replace(/\//g, "-").replace("&", "").replace("%", "").replace("10%", "").replace("0.5%", "").replace("+", "").replace(/#/g, "%23")}?pid=${data?._id}`
                            .replace(/%20/g, "-")
                            .replace(/,/g, "")
                            .replace(/ /g, "-") + `&cpid=${data?.childProductId}`
                        }
                        // target="_blank"
                        style={{ textDecoration: "none", color: "#000" }}
                      >
                        <div className="imgsection">
                          <img src={data?.mobileImage?.[0]?.medium} className="subimg" alt={data?.mobileImage?.[0]?.altText} />
                        </div>
                        <div className="namePrice pt-2">
                          <div className="w-75 ">
                            <p className="productName" style={{ color: "#f6cd46" }}>{data?.campaignTitle || ""}</p>
                          </div>
                          <div className="w-75 ">
                            <p className="productName">{data?.productName}</p>
                          </div>
                          <div className="progressandCoudown">
                            <div className="col-6 pl-0 d-flex flex-column justify-content-between">
                              <div className="PriceGoal">
                                <span className="Price">
                                  {/* {data?.currencySymbol} {data?.goalValue}  */}
                                  {/* {data?.currencySymbol} {new Intl.NumberFormat().format(data?.cashAwardAmount)} */}
                                  {data?.currencySymbol} {new Intl.NumberFormat(lan_locale, {
                                    minimumFractionDigits: 2,
                                    maximumFractionDigits: 2,
                                  }).format(data?.cashAwardAmount)}
                                </span>
                                <span className="Goal">GOAL</span>
                              </div>
                              <div className="d-flex align-items-center">
                                <div className="flex-grow-1 ">
                                  <div className=" w-full h-2 mainprogress relative">
                                    <div style={{ width: `${CountPercentage(data?.goalValue, data?.ticketGoalAmount)}%` }} className={`text p-1 h-2 bg-yellow top-0 bottom-0 left-0 subProgress absolute`}></div>
                                  </div>
                                </div>
                                <div className="pl-1 perce">
                                  {CountPercentage(data?.goalValue, data?.ticketGoalAmount)}
                                  {"%"}
                                </div>
                              </div>
                            </div>
                            <div className="col-6 pr-0">{CountDown(data?.drawDateTimeStemp)}</div>
                          </div>
                        </div>
                      </a>
                    </div>
                  ))}
                </Wrapper>
              ))
            ) : (
              <Wrapper>
                <div className="col-12 py-5">
                  <EmptyDonrifa image={EmptyRaffles} message={"No raffles found yet, please try after some time, and try your luck with us"} MainMsg={"no raffles found!"} />
                </div>
              </Wrapper>
            )}
          </Wrapper>
          :
          RafflesCat.length > 0 ? (
            RafflesCat.map((data, index) => (
              <div className="col-12 px-3 py-2" key={index}>
                <a
                  href={`/raffelse-details/${data?.productName?.replace(/\//g, "-").replace("&", "").replace("%", "").replace("0.5%", "").replace(/ /g, "-").replace("10%", "").replace("+", "").replace(/#/g, "%23")}?pid=${data?._id}&cpid=${data?.childProductId
                    }`}
                  as={
                    `/product/${data?.productName?.replace(/\//g, "-").replace("&", "").replace("%", "").replace("10%", "").replace("0.5%", "").replace("+", "").replace(/#/g, "%23")}?pid=${data?._id}`
                      .replace(/%20/g, "-")
                      .replace(/,/g, "")
                      .replace(/ /g, "-") + `&cpid=${data?.childProductId}`
                  }
                  // target="_blank"
                  style={{ textDecoration: "none", color: "#000" }}
                >
                  <div className="imgsection">
                    <img src={data?.mobileImage?.[0]?.medium} className="subimg" alt={data?.mobileImage?.[0]?.altText} />
                  </div>
                  <div className="namePrice">
                    <div className="w-75 ">
                      <p className="productName">{data?.productName}</p>
                    </div>
                    <div className="progressandCoudown">
                      <div className="col-6 pl-0">
                        <div className="PriceGoal">
                          <span className="Price">
                            {data?.currencySymbol} {data?.goalValue}
                          </span>
                          <span className="Goal">GOAL</span>
                        </div>
                        <div className="d-flex align-items-end">
                          <div className="flex-grow-1 ">
                            <div className=" w-full h-2 mainprogress relative">
                              <div style={{ width: `${CountPercentage(data?.goalValue, data?.ticketGoalAmount)}%` }} className={`text p-1 h-2 bg-yellow top-0 bottom-0 left-0 subProgress absolute`}></div>
                            </div>
                          </div>
                          <div className="pl-1 perce">
                            {CountPercentage(data?.goalValue, data?.ticketGoalAmount)}
                            {"%"}
                          </div>
                        </div>
                      </div>
                      <div className="col-6 pr-0">{CountDown(data?.drawDateTimeStemp)}</div>
                    </div>
                  </div>
                </a>
              </div>
            ))
          ) : (
            <Wrapper>
              <div className="col-12 py-5">
                <EmptyDonrifa image={EmptyRaffles} message={"No raffles found yet, please try after some time, and try your luck with us"} MainMsg={"no raffles found!"} />
              </div>
            </Wrapper>
          )}
        </Wrapper>
      )}

      <style jsx>
        {`
          .subimg {
            width: 100%;
            object-fit: contain;
          }
          .progressandCoudown {
            display: flex;
            justify-content: space-between;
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
            font-family: ${FONT_FAMILY};
            font-size: 13px;
          }
          .PriceGoal {
            display: flex;
            justify-content: space-between;
          }
          .productName {
            font-family: ${FONT_FAMILY};
            margin: 0px;
            font-size: 15px;
          }
          .Price {
            font-family: ${FONT_FAMILY};
            font-size: 16px;
          }
          .Goal {
            font-family: ${FONT_FAMILY};
            font-size: 13px;
            color: #9599b9;
          }

          .MainHeading {
            color: ${BLACK_COLOR};
            font-family: ${FONT_FAMILY2};
            font-size: 1.8rem;
            text-transform: uppercase;
          }
          .SubHeading {
            font-family: ${FONT_FAMILY_LIGHT};
            font-size: 12px;
            color: #9599b9;
          }
          .SubHeading :global(p){
            margin: 0;
          }
          .raffelBgSection{
            background: #f7f8ff;
          }
          .ViewMoreButton {
            border: 1px solid ${THEME_COLOR};
            padding: 8px;
            border-radius: 33px;
            display: flex;
            align-items: center;
          }
                    
        `}
      </style>
    </Wrapper>
  );
};

export default HomeRafflesGrid;
