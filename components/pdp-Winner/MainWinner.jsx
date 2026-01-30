import moment from "moment";
import dynamic from "next/dynamic";
import Link from "next/link";
import React, { Component } from "react";
import { connect } from "react-redux";
import Wrapper from "../../hoc/wrapper";
import { BLACK_COLOR, BRONZE, Dummy_user_img, FONT_FAMILY, FONT_FAMILY2, FONT_FAMILY_LIGHT, GOLD, pro1, SILVER, THEME_COLOR, WHITE_COLOR, WINNER, CROSS } from "../../lib/config";
import { convertToFloat } from "../../lib/math/convertToFloat";
import Model from "../model/model";

const NewStepperDon = dynamic(() => import("../../components/DonRifa-stepper/NewStepper"));
const StepperMobile = dynamic(() => import("../../components/DonRifa-stepper/stepper-mobile"));

class MainWinnerBody extends Component {
  constructor(props) {
    super(props);
    this.state = {
      showVideo: false,
      videoUrl: "",
      lastV: null,
    };
  }

  componentDidMount() {
    if (typeof window !== "undefined") {
      const storedUrl = localStorage.getItem("videoUrl");

      if (storedUrl) {
        this.setState({
          showVideo: true,
          videoUrl: storedUrl,
        });

        // Remove after reading
        localStorage.removeItem("videoUrl");
      }
    }
  }

  // Convert timestamp into date Forrmat
  newDateFormat = (timestamp) => {
    let newDat = moment.unix(timestamp);
    return newDat.format("DD MMM yyyy");
  };

  stapperUI = (data) => {
    const { isMobileView } = this.props;
    return <Wrapper>{isMobileView ? <StepperMobile stapperData={data} /> : <NewStepperDon stapperData={data} />}</Wrapper>;
  };


