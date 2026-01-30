// Main react components
import React, { Component } from "react";

// Wrapper components
import Wrapper from "../../../hoc/wrapper";

// Redux Components
import { connect } from "react-redux";
import { BLACK_COLOR, BebasNeue_REGULAR, EMPTY_ENTRIES, FONT_FAMILY,FONT_FAMILY2, FONT_FAMILY3_BOLD, FONT_FAMILY_LIGHT, SEARCH, THEME_COLOR, WHITE_COLOR } from "../../../lib/config";
import dynamic from "next/dynamic";
import { ShimmerPostList } from "react-shimmer-effects";
import { GiveDayfromTime, GiveHourfromTime, GiveMinutesfromTime, GiveSecondfromTime } from "../../../lib/date-operation/date-operation";
import { filterEntriesData, getEntriesDataFunc, setEntriesDetails } from "../../../redux/actions/entries";
import moment from "moment/moment";

const Empty = dynamic(() => import("../../empty-screens/empty"),{ ssr: false });
const NewStepperDon = dynamic(() => import("../../../components/DonRifa-stepper/NewStepper"));
const MainDrawer = dynamic(() => import("../../../components/Drawer/Drawer"),{ ssr: false });
const MyEntriesDetails = dynamic(() => import("./Entries-Details"),{ ssr: false });

class MyEntriesList extends Component {
  state = {
    EntriesData: [],
    isActive: "1",
    DetailsDrawer: false,
    DetailsData: "",
    pageSkip: 0,
    hasMore: true,
    isLoadingMore: false,
    listLimit : 20,
    listType:1,
    showScrollTop: false,
  };

  componentDidMount() {
    window.addEventListener("scroll", this.handleScroll);
    this.fetchEntries(this.state.listType, 0); // initial load
    setInterval(() => {
      let Time = parseInt(Date.now() / 1000);
      this.setState({
        timerrun: Time,
      });
    }, 1000);  // this set interval is for get current time for every second 
  }

  handleScroll = () => {
    const { isLoadingMore, hasMore } = this.state;

    if (!hasMore || isLoadingMore) return;

    // Show button after 400px scroll
    const showBtn = window.scrollY > 400;
    if (showBtn !== this.state.showScrollTop) {
      this.setState({ showScrollTop: showBtn });
    }

    // Infinite scroll logic
    const bottom =
      window.innerHeight + window.scrollY >= document.body.offsetHeight - 500;

    if (bottom) {
      this.loadMore();
    }
  };

  loadMore = () => {
    const { pageSkip } = this.state;

    const nextSkip = pageSkip + 20;
    const type = this.state.listType === 1 ? 1 : 3;

    this.setState({ isLoadingMore: true, pageSkip: nextSkip }, () => {
      this.fetchEntries(type, nextSkip);
    });
  };



  GetAllEntriesData = (data) => {
    const filteredValues = data && data.length > 0 && data.filter((item) => item?.raffleStatus == 1);
    this.setState({
      EntriesData: filteredValues,
    });
  };

 handleFilterActive = () => {
  this.setState({ isActive: 1, pageSkip: 0 ,listType: 1});
  this.fetchEntries(1, 0);
};


 handleFilterClose = () => {
    this.setState({ isActive: 2 , pageSkip: 0,listType: 3});
      this.fetchEntries(3, 0);
  };


 fetchEntries = (listType, skip = 0) => {
    const limit = this.state.listLimit;

    this.props.dispatch(
      getEntriesDataFunc({
        limit,
        skip,
        listType,
        callbacksuccess: (apiData) => {

          // If no more data coming
          const noMore = !apiData || apiData.length < limit;

          this.setState((prev) => ({
            EntriesData: skip === 0 
              ? apiData  // first load
              : [...prev.EntriesData, ...apiData], // append next data
            hasMore: !noMore,
            isLoadingMore: false
          }));
        }
      })
    );
  };

