import React, { useState, useEffect, useMemo } from "react";
import _JSXStyle from "styled-jsx/style";
import { connect } from "react-redux";
// Wrapper Components
import Wrapper from "../../hoc/wrapper";
import { CountPercentage, convertToFloat } from "../../lib/math/convertToFloat";
import { GiveDayfromTime, GiveHourfromTime, GiveMinutesfromTime, GiveSecondfromTime } from "../../lib/date-operation/date-operation";
import { FONT_FAMILY2, WHITE_COLOR } from "../../lib/config";
import { FONT_FAMILY, FONT_FAMILY_LIGHT } from "../../lib/config";


const ProductGridRaffles = (props) => {
  const { plpList,locale} = props;
  const CountDown = (endTimeStamp) => {
    const {timer} = props;
    let countDown = endTimeStamp - timer;  

    return (
        <Wrapper> 
            {
                timer && (
                    <div className="w-50 px-1 d-flex timer" >
                        <div className="coundDown">
                            <div className="day back">
                                <div className="under_time px-2 py-0">
                                {GiveDayfromTime(countDown)}
                                </div>
                                <div className="common text-center py-0">{locale?.days}</div>
                            </div>
                        </div>
                        <div className="coundDown">
                            <div className="day back">
                                <div className="under_time px-2 py-0">
                                {GiveHourfromTime(countDown)}
                                </div>
                                <div className="common text-center py-0">{locale?.hrs}</div>
                            </div>
                        </div>
                        <div className="coundDown">
                            <div className="day back">
                                <div className="under_time px-2 py-0">
                                    {GiveMinutesfromTime(countDown)}
                                </div>
                                <div className="common text-center py-0">{locale?.mins}</div>
                            </div>
                        </div>
                        <div className="coundDown">
                            <div className="day back">
                                <div className="under_time px-2 py-0">
                                {GiveSecondfromTime(countDown)}
                                </div>
                                <div className="common text-center py-0">{locale?.sec}</div>
                            </div>
                        </div>
                    </div>
                )
                
            }

            <style jsx>{`
            .coundDown{
                padding: 2px;
                width: 25%;
            }
            .back {
                background: #F6CB02;
            }
            .timer {
                align-items: end;   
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
  }

  return (
    <Wrapper>
        {
         plpList?.length > 0 && plpList.map((data, index) => (
            <Wrapper>
                <div className="Raffels_plp" key={index} style={{cursor: "pointer"}}>
                    <a
                    href={`/raffelse-details/${data?.productName?.replace(/\//g, "-")
                       
                        .replace("&", '')
                        .replace("%", '')
                        .replace("0.5%", "")
                        .replace(/ /g, "-")
                        .replace("10%", "")
                        .replace("+", '')
                        .replace(
                          /#/g,
                          "%23"
                        )}?pid=${data?._id}&cpid=${data?.childProductId}`}
                      as={
                        `/product/${data?.productName?.replace(/\//g, "-")
                          .replace("&", '')
                          .replace("%", '')
                          .replace("10%", "")
                          .replace("0.5%", "")
                          .replace("+", '')
                          .replace(/#/g, "%23")}?pid=${data?._id}`
                          .replace(/%20/g, "-")
                          .replace(/,/g, "")
                          .replace(/ /g, "-") + `&cpid=${data?.childProductId}`
                      }
                      // target="_blank"
                      style={{ textDecoration: "none", color: "#000" }}
                    
                    >
                        <div className="">
                            <div className="product_img">
                                <img src={data?.image?.[0]?.medium} className="prod_img" alt=""/> 
                            </div>
                                <div className="pt-1">
                                    <div className="product_Det w-100">
                                        <label className="m-0 rafflename">{data?.campaignTitle}</label>
                                        <p className="m-0">{data?.productName}</p>
                                    </div>

                                    <div className="d-flex subdiv ">
                                        <div className="w-50 pl-0 pr-1 timer">

                                            {/* Price and Goal */}
                                            

                                            {/* Percentage and Ticket */}
                                            <div className="d-flex align-items-end">
                                                <div className="flex-grow-1 ">
                                                    <div className=" w-full h-2 mainprogress relative">
                                                        <div
                                                            style={{ width:  `${CountPercentage(data?.goalValue,data?.ticketGoalAmount)}%` }}
                                                            className={`text p-1 h-2 bg-yellow top-0 bottom-0 left-0 subProgress absolute`}
                                                        ></div>
                                                    </div>
                                                </div>
                                                <div className="pl-1 perce">{CountPercentage(data?.goalValue,data?.ticketGoalAmount)}{"%"}</div>
                                            </div>
                                        </div>
                                        {/* CountDownUI */}
                                    {CountDown(data?.drawDateTimeStemp)}
                                    </div>
                                </div>
                        
                        </div>
                    </a>
                </div>
            </Wrapper>
         )) 
        }
        
        
    
        <style jsx>{`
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

const mapStateToProps = (state) => {
  return {
    selectedLang: state.selectedLang,
    locale: state.locale,
    menuCategories: state.menuCategories,
    cartProducts: state.cartProducts,
    userProfileData: state.userProfileData,
    outOfstock: state.outOfstock,
    cartError: state.cartError,
    myCart: state.myCart,
    cartLoading: state.cartLoading,
    addCartProductId: state.addCartProductId,
    cartSucess: state.cartSucess,
  };
};

export default connect(mapStateToProps)(ProductGridRaffles);