  getStepperData = () => {
    const { showVideo, videoUrl } = this.state;
    const { productDetail } = this.props.props;
    console.log("winner productDetail :", productDetail);
    let WinnerData = productDetail?.data?.campaignDetail?.[0];
    let entries = Object?.entries(WinnerData ?? {});
    let getKeys = ["startDateTimeStemp", "drawDateTimeStemp", "firstEndDateTimeStemp", "secondParticipationDateTimeStemp", "thirdParticipationDateTimeStemp"];
    let data = entries
      .map(([key, val] = entry) => {
        let isActive = true;
        if (key === "firstEndDateTimeStemp") {
          isActive = true;
        } else if (key === "secondParticipationDateTimeStemp") {
          isActive = WinnerData.isSecondParticipation;
        } else if (key === "thirdParticipationDateTimeStemp") {
          isActive = WinnerData.isThirdParticipation;
        }
        return getKeys.includes(key) ? { key, date: val, isActive } : undefined;
      })
      .filter((item) => item);
    return data;
  };
  render() {

    const { productDetail } = this.props.props;
    const { locale, isMobileView } = this.props;
    let WinnerData = productDetail?.data?.campaignDetail?.[0];
    let freeParticipant = productDetail?.data?.freeParticipant;
    let paidParticipant = productDetail?.data?.paidParticipant;
    let totalParticipant = productDetail?.data?.totalParticipant;

    return (
      <Wrapper>
        {isMobileView ? (
          <Wrapper>
            <div className="winnner_mobile_section">
              <div className="row m-0">
                <div className="col-12">
                  <img src={WinnerData?.image?.[0]?.medium} alt="winnerpdp-img" className="mobile_image" />
                </div>
                <div className="col-12 Mobile_Details">
                  <p className="pt-2 pb-0 m-0 mbl_produ_name">{WinnerData?.productName}</p>
                  <p className="mbl_priceid mb-2">
                    <span >{locale.PriceId}
                      {" : "} {WinnerData?._id}
                    </span>
                  </p>
                  <p className="mbl_pricevaluehead m-0">
                    <span>{locale.PrizeValue}
                      {" : "}{" "}
                      {WinnerData?.currencySymbol} {convertToFloat(WinnerData?.goalValue, 2)}
                    </span>
                  </p>
                </div>
                <div className="col-12 Mbl_stepper py-2">
                  <div className="w-100 d-flex justify-content-center">
                    {this.stapperUI(this.getStepperData())}
                  </div>
                </div>
                <div className="col-12 mt-2 mb-2">
                  <div className="Mbl_DrwaDate text-center">
                    <h6 className="m-0 p-1 text-uppercase">
                      {locale.DrawsOn} {this.newDateFormat(WinnerData?.drawDateTimeStemp)}
                    </h6>
                  </div>
                </div>
              </div>
            </div>
            <div className="winner_mobile_bottom_section py-2">
              {/*Winner Section */}
              {WinnerData.winnersDeclarationProcessVideo && (
                <div className="mobile_box mt-3 d-flex flex-column w-100 ">
                  <div className="Mbl_box text-center" style={{
                    padding: "15px"
                  }}>
                    <a
                      onClick={() => this.setState({ showVideo: true, videoUrl: WinnerData.winnersDeclarationProcessVideo })}
                      aria-label={locale.WatchWinningVideo}
                      style={{
                        fontSize: "16px",
                        cursor: "pointer"
                      }}
                    >
                      <img
                        src={WINNER}
                        alt=""
                        style={{ width: "35px", height: "35px" }}
                      />
                      {locale.WatchWinningVideo}
                    </a>
                  </div>
                </div>
              )}
              <div className="mobile_box mt-3 d-flex justify-content-between align-items-center">
                <div className="Mbl_box">
                  <h6>{totalParticipant}</h6>
                  <p className="w-25">{locale.TotalParticipants}</p>
                </div>
                <div className="Mbl_box">
                  <h6>{freeParticipant}</h6>
                  <p className="w-25">{locale.FreeParticipants}</p>
                </div>
                <div className="Mbl_box">
                  <h6>{paidParticipant}</h6>
                  <p className="w-25">{locale.PaidParticipants}</p>
                </div>
              </div>
              <div className="winner_detail_section mt-3 ">
                <div className="row m-0">
                  <div className="col-12">
                    <div className="mbl_boxSHadow">
                      {/* Winner */}
                      <h6 className="m-0 py-3 pl-3">
                        {locale.WINNERS}
                      </h6>
                      {WinnerData?.winnersList.length > 0 &&
                        WinnerData?.winnersList.map((data, index) => (
                          <div className="col-12 px-0 py-1 px-3 d-flex justify-content-between py-2 border-bottom">
                            <div className="Main d-flex ">
                              <div className="d-flex align-items-center Rank">
                                {" "}
                                {"#"}
                                {index + 1}{" "}
                              </div>
                              <div className="px-1 users">
                                <img src={data?.profilePic || Dummy_user_img} className="h-100 userPro" alt="winner-profile" />
                              </div>
                              <div className="px-2">
                                <div className="userName">
                                  {data?.firstName || "User "} {data?.lastName || "not Found"}
                                </div>
                                <div className="userCity">{data?.cityName || "NOT FOUND"}</div>
                              </div>
                            </div>
                            <div className="meddle">
                              <img src={(index == 0 && GOLD) || (index == 1 && SILVER) || (index == 2 && BRONZE)} alt="" />
                            </div>
                          </div>
                        ))}
                      {/* Alter native Winner */}
                      {WinnerData?.alternativeWinner?.length > 0  &&<h6 className="m-0 py-3 pl-3">
                        {locale.ALTERNATEWINNERS}
                      </h6>}
                      {WinnerData?.alternativeWinner?.length > 0 &&
                        WinnerData?.alternativeWinner.map((data, index) => (
                          <div className="col-12 px-0 py-1 px-3 d-flex justify-content-between py-2 border-bottom">
                            <div className="Main d-flex ">
                              <div className="d-flex align-items-center Rank">
                                {" "}
                                {"#"}
                                {index + 1}{" "}
                              </div>
                              <div className="px-1 users">
                                <img src={data?.profilePic || Dummy_user_img} className="h-100 userPro" alt="winner-profile" />
                              </div>
                              <div className="px-2">
                                <div className="userName">
                                   {data?.firstName || "User "} {data?.lastName || "not Found"}
                                </div>
                                <div className="userCity">{data?.country || ''}</div>
                              </div>
                            </div>
                          </div>
                        ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </Wrapper>
        ) : (
          <Wrapper>
            <div className="row m-0">
              <div className="col-12 py-3 px-4 d-flex" style={{ background: "#F7F8FF", alignItems: "center" }}>
                <div className="col-6">
                  <h6 className="id m-0">
                    {"#"}
                    {WinnerData?._id}
                  </h6>
                </div>
                <div className="col-6 closeButton">
                  <Link href={"/winners"}>
                    <button className="colse px-3 py-1">{locale.CLOSE_BTN}</button>
                  </Link>
                </div>
              </div>

              <div className="col-12 py-3 d-flex px-4">
                {/* Left Section */}
                <div className="col-4 w-100">
                  <div className="declare">
                    <h6 className='text-center w-100 py-1'>
                      {locale.DrawsOn} {this.newDateFormat(WinnerData?.drawDateTimeStemp)}
                    </h6>
                  </div>

                  <div className="w-100 d-flex justify-content-center">
                    <div className="img_section">
                      <img src={WinnerData?.image?.[0]?.medium} alt="winnerpdp-img" className="img" />
                    </div>
                  </div>

                  {/* Price Section */}
                  <p className="product_name ">{WinnerData?.productName}</p>
                  {WinnerData?.winnersDeclarationProcessVideo && (
                    <div className="d-flex justify-content-center py-2">
                      <button
                        onClick={() => this.setState({ showVideo: true, videoUrl: WinnerData.winnersDeclarationProcessVideo })}
                        className="watch-video-btn"
                        aria-label={locale.WatchWinningVideo}
                      >
                        <img
                          src={WINNER}
                          alt=""
                          style={{ width: "35px", height: "35px" }}
                        />{" "}
                        {locale.WatchWinningVideo}
                      </button>
                    </div>
                  )}
                  <span className="price_value">{locale.PrizeValue}: </span>
                  <span className="priceno">
                    {WinnerData?.currencySymbol} {convertToFloat(WinnerData?.goalValue, 2)}
                  </span>

                  <div className="w-100 d-flex justify-content-center">{this.stapperUI(this.getStepperData())}</div>

                  {/* 3BOX */}
                  <div className="d-flex pt-2 pl-2">
                    <div className="col-4 common px-2 p-0">
                      <div className="pl-0 pt-2">
                        <h6>{totalParticipant}</h6>
                        <p className="w-25">{locale.TotalParticipants}</p>
                      </div>
                    </div>
                    <div className="col-4 common px-2 pt-2">
                      <div className="pl-2">
                        <h6>{freeParticipant}</h6>
                        <p className="w-25">{locale.FreeParticipants}</p>
                      </div>
                    </div>
                    <div className="col-4 common px-2 pt-2">
                      <div className="pl-2">
                        <h6>{paidParticipant}</h6>
                        <p className="w-25">{locale.PaidParticipants}</p>

                      </div>
                    </div>
                  </div>
                </div>

                {/* Middle section */}
                <div className="col-6 pl-3 border_left">
                  <div className="col-12 d-flex" style={{ height: "100%" }}>
                    {/* Winner */}
                    <div className="winner col-6 border_right">
                      <h6 className="m-0">
                        {locale?.WINNERS}
                      </h6>
                      <div className="winnerlist col-12 pt-3">
                        {WinnerData?.winnersList.length > 0 &&
                          WinnerData?.winnersList.map((data, index) => (
                            <div className="row border_bottom d-flex justify-content-between py-2">
                              <div className="Main d-flex ">
                                <div className="d-flex align-items-center Rank">
                                  {" "}
                                  {"#"}
                                  {index + 1}{" "}
                                </div>
                                <div className="px-1 users">
                                  <img src={data?.profilePic || Dummy_user_img} className="h-100 userPro" alt="winner-profile" />
                                </div>
                                <div className="px-2">
                                  <div className="userName">
                                    {data?.firstName || "User "} {data?.lastName || "not Found"}
                                  </div>
                                  <div className="userCity">{data?.country}</div>
                                </div>
                              </div>
                              <div className="meddle">
                                <img src={(index == 0 && GOLD) || (index == 1 && SILVER) || (index == 2 && BRONZE)} alt="" />
                              </div>
                            </div>
                          ))}
                      </div>
                    </div>

                    {/* ALternate Winner */}
                    <div className="altwinner col-6 border_right">
                       {WinnerData?.alternativeWinner?.length > 0  &&
                        <h6 className="m-0">
                          {locale.ALTERNATEWINNERS}
                        </h6>
                       }
                     
                      <div className="col-12 winnerlist pt-3">
                        {WinnerData?.alternativeWinner?.length > 0 &&
                          WinnerData?.alternativeWinner.map((data, index) => (
                            <div className="row  border-bottom d-flex justify-content-between py-2">
                              <div className="Main d-flex ">
                                <div className="d-flex align-items-center Rank">
                                  {" "}
                                  {"#"}
                                  {index + 1}{" "}
                                </div>
                                <div className="px-1 users">
                                  <img src={data?.profilePic || Dummy_user_img} className="h-100 userPro" alt="" />
                                </div>
                                <div className="px-2">
                                  <div className="userName">
                                     {data?.firstName || "User "} {data?.lastName || "not Found"}
                                  </div>
                                   <div className="userCity">{data?.country || ''}</div>
                                </div>
                              </div>
                            </div>
                          ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </Wrapper>
        )}
        <Model
          open={this.state.showVideo}
          onClose={() => this.setState({ showVideo: false })}
        >
          <div className="video-modal-content">
            <button
              className="close-btn"
              onClick={() => this.setState({ showVideo: false })}
            >
              ✖
            </button>
            <video
              width="100%"
              controls
              autoPlay
              loop
              muted
              className="video-player"
            >
              <source
                src={this.state.videoUrl}
                type="video/mp4"
              />
              Your browser does not support the video tag.
            </video>
          </div>


        </Model>
        <style jsx>
          {`
          .mobile_box{
            padding:0 15px;
          }
          .winner{
            margin:0 10px;
          }
          .altwinner{
            margin:0 10px;

          }
          .border_bottom {
            border-bottom:0.5px solid #eef0fc;
          }
          .border_left {
            border-left:0.5px solid #eef0fc;
          }
          .border_right {
            border-right:0.5px solid #eef0fc;
          }
          
          .Mbl_box {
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
          .mbl_boxSHadow {
            border-radius:8px;
            background:${WHITE_COLOR};
            box-shadow: 0px 3px 6px #717ba529;
          }
          .mbl_boxSHadow .border-bottom{
            border-bottom:1px solid var(--border-light);
          }
          .Mbl_box h6 {
            font-family: ${FONT_FAMILY2};
            font-size: 19px;
          }
         .Mbl_DrwaDate {
            text-align: center!important;
            background: ${BLACK_COLOR};
            padding: 5px;
            color:${WHITE_COLOR};
            border-radius: 4px;
         }
          .mbl_pricevalue {
            font-family: ${FONT_FAMILY2};
            font-size:13px;
            color:#2F2F2F;
          }
          .mbl_pricevaluehead {
            font-family: ${FONT_FAMILY};
            font-size:13px;
            color:#2F2F2F;
          }
          .mbl_priceid {
            font-family: ${FONT_FAMILY_LIGHT};
            color:#6A6C7B;
            font-size:13px;
          }
         
          .winnner_mobile_section {
            background:${THEME_COLOR};
            padding-top:70px;
          }
          .winner_mobile_bottom_section{
            background:var(--border-light);
          }
          .mobile_image {
            height: 100%;
            width: 100%;
            // border: 1px solid;
            border-radius: 6px;
            aspect-ratio: 3/2;
          }
          .mbl_produ_name {
            font-family: ${FONT_FAMILY_LIGHT};

            font-size:16px;
            color:#2F2F2F;
          }
            .Rank {
              width:30px;
              font-size:16px;
              font-family: ${FONT_FAMILY_LIGHT};
            }
            .users {
              width:30px;
              height:30px;
            }
            .userPro {
              border-radius:33px;
            }
            .meddle {
              width:30px;
              height:30px;
            }
            .userName {
              font-size: 14px;
              // font-weight: bold;
              text-transform: capitalize;
              font-family: ${FONT_FAMILY_LIGHT};

            }
            .userCity {
              font-size:11px;
              color:#6A6C7B;
            }

            .closeButton {
              text-align:end;
            }
            .common h6 {
              font-family: ${FONT_FAMILY2};
              font-size: 19px;
            }
            .common p {
              font-family: ${FONT_FAMILY_LIGHT};

              color:#9599B9;
            }
            .common {
              box-shadow: -0.5px 1px 0px 1px#717ba529;
              -moz-border-radius: 4px;
              border-radius: 4px;
            }
            
            .threebox{
              display: grid;
              grid-gap: 30px;
              grid-template-columns: 353px 353px 353px 353px;
          }
            .price_value {
              color:#2F2F2F;
              font-size:13px;
            }
            .priceno {
              font-family: ${FONT_FAMILY};

              font-size:13px;
              color:#2F2F2F;
            }
            .product_name {
              font-size: 16px;
              margin-bottom: 0.5rem !important;
              // font-weight: bold;
            }
            .colse {
              border: 1px solid #C9CBDD;
              background: #fff;
              font-family: ${FONT_FAMILY};

            }
            .id {
              font-family: ${FONT_FAMILY};

            }
            .price {
              color:#9699B6;
            }
            .declare {
              background:#0580FC;
              background: #0580fc;
              padding: 5px;
              // text-align: left;
              display: flex;
              justify-content: left;
              
            }
            .declare h6 {
              text-transform: uppercase;
              color: #FFF;
              margin:0;
              font-family: ${FONT_FAMILY_LIGHT};

            }
            .img {
              height: 100%;
              width: 100%;
              object-fit: contain;
            }
            .img_section {
              position: relative;
              width: 100%;
              height: 14.725vw;
            }
            .watch-video-btn {
              padding: 5px 24px;
              font-size: 16px;
              background-color: #FECB02;
              color: #ffffff;
              border: none;
              border-radius: 8px;
              cursor: pointer;
              display: flex;
              align-items: center;
              gap: 8px;
              margin-bottom: 0.5rem;
            }

            .video-modal-content {
              position: relative;
              padding: 12px;
              border-radius: 12px;
              max-width: 900px;
              width: 100%;
              margin: auto;
              display: flex;
              flex-direction: column;
              align-items: center;
            }

            

            .close-btn {
              position: absolute;
              top: -16px;
              right: -16px;
              background: #ff4d4f;
              border: none;
              color: white;
              font-size: 18px;
              font-weight: bold;
              cursor: pointer;
              border-radius: 50%;
              width: 32px;
              height: 32px;
              display: flex;
              align-items: center;
              justify-content: center;
              transition: background 0.2s ease-in-out;
            }

            .close-btn:hover {
              background: #d9363e;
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
    cartProducts: state.cartProducts,
    myCart: state.myCart,
    userProfileData: state.userProfileData,
    selectedLang: state.selectedLang,
  };
};

export default connect(mapStateToProps)(MainWinnerBody);