  CountDown = (endTimeStamp) => {
    const { timerrun } = this.state;
    const { locale } = this.props;
    let runningtime = endTimeStamp - timerrun;

    return (
      <Wrapper>
        {/* Timer */}
        <div className="w-50 px-1 d-flex timer ml-auto">
          <div className="coundDown">
            <div className="day back">
              <div className="under_time px-2 py-0">{GiveDayfromTime(runningtime)}</div>
              <div className="common text-center py-0">{locale.days}</div>
            </div>
          </div>
          <div className="coundDown">
            <div className="day back">
              <div className="under_time px-2 py-0">{GiveHourfromTime(runningtime)}</div>
              <div className="common text-center py-0">{locale.hrs}</div>
            </div>
          </div>
          <div className="coundDown">
            <div className="day back">
              <div className="under_time px-2 py-0">{GiveMinutesfromTime(runningtime)}</div>
              <div className="common text-center py-0">{locale.mins}</div>
            </div>
          </div>
          <div className="coundDown">
            <div className="day back">
              <div className="under_time px-2 py-0">{GiveSecondfromTime(runningtime)}</div>
              <div className="common text-center py-0">{locale.sec}</div>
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

  changeSqeuance = (myArray) => {
    let getKeys = ["startDateTimeStemp", "firstEndDateTimeStemp", "secondParticipationDateTimeStemp", "thirdParticipationDateTimeStemp", "drawDateTimeStemp"];

    getKeys.reverse().forEach((mainSeq) => {
      const indexToMove = myArray.findIndex(({ key }) => key === mainSeq);
      const elementToMove = myArray.splice(indexToMove, 1)[0];
      myArray.splice(0, 0, elementToMove);
    });
    return myArray;
  };

  getStepperData = (productDetail) => {
    let entries = Object?.entries(productDetail);
    let getKeys = ["startDateTimeStemp", "drawDateTimeStemp", "firstEndDateTimeStemp", "secondParticipationDateTimeStemp", "thirdParticipationDateTimeStemp"];
    let data = entries
      .map(([key, val] = entry) => {
        let isActive = true;
        if (key === "firstEndDateTimeStemp") {
          isActive = true;
        } else if (key === "secondParticipationDateTimeStemp") {
          isActive = productDetail.isSecondParticipation;
        } else if (key === "thirdParticipationDateTimeStemp") {
          isActive = productDetail.isThirdParticipation;
        }

        return getKeys.includes(key) ? { key, date: val, isActive } : undefined;
      })
      .filter((item) => item);

    return this.changeSqeuance(data);
  };

  stapperUI = (data) => {
    return (
      <Wrapper>
        <NewStepperDon stapperData={data} />
      </Wrapper>
    );
  };

  handleDetailsPage = (data) => {
    this.props.dispatch(setEntriesDetails(data));
    this.props.handleEntrieDetailsClick();
  };

  handlseSerch = (e) => {
    let search = e.target.value.toUpperCase();
    const { entriesReduxData } = this.props;
    const filteredValues = entriesReduxData && entriesReduxData.length > 0 && entriesReduxData.filter((item) => item?.product?.name?.includes(search.trim()));
    this.setState(
      {
        EntriesData: filteredValues,
      },
      () => {
        this.props.dispatch(filterEntriesData(filteredValues || []));
      }
    );
  };
  
  // Convert timestamp into date Forrmat
  newDateFormat = (timestamp) => {
    let newDat = moment.unix(timestamp);
    return newDat.format("DD MMM yyyy");
  };

  openDetailsDrawer = (data) => {
    this.setState({
      DetailsDrawer: true,
    },() =>{
      this.props.dispatch(setEntriesDetails(data));
    });
  };

  closeDetailsDrawer = () => {
    this.setState({
      DetailsDrawer: false,
    });
  }

  render() {
    const { EntriesData, isActive } = this.state;
    const { Loader, locale, isMobile } = this.props;
    return (
      <Wrapper>
        {isMobile ? (
          // Mobile View
          <div className="entries_mobile">
            {/* Active close Tab */}
            <div className="col-12 Mbl_btn d-flex">
              <div className={` ${isActive == 1 && "Mbl_active"} col-6 text-center Mbl_sub `} onClick={() => this.handleFilterActive(1)}>
                {locale.Active}
              </div>
              <div className={` ${isActive == 2 && "Mbl_active"} col-6 text-center Mbl_sub`} onClick={() => this.handleFilterClose()}>
                {locale.close}
              </div>
            </div>

            {!Loader ? (
              <Wrapper>
                {EntriesData && EntriesData?.length > 0 ? (
                  EntriesData?.map((data, index) => (
                    <Wrapper>
                      <div className="col-12 py-2" key={index} onClick={() => this.openDetailsDrawer(data)}>
                        <div className="mbl_imageSection">
                          <img src={data?.product?.images?.medium} className="Mbl_img" alt=""/>

                          {data?.raffleStatus == 1 && (
                            <Wrapper>
                              <div className="entri-count">{this.CountDown(data?.drawDateTimeStemp)}</div>
                            </Wrapper>
                          )}
                          {data?.raffleStatus == 2 && (
                            <Wrapper>
                              <div className="Mbl_loose">
                                <span>{locale.NoWinner}</span>
                              </div>
                            </Wrapper>
                          )}
                          {data?.raffleStatus == 3 && (
                            <Wrapper>
                              <div className="Mbl_win">
                                <span>{locale.Winner}</span>
                              </div>
                            </Wrapper>
                          )}
                        </div>
                        <div className="Mbl_productName">
                          <p className="m-0 w-75 pt-1">{data?.product?.name}</p> 
                        {data?.raffleStatus == 3 ||
                          (2 && (
                          <Wrapper>

                            <span className="Mbl_drawon">
                              {locale?.DrawOn}
                              {":"}{" "}
                            </span>
                            <span>{this.newDateFormat(data?.drawDateTimeStemp)}</span>
                          </Wrapper>
                            
                          ))}
                        </div>
                        <div className="Mbl_stepper">{this.stapperUI(this.getStepperData(data))}</div>
                      </div>
                    </Wrapper>
                  ))
                ) : (
                  <div className="col-12">
                    <Empty image={EMPTY_ENTRIES} message={locale.NoEntreis} />
                  </div>
                )}
              </Wrapper>
            ) : (
              <Wrapper>
                {[...Array(4)].map((item) => (
                  <div className={"col-12"} key={item}>
                    {/* <span className="animate mt-2 d-inline-block" style={{ height: 70, width: "100%", borderRadius: 5 }} /> */}
                    <div style={{ aspectRatio: "1/1" }} className="w-100 animate" />
                    <span className="animate mt-2 d-inline-block" style={{ height: 90, width: "100%", borderRadius: 5 }} />
                  </div>
                ))}
              </Wrapper>
            )}
          </div>
        ) : (
          // Web View
          <div className="my_entries row m-0">
            <div className="col-12 d-flex pb-2 pt-0 align-items-center">
              <div className="col-6 px-0">
                <h6 className="headingmain">{locale.MYENTRIES}</h6>
              </div>
              <div className="col-6 d-flex pr-0">
              <div className="col-1 px-3"></div>
                <div className="col-11 d-flex">
                <div className="col-3 openclose d-flex pr-0">
                  <div className={` ${isActive == 1 ? "Activeopen" : "normalclose"} activeBox p-2 w-50`} onClick={() => this.handleFilterActive(1)}>
                    {locale.Active}
                  </div>
                  <div className={` ${isActive == 2 ? "Activelose" : "normalclose"} closeBox p-2 w-50`} onClick={() => this.handleFilterClose()}>
                    {locale.close}
                  </div>
                </div>
               <div className="col-9  d-flex justify-conten-end ml-2 pr-0">
                <div className="col-12 searchinputBox d-flex justify-conten-end">
                  <div>
                    <img src={SEARCH} className="search_icon" alt=""/>
                  </div>
                  <input type="seaRCH" placeholder={locale.SearchEntreis} className="search_entries" id="UserInput" onChange={(e) => this.handlseSerch(e)} />
                </div>

               </div>

                </div>
                
              </div>
            </div>

            {/* List */}
            {!Loader ? (
              <Wrapper>
                <div className={`col-12 m-0 py-2 ${EntriesData?.length > 0 ? "entriesmaingrind" : ""}`}>
                  {EntriesData && EntriesData?.length > 0 ? (
                    EntriesData?.map((data, index) => (
                      <Wrapper>
                        <div className="Entries_plp" key={index} style={{ cursor: "pointer" }} onClick={() => this.handleDetailsPage(data)}>
                          <div className="">
                            <div className="product_img">
                              <img src={data?.product?.images?.medium} className="prod_entries_img" alt=""/>

                              {data?.raffleStatus == 1 && (
                                <Wrapper>
                                  <div className="entri-count">{this.CountDown(data?.drawDateTimeStemp)}</div>
                                </Wrapper>
                              )}
                              {data?.raffleStatus == 2 && (
                                <Wrapper>
                                  <div className="loose">
                                    <span>{locale.NoWinner}</span>
                                  </div>
                                </Wrapper>
                              )}
                              {data?.raffleStatus == 3 && (
                                <Wrapper>
                                  <div className="win">
                                    <span>{locale.Winner}</span>
                                  </div>
                                </Wrapper>
                              )}
                            </div>
                            <Wrapper>
                              <div className="product_WEB_back">
                              <div className="pt-1">
                                <div className="product_Det w-100">
                                  <p className="m-0 pl-4">{data?.product?.name}</p>
                                </div>
                              </div>
                              </div>
                              <div className="entries_stepper">{this.stapperUI(this.getStepperData(data))}</div>
                            </Wrapper>
                          </div>
                        </div>
                      </Wrapper>
                    ))
                  ) : (
                    <Empty image={EMPTY_ENTRIES} message={locale.NoEntreis} />
                  )}
                </div>
              </Wrapper>
            ) : (
              <Wrapper>
                <div className="col-12 m-0 pt-3">
                  <ShimmerPostList col={3} row={2} gap={30} />
                </div>
              </Wrapper>
            )}
          </div>
        )}
        

        {/* Drawer For Details */}
        
        <MainDrawer open={this.state.DetailsDrawer} onClick={this.openDetailsDrawer} anchor="right">
          <MyEntriesDetails isMobile={true} onClose={this.closeDetailsDrawer} />
        </MainDrawer>

        {this.state.showScrollTop && (
          <button
            className="scrollTopBtn"
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          >
            ↑
          </button>
        )}
        <style>
          {`
          .mbl_imageSection {
            position: relative;;
          }
          .Mbl_loose {
            background: red;
            padding: 5px;
            width: 51%;
            color: #fff;
            font-family: ${FONT_FAMILY2};
            font-size: 11px;
            position: absolute;
            right: 0px;
            bottom: 10px;
            text-transform: uppercase;
          }
          .activeBox{
            border-radius: 4px 0px 0px 4px;
          }
          .closeBox{
            border-radius: 0px 4px 4px 0px;
          }
          .Mbl_win {
            background: #56A641;
            padding: 5px;
            width: 51%;
            color: #fff;
            font-family: ${FONT_FAMILY};
            font-size: 10px;
            position: absolute;
            right: 0px;
            bottom: 10px;
          }
          .Mbl_productName  p {
            font-family: ${FONT_FAMILY_LIGHT};
           

            font-size:16px;
            color:${BLACK_COLOR};
          }
          .Mbl_productName {
            background:${WHITE_COLOR};
          }
          .Mbl_img {
            width: 100%;
            margin: auto;
            display: block;
            object-fit: contain; 
          }
         
          .Mbl_active {
            font-family: ${FONT_FAMILY3_BOLD};
            font-size: 20px;
            color:#2F2F2F !important;
            border-bottom:2px solid #2F2F2F;
          }
          .Mbl_sub {
            padding: 10px;
            font-family: ${FONT_FAMILY3_BOLD};
            font-size: 20px;
            color:#BE9E09;
          }
          .Mbl_drawon {
            font-family:${FONT_FAMILY_LIGHT};
            color:#2F2F2F;
          }
          .Mbl_btn {
            background: ${THEME_COLOR};
            position: sticky;
            top: 52px;
            z-index: 999;

           
          }
          .entries_mobile {
            padding-top:60px; 
            background:#F7F8FF;
          }
           .product_img {
            background:${WHITE_COLOR};
            position: relative;
            width: 100%;
            height: 14.725vw;
        }
        .Loader {
            height: 30vw;
            display: flex;
            justify-content: center;
            align-items: center;
        }
        .loose {
          background: red;
          padding: 5px;
          /* text-align: center; */
          width: 51%;
          color: #fff;
          font-family: ${FONT_FAMILY};
          font-size: 10px;
          position: absolute;
          top: 0px;
        }
        .win {
          background: #56A641;
          padding: 5px;
          /* text-align: center; */
          width: 51%;
          color: #fff;
          font-family: ${FONT_FAMILY};
          font-size: 10px;
          position: absolute;
          top: 0px; 
        }
        .headingmain {
          font-family:${FONT_FAMILY2};
          font-size:20px;
        }
        
        
        .prod_entries_img {
            height: 100%;
            width: 100%;
            object-fit: contain;
        }
        .Linktag {
            cursor:pointer;
        }
        .back {
            background: #F6CB02;
        }
        
        .product_Det p {
            font-size:16px;
            font-family: ${FONT_FAMILY_LIGHT};
        }
        .product_WEB_back {
          background:${WHITE_COLOR};
      }
        .my_entries {
          // padding: 10px 10px 0px !important;
          // background:#f7f8fe;
        }
        
        .entriesmaingrind{
              background:#f7f8fe;
            display: grid;
            grid-template-columns:33.33% 33.33% 33.33%;
            background:#f7f8fe;
        }
        .Entries_plp {
          padding:10px 10px;
        }
        .entri-count {
            position: absolute;
            bottom: 0px;
            width: 100%;
            right: 0;
        }
          .openclose  {
            cursor: pointer;
            border-radius: 3px;
            align-items: center
          }
          .Activeopen {
            text-align: center;
            background: #F6CB02;
            color: #2F2F2F;
            font-size: 14px;
            border: 1px solid #F6CB02;
          }
          .Activelose {
            text-align: center;
            background: #F6CB02;
            color: #2F2F2F;
            font-size: 14px;
            border: 1px solid #F6CB02;
          }
          .normalopne {
            text-align: center;
            background: #f4efef;
            color: #B6B8CC;
            font-size: 14px;
            background:#FFF;
          }
          .normalclose {
            text-align: center;
            background: #f4efef;
            color: #B6B8CC;
            background: #FFF;
            font-size: 14px;
            border: 1px solid #B6B8CC;
          }
          .search_icon {
            width: 1.317vw;
            height: 0.987vw;
            opacity: 0.7;
          }
          .search_entries {
            background: white;
            height: 2.304vw;
            border: none;
            width: 100%;
            font-size: 0.79vw;
          }
          .searchinputBox {
            border: 1px solid rgb(187, 187, 187);
            border-radius: 4px;
            align-items: center;
          }
          .scrollTopBtn {
            position: fixed;
            bottom: 30px;
            right: 30px;
            width: 45px;
            height: 45px;
            border-radius: 50%;
            background: #f6cb02;
            color: #222;
            border: none;
            font-size: 22px;
            cursor: pointer;
            box-shadow: 0 4px 8px rgba(0,0,0,0.25);
            z-index: 9999;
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
    entriesReduxData: state.entriesData,
    Loader: state.entriesDataLoader,
  };
};
export default connect(mapStateToProps)(MyEntriesList);
