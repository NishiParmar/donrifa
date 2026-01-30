import React, { useState } from "react";
import _JSXStyle from "styled-jsx/style";
import dynamic from "next/dynamic";
import { Ecom_NewSearch, GREY_VARIANT_4, NOTHUMBUP, NOTHUMBUP_THEME, CROSS, THEME_COLOR, THUMBUP, THUMBUP_GREY, WHITE_COLOR, FONT_FAMILY, BLACK_COLOR, Clanpro_NarrBook, Search_Icon_Gray, FONT_FAMILY2 } from "../../lib/config"
import Wrapper from "../../hoc/wrapper";
import Router from "next/router";
import { setCookie } from "../../lib/session";
import SelectInput from "../../components/selectInput/selectInput";
import { connect } from "react-redux";
import NormalSelect from "../../components/selectInput/noramlSelect";
const SearchMobile = dynamic(() => import("./search_mobile"));
const MainDrawer = dynamic(() => import("../../components/Drawer/Drawer"),{ ssr: false });
const BottomDrawer = dynamic(() => import("../../components/Drawer/bottom-drawer"),{ ssr: false });
const SortFilter = dynamic(() => import("./sortFilter"),{ ssr: false });
const Model = dynamic(() => import("../../components/model/model"),{ ssr: false });
const MoreAnswer = dynamic(() => import("./more-answer"),{ ssr: false });
const MoreQA = dynamic(() => import("./more-qa"),{ ssr: false });
const QuestionDialogRaffles = dynamic(() => import("../../components/question-Answer/question-answer-raffles"),{ ssr: false });

const QuationAnswerRaffles = (props) => {
  const {locale,ProductData} = props;
  const shortingOption = [
    {
      value: 0,
      label: locale?.SortByMostAns
    },
    {
      value: 1,
      label: locale?.SortByMostReceQue
    },
    {
      value: 2,
      label: locale?.SortByMostReceAnswer
    },
    {
      value: 3,
      label: locale?.SortByOldestQue
    }
  ]
  const [report, setReport] = useState({})
  let TabLabels = ["Most Answers", "Most Recent Questions", "Most Recent Answers", "Oldest Questions"]
  const [show, setShow] = useState(false)
  const [OpenMore, setOpenMore] = useState(false)
  const [OpenMoreMobile, setOpenMoreMobile] = useState(false)
  const [SelectedQuetion, setSelectedQuetion] = useState("")
  const [OpenMoreModel, setOpenMoreModel] = useState(false)
  const [questionQrawer, setQuestionDrawer] = useState(false);
  const [sortState, setSortState] = useState({
    value: 1,
    isRendered: false,
  });
  let TabTitle = "Sort"

  const [isSort, setIsSort] = useState(false);
  const [moreless, setMoreless] = useState(false);
  const handleSortChange = (event) => {
    if (event.value != sortState.value) {
      setSortState({ value: event.value });
      props.handleTrigger(event.value + 1)
    }
  };

  const handleMobileSortChange = (value) => {
    if (value != sortState.value) {
      setSortState({ value: value });
      props.handleTrigger(value + 1)
    }
  };

  const handleShowMoreLess = () => {
    props.handleQuetions(true)
  }
  const handleShowLess = () => {
    props.handleShowLessModule()
  }
  const handleAbuseModule = (items) => {

    let AbuseTrueFalse = items && items.abuse && items.abuse.find((res) => res?.userId == props.userProfileData?._id)

    return (
      <div className="">
        {AbuseTrueFalse?.userId ? <div className="" style={{ color: THEME_COLOR, cursor: "pointer" }}  >
          Reported Abuse
        </div> : <div className="" style={{ cursor: "pointer" }} onClick={() => handleReportAb(items)} >
          Report Abuse
        </div>}

      </div>
    )
  }

  const handleLikeModule = (items) => {
    let LikeTrueFalse = items && items.upVotes && items.upVotes.find((res) => res?.userId == props.userProfileData?._id)
    return (
      <>
        {LikeTrueFalse?.userId ?
          <img src={THUMBUP} style={{ cursor: "pointer" }} alt="ThumUp" onClick={() => handleLikeDislike(0, items, 1)} />
          :
          <img src={THUMBUP_GREY} style={{ cursor: "pointer" }} alt="ThumUp" onClick={() => handleLikeDislike(0, items, 1)} />
        }
      </>
    )
  }
  const handleDislikeModule = (items) => {
    let DisLikeTrueFalse = items && items.downVote && items.downVote.find((res) => res?.userId == props.userProfileData?._id)

    return (
      <>
        {DisLikeTrueFalse?.userId ?
          <img src={NOTHUMBUP_THEME} style={{ cursor: "pointer" }} alt="ThumUp" />
          :
          <img src={NOTHUMBUP} style={{ cursor: "pointer" }} alt="ThumUp" onClick={() => handleLikeDislike(1, items, 0)} />

        }
      </>

    )
  }
  const redirectToAsk = () => {
    Router.push(`/ask-question?pid=${props.productid}&cpid=${props.cpid}`)
  }
  const redirectToQA = (item) => {
    let questionId = item?._id?.$oid
    setCookie("productQuestion", item.question)
    Router.push(`/answer-question?questionId=${questionId}`)
  }
  const handleLikeDislike = async (like, items, dislike) => {
    const productServices = await import('../../services/q-a')
    let payload = {
      vote: like,
      answerId: items.answerId.$oid
    }
    let patchPayload = {
      vote: dislike,
      answerId: items.answerId.$oid
    }
    productServices.likeDislikeProduct(payload).then((items) => {

      props.handleQuetions()
    }).catch(() => { })
    productServices.likeDislikeProductPatch(patchPayload).then((res) => {
      props.handleQuetions()
    }).catch(() => { })
  }

  const handleReportAb = async (items) => {
    const productServices = await import('../../services/q-a')
    let payload = {

      answerId: items.answerId.$oid
    }
    productServices.reportProductQuestionAnswer(payload).then((Reitems) => {

      // let reportedReviews = report;
      // reportedReviews[[items.answerId.$oid]] = true;
      // setReport(reportedReviews)
      props.handleQuetions()
    }).catch(() => {
      // let reportedReviews = report;
      // reportedReviews[[items.answerId.$oid]] = true;
      // setReport(reportedReviews)
    })
  }
  const handleSortContent = () => {
    return (
      <Wrapper>
        <div className="popularity_container">
          <div className="popularity_section">
            <div className="col-12 p-0">
              {TabLabels && TabLabels.length > 0
                ? TabLabels.map((label, index) => {
                  return (

                    <div
                      className="row px-2 py-1"
                      onClick={() => handleSortChange(index)}
                    >
                      <div className="col-12 p-0 px-2">
                        <div
                          className={`popularity_item_container ${sortState.value == index ? "activeSort" : ""
                            }`}
                        >
                          <div className="popularity_item">
                            <a>{label}</a>
                          </div>
                        </div>
                      </div>
                    </div>

                  );
                })
                : ""}
            </div>
          </div>
          <div class="tooltip__arrow"></div>
        </div>
      </Wrapper>
    );
  };

  const statusModule = () => {
    if (props.trigger == 2) {
      return <p className="m-0 most_recent pt-3"> {locale?.MostRecentQue} </p>
    } else if (props.trigger == 1) {
      return <p className="m-0 most_recent pt-3"> {locale?.MostAns} </p>
    } else if (props.trigger == 3) {
      return <p className="m-0 most_recent pt-3"> {locale?.MostRecentAns} </p>
    } else {
      return <p className="m-0 most_recent pt-3">{locale?.OldestQue} </p>
    }
  }
  const handleSearch = () => {
    setSearch(!Search)
  }
  const handleSort = () => {
    setSort(!Sort)
  }
  const viewMore = () => {
    setShow(!show)
  }
  const handleOpenMoreAnswer = (item) => {
    setOpenMore(true)
    setSelectedQuetion(item)
  }
  const handleCloseAnswer = () => {
    setOpenMore(false)
  }
  const handleOpenMoreAnswerMobile = (item) => {
    props.handleOpenCloseModule()
    setOpenMoreMobile(true)
    setSelectedQuetion(item)
  }
  const handleCloseMoreAnswerMobile = () => {
    props.handleOpenCloseModule()
    setOpenMoreMobile(false)
  }

  const handleopenMoreQ = () => {
    setOpenMoreModel(!OpenMoreModel)
    props.handleOpenCloseModule()
  }
  const ClosehandleopenMoreQ = () => {
    setOpenMoreModel(false)
    props.handleOpenCloseModule()
  }
  const getRelativeTime = (pastTm) => {
    // const pastTm = 1646109670
    const currentTm = new Date().getTime() / 1000
    const sec = currentTm - pastTm
    const min = sec / 60
    const hr = min / 60
    const days = hr / 24
    const year = days / 365
    let relativeTime = ""
    if (sec < 60) {
      relativeTime = `${Math.round(sec)} seconds ago`
    } else if (min < 60) {
      relativeTime = `${Math.round(min)} minutes ago`
    } else if (hr < 24) {
      relativeTime = `${Math.round(hr)} hours ago`
    } else if (days < 365) {
      relativeTime = `${Math.round(days)} days ago`
    } else {
      relativeTime = `${Math.round(year)} years ago`
    }
    return relativeTime
  }

  const handleQuestionDrawer = () => {
    setQuestionDrawer(!questionQrawer);
  }
  return (
    <>
      {props.isMobile ?
        <>
          <div className="col-12 px-md-0 pt-3">
            <div className="d-flex justify-content-between align-items-center ">
              <div className="questionanswer">
                <h6 className="">{locale?.QuestionAndAns} ({props.penCount || 0})</h6>

              </div>
              <div className="d-flex">
                <div className="search_style">
                  <img src={Ecom_NewSearch} width="14px" className="" alt="Search" onClick={() => props.handleSearch()} />
                </div>
                <div className="sort_style">
                  <p className="m-0" style={{ fontSize: "14px" }} onClick={() => props.handleSort()}> {locale?.sort}</p>
                </div>
              </div>
            </div>
            <p className="askQn pt-md-2 m-0" onClick={redirectToAsk}>{locale?.ASKQ}</p>
          </div>
          <div className="col-12">
            <div className="Quation_answer">
              {props.Quations && props.Quations.length > 0 ?
                statusModule()
                : ""}
              {props.Quations ?
                props.Quations.map((item, index) => {
                  if (index < 2) {
                    return (

                      <div className="main_ border-top pt-3">
                        <div className="pb-3">
                          <div className="Question  d-flex">
                            <div className="" style={{ fontSize: "14px", fontWeight: "600" }}>
                              Q
                            </div>
                            <div className="pl-2" style={{ fontSize: "13px", fontWeight: "500" }}>
                              <div className="position-relative">
                                <span
                                  className={show ? "recPrice" : "more_dec_mobile "}
                                  style={{ fontSize: "13px", fontWeight: "500" }}
                                >
                                  {item.question}
                                </span>
                                {item && item.question &&
                                  item.question.split("").length > 100 && (
                                    <div className="row col-12">
                                      <div className="col-6 text-left p-0">
                                        {show ? (
                                          <span
                                            className="viewMore"
                                            onClick={() =>
                                              viewMore(item.question)
                                            }
                                          >
                                            {locale?.ViewLess}
                                          </span>
                                        ) : (
                                          <span
                                            className="viewMore"
                                            onClick={() =>
                                              viewMore(item.question)
                                            }
                                          >
                                            {locale?.ViewMore}
                                          </span>
                                        )}
                                      </div>
                                    </div>
                                  )}
                              </div>
                            </div>

                          </div>
                          <div className="quation_time pl-3">
                            {locale?.Asked} {getRelativeTime(item.postedOn)} by {item.userName}
                          </div>
                        </div>
                        <div className="pb-3">
                          {item.answer && item.answer.length > 0 ?
                            <>
                              <div className="Answer_module d-flex">
                                <div className="" style={{ fontSize: "14px", fontWeight: "600" }}>
                                  A
                                </div>
                                <div className="pl-2" style={{ fontSize: "13px" }}>
                                  {item.answer[0].answer}
                                </div>

                              </div>

                              <div className=" pl-3" style={{ color: "#999" }}>
                                <div className="pr-5">
                                  {locale?.Answered} {getRelativeTime(item.answer[0].postedOn)}  by {item.answer[0].userName} {' '}
                                </div>

                                <div className="d-flex pt-2">
                                  {handleAbuseModule(item.answer[0])}
                                  <div className="px-3">
                                    {handleLikeModule(item.answer[0])} ({item.answer[0].upVoteCount || 0})
                                  </div>
                                  <div className="">
                                    {handleDislikeModule(item.answer[0])} ({item.answer[0].downVoteCount})
                                  </div>
                                </div>
                              </div>
                              {item.answer.length > 1 ?
                                <div className="more_anser pl-3 pt-2" onClick={() => handleOpenMoreAnswerMobile(item)}>
                                  {locale?.ReadMoreAns} <i className="fa fa-angle-down" />
                                </div>
                                : ""}
                            </> : <div className="Answer_module d-flex">
                              <div className="" style={{ fontSize: "14px", fontWeight: "600" }}>
                                A
                              </div>
                              <div className="pl-2" style={{ fontSize: "13px" }}>
                                {locale?.NoAnswerFound}
                              </div>

                            </div>}

                          {/* <div className="more_anser pl-3 pt-2">
                          1 more answers <i className="fa fa-angle-down" />
                        </div> */}
                          {/* <p className="askQn pl-3 pt-2" onClick={() => redirectToQA(item)}>Answer this question </p> */}
                        </div>
                      </div>

                    )
                  } else {
                    ""
                  }
                }) : ""}
            </div>
            {props.Quations && props.Quations.length >= 2 ? (
              <button className="show_more_less_mobile" onClick={handleopenMoreQ}>Show More Questions & Answers</button>
            ) : (
              ""
            )}
            {/* {props.penCount > 5 ?
              <div className="show_more_button">
                <button className="show_more_less" onClick={props.stopApi ? handleShowLess : handleShowMoreLess}>{props.stopApi ? "Show Less" : "Show more Questions & Answers"}</button>
              </div>
              : ""} */}
          </div>
        </>
        :
        <>
          <div className=" col-12 filters">
            <div className="row justify-content-between">
              <div className="col-6 pl-0">
                <h5 className="rating_header">{locale?.QuestionAndAns} ({props.penCount || 0})</h5>
                
              </div>
              <div className="d-flex justify-content-between pr-3" style={{ position: "relative", alignItems: "baseline" }} onChange={props.handleSearchFiter}>
                <div className="askQbutton mr-2 h-100 align-items-center d-flex" onClick={handleQuestionDrawer}>
                  <div className="pt-1 h-00">{locale?.ASKQ}</div>
                </div>
                <div className="searchbar_text position-relative h-100">
                  <input type="text" value={props.searchName} className="input_style h-100" placeholder={locale?.Search} />
                  {props.searchName ?
                    <div className="Cross_image clearEmail">
                      <img src={CROSS}
                        width="11px"
                        style={{
                          filter:
                            "invert(58%) sepia(47%) saturate(1%) hue-rotate(357deg) brightness(93%) contrast(101%)",
                        }}
                        onClick={props.handleCross}
                        alt=""
                      />
                    </div>
                    : ""}
                  <img src={Search_Icon_Gray} className="Search_icon" alt="Search" style={{ width: "0.922vw" }} />
                </div>

               
                <div className="filterList pl-3">
                  <NormalSelect
                    placeholder={locale?.SORT}
                    options={shortingOption}
                    className="w-100"
                    onChange={handleSortChange}
                    isSearchable={false}
                    name="filters"
                  // confirmInput={true}
                  // value={this.state.nationality}
                  />
                </div>
              </div>
            </div>

          </div>
          <div className="col-12">
            <div className="Quation_answer">
              {props.Quations && props.Quations.length > 0 ?
                statusModule()
                : ""}
              {props.Quations ?

                props.Quations.map((item, index) => {

                  return (

                    <div className="main_ border-top pt-3">
                      <div className="pb-3">
                        <div className="Question  d-flex">
                          <div className="" style={{ fontSize: "14px", fontWeight: "600" }}>
                            Q
                          </div>
                          <div className={`pl-2 `} style={{ fontSize: "13px", fontWeight: "500" }}>
                            <div className="position-relative">
                              <span
                                className={show ? "recPrice" : "more_dec "}
                                style={{ fontSize: "13px", fontWeight: "500" }}
                              >
                                {item.question}
                              </span>
                              {item && item.question &&
                                item.question.split("").length > 100 && (
                                  <div className="row col-12">
                                    <div className="col-6 text-left p-0">
                                      {show ? (
                                        <span
                                          className="viewMore"
                                          onClick={() =>
                                            viewMore(item.question)
                                          }
                                        >
                                          View less
                                        </span>
                                      ) : (
                                        <span
                                          className="viewMore"
                                          onClick={() =>
                                            viewMore(item.question)
                                          }
                                        >
                                          View more
                                        </span>
                                      )}
                                    </div>
                                  </div>
                                )}
                            </div>

                          </div>

                        </div>
                        <div className="quation_time pl-3">
                          Asked {getRelativeTime(item.postedOn)} by {item.userName}
                        </div>
                      </div>
                      <div className="pb-3">
                        {item.answer && item.answer.length > 0 ?
                          <>
                            <div className="Answer_module d-flex">
                              <div className="" style={{ fontSize: "14px", fontWeight: "600" }}>
                                A
                              </div>
                              <div className="pl-2" style={{ fontSize: "13px" }}>
                                {item.answer[0].answer}
                              </div>

                            </div>

                            <div className="quation_time pl-3">
                              <div className="pr-5">
                                Answered {getRelativeTime(item.answer[0].postedOn)}  by {item.answer[0].userName}
                              </div>
                              {handleAbuseModule(item.answer[0])}
                              <div className="d-flex">
                                <div className="px-3">
                                  {handleLikeModule(item.answer[0])} ({item.answer[0].upVoteCount || 0})
                                </div>
                                <div className="">
                                  {handleDislikeModule(item.answer[0])} ({item.answer[0].downVoteCount})
                                </div>
                              </div>
                            </div>
                            {item.answer.length > 1 ?
                              <div className="more_anser pl-3 pt-2" onClick={() => handleOpenMoreAnswer(item)}>
                                Read more answers <i className="fa fa-angle-down" />
                              </div>
                              : ""}
                          </> : <div className="Answer_module d-flex">
                            <div className="" style={{ fontSize: "14px", fontWeight: "600" }}>
                              A
                            </div>
                            <div className="pl-2" style={{ fontSize: "13px" }}>
                              No Answers Found
                            </div>

                          </div>}

                        {/* <div className="more_anser pl-3 pt-2">
                        1 more answers <i className="fa fa-angle-down" />
                      </div> */}
                        {/* <p className="askQn pl-3 pt-2" onClick={() => redirectToQA(item)}>Answer this question </p> */}
                      </div>
                    </div>

                  )
                }) : ""}
            </div>
            {props.penCount > 6 ?
              <div className="show_more_button">
                <button className="show_more_less" onClick={props.stopApi ? handleShowLess : handleShowMoreLess}>{props.stopApi ? "Show Less" : "Show more Questions & Answers"}</button>
              </div>
              : ""}
          </div>
        </>
      }
      {OpenMoreMobile &&
        <MainDrawer
          open={OpenMoreMobile}
          onClose={handleCloseMoreAnswerMobile}
        >
          <MoreAnswer
            SelectedQuetion={SelectedQuetion}
            getRelativeTime={getRelativeTime}
            handleAbuseModule={handleAbuseModule}
            handleLikeModule={handleLikeModule}
            handleDislikeModule={handleDislikeModule}
            onClose={handleCloseMoreAnswerMobile}
            isMobile={true}
          />
        </MainDrawer>}
      {OpenMoreModel &&
        <MainDrawer
          open={OpenMoreModel}
          onClose={ClosehandleopenMoreQ}
        >
          <MoreQA
            onClose={ClosehandleopenMoreQ}
            Quations={props.Quations}
            getRelativeTime={getRelativeTime}
            handleAbuseModule={handleAbuseModule}
            handleLikeModule={handleLikeModule}
            handleDislikeModule={handleDislikeModule}
            handleShowLess={handleShowLess}
            handleShowMoreLess={handleShowMoreLess}
            penCount={props.penCount}
            stopApi={props.stopApi}
            searchName={props.searchName}
            handleSearchFiter={props.handleSearchFiter}
            handleSearch={props.handleSearch}
            statusModule={statusModule}
            handleSort={props.handleSort}
          />
        </MainDrawer>}
      {OpenMore &&
        <Model open={OpenMore}>
          <MoreAnswer
            SelectedQuetion={SelectedQuetion}
            getRelativeTime={getRelativeTime}
            handleAbuseModule={handleAbuseModule}
            handleLikeModule={handleLikeModule}
            handleDislikeModule={handleDislikeModule}
            onClose={handleCloseAnswer}
          />
        </Model>}

      {props.searchFilter &&
        <MainDrawer
          open={props.searchFilter}
          onClose={props.handleSearch}
        >
          <SearchMobile
            onClose={props.handleSearch}
            Quations={props.Quations}
            getRelativeTime={getRelativeTime}
            handleAbuseModule={handleAbuseModule}
            handleLikeModule={handleLikeModule}
            handleDislikeModule={handleDislikeModule}
            handleShowLess={handleShowLess}
            handleShowMoreLess={handleShowMoreLess}
            penCount={props.penCount}
            stopApi={props.stopApi}
            searchName={props.searchName}
            handleSearchFiter={props.handleSearchFiter}
            handleSearch={props.handleSearch}
            handleCross={props.handleCross}
          />
        </MainDrawer>}

        {
      questionQrawer && 
        <Model onClose={handleQuestionDrawer}
        open ={questionQrawer}>
          <QuestionDialogRaffles
            isMobileView = {props.isMobile}
            onClose={handleQuestionDrawer}
            productcpid={props.cpid}
            productId={props.productid}
            ProductData={ProductData}
            locale={locale}
          />
        </Model>
      }

      {props.SortFilter &&
        <BottomDrawer open={props.SortFilter} onClose={props.handleSort}>
          <SortFilter
            onClose={props.handleSort}
            handleSortChange={handleMobileSortChange}
            sortState={sortState} />
        </BottomDrawer>}
      <style jsx>
        {`
                .recPrice{
                  word-break: break-all;
                } 
                .questionanswer {
                  font-family: ${FONT_FAMILY2};
                  font-size: 18px !important;
                  color: #000000;
                  margin: 0;
                  text-transform: capitalize;
                }
                .questionanswer h6 {
                  font-family: ${FONT_FAMILY2};
                  font-size: 18px !important;
                  color: #000000;
                  margin: 0;
                  text-transform: capitalize;
                }
               
                .searchbar_text ::placeholder{
                  color:#C9CBDD;
                }
                .searchbar_text{
                  border-radius: 4px;
                  border: 1px solid #C9CBDD;
                  z-index: 3;
                }
                .show_more_button{
                    display: flex;
                    justify-content: center;
                }
                .show_more_less{
                    border: 1px solid ${THEME_COLOR};
                    background: white;
                    color: ${THEME_COLOR};
                    padding: 10px 15px;
                    border-radius: 25px;
                    min-width: 200px;
                }
                .filterList{
                  min-width: 114px;
                }
                .show_more_less_mobile{
                  border: 1px solid rgb(255 255 255);
                  background: white;
                  color: ${THEME_COLOR};
                  text-transform: uppercase;
                  font-family:${FONT_FAMILY2};
                  padding: 3px 0px;
                  border-radius: 25px;
                }
                .clearEmail{
                  position: absolute;
                  right: 10px;
                  bottom: 8px;
                  cursor: pointer;
                }
                .more_anser{
                    cursor: pointer;
                }
                .quation_time{
                    color:#999;
                    display: flex;
                    padding-top: 4px;
                }
                
                :global(.most_recent){
                    font-size: 15px;
                    font-family:${FONT_FAMILY2};
                    text-transform: uppercase;
                    padding-bottom: 15px;
                }
             .rating_header{
                font-size: 1.317vw;
             }
             .filters_mobile{
              margin: 5px 15px 0px;
             }
             .askQn{
                 color:${THEME_COLOR};
                 cursor: pointer;
                 font-size :${props.isMobile ? "12px" : "0.79vw"} ;
                 text-transform: uppercase;
                 font-family:${FONT_FAMILY2};
             }
             .askQbutton {
              background: ${THEME_COLOR};
              cursor: pointer;
              border: 1px solid #F6CD46;
              color: #2F2F2F;
              font-size:10px;
              border-radius: 4px;
              text-transform: uppercase;
              padding: 7px 10px;
             }
             .more_dec {
              font-size: 12px;
              display: -webkit-box;
              -webkit-line-clamp: 1;
              -webkit-box-orient: vertical;
              overflow: hidden;
              word-break: break-all;
            }
            .more_dec_mobile{
              font-size: 12px;
              display: -webkit-box;
              -webkit-line-clamp: 3;
              -webkit-box-orient: vertical;
              overflow: hidden;
            }
            .viewMore {
              text-transform: uppercase;
              font-family:${FONT_FAMILY2};
              color: ${THEME_COLOR};
              background: none !important;
              cursor: pointer;
              padding-left: 0 !important;
            }
  
            .viewMore:active {
              background: transparent !important;
              color: #541871 !important;
            }
             .input_style{
                border: none;
                background: transparent;
                padding: 6px 0px 6px 35px;
                font-family: ${Clanpro_NarrBook}
             }
             @media only screen and (max-width: 900px) and (orientation: landscape) {
              .clearEmail{
                position: absolute;
                right: 10px;
                bottom: 07vh!important;
                cursor: pointer;
              }
            }
  
             .Search_icon{
              position: absolute;
              top: 11px;
              left: 9px;
             }
             :global(.filters) {
                padding: 5px 15px 0;
               
              }
      
              :global(.filters h5) {
                font-size: 0.856vw;
                margin-bottom: 0px;
                text-transform: uppercase !important;
              }
      
              .change_view img {
                cursor: pointer;
              }
      
              :global(.activeSort) {
            
                color: ${THEME_COLOR} !important;
              }
              :global(.colorFrame) {
                border: 1px solid #E0E2E5;
                border-radius: 50px;
              }
              :global(.checkBoxClass) {
                width: 100%;
                position: absolute;
                height: 100%;
                opacity: 0;
              }
              :global(.colorLableCss) {
                text-transform: capitalize;
              }
              :global(.link) {
                cursor: pointer;
              }
      
              // :global(.container) {
              //   margin: 0;
              // }
      
              :global(.filter_container) {
                position: relative;
              }
      
              :global(.product_count) {
                font-family: ${FONT_FAMILY};
              }
              :global(.btagName) {
                font-size: 15px;
                font-weight: 400;
              }
              :global(.brandRenderCss) {
                max-height: 360px;
                overflow-x: scroll;
              }
              :global(.fontW){
                font-size: 14px;
                //font-weight: 600;
              }
              :global(.brandRenderCss::-webkit-scrollbar) {
                height: 7px;
              }
              :global(.brandRenderCss::-webkit-scrollbar-thumb) {
                border-radius: 50px;
                background: ${THEME_COLOR};
              }
              :global(.noDataFound) {
                width: 22vw;
                height: 30vh;
              }
              :global(.noDataFound p) {
                margin: 0;
                font-size: 15px;
                padding: 10px 0;
              }
              :global(.tooltip_footer) {
                position: absolute;
                bottom: 0;
                right: 0;
                padding: 3px 0px;
                font-size: 11px;
                // font-weight: 500;
                background: ${GREY_VARIANT_4};
              }
      
              :global(.tooltip_close) {
                position: relative;
              }
      
              :global(.tooltip_close a:hover) {
                cursor: pointer;
              }
      
              :global(.price_container) {
                height: auto;
                width: 320px;
                position: absolute;
                top: 0;
                left: 0;
                z-index: 3;
                background: white;
                margin-top: -10px;
                box-shadow: 0 0 5px 0 rgba(0, 0, 0, 0.4);
              }
      
              :global(.price_section) {
                padding: 20px 8px 20px 10px;
              }
      
              :global(.filter_content_container) {
                height: auto;
                position: absolute;
                top: 0;
                left: -10%;
                z-index: 3;
                margin-top: -10px;
                background: white;
                box-shadow: 0 0 5px 0 rgba(0, 0, 0, 0.4);
              }
      
              :global(.filter_content_section) {
                padding: 12px 12px 0px 12px;
              }
              :global(.verticalScroll) {
                padding: 5px 12px 0px 12px;
                max-height: 360px;
                overflow-y: scroll;
                overflow-x: clip;
              }
              :global(.verticalScroll::-webkit-scrollbar-thumb) {
                background: ${THEME_COLOR};
              }
              :global(.filter_item_container) {
                display: flex;
                justify-content: center;
                align-items: center;
                padding: 4px;
                // border: 1px solid ${GREY_VARIANT_4};
                z-index: 5;
              }
             .search_style{
              background: #F7F8FF;
              height: 30px;
              width: 30px;
              display: flex;
              justify-content: center;
              border-radius: 24px;
          
             }
             .sort_style{
              background: #F7F8FF;
              height: 30px;
              width: 64px;
              display: flex;
              justify-content: center;
              border-radius: 24px;
              align-items: center;
              margin-left: 8px;
             }
              :global(.filter_item_title) {
                // font-weight: 500;
              }
      
              :global(.filter_item_title:hover) {
                cursor: pointer;
              }
      
              :global(.checkbox_container) {
                display: flex;
                align-items: center;
                justify-content: between;
              }
              :global(.search_brandicon) {
                position: absolute;
                left: 11px;
                top: 12px;
                width: 15px;
            
              }
              :global(.checkbox_container input) {
                width: 15px;
                height: 15px;
              }
      
              :global(.title) {
                font-size: 11px !important;
                display: -webkit-box;
                -webkit-line-clamp: 1;
                -webkit-box-orient: vertical;
                overflow: hidden;
                text-overflow: ellipsis;
              }
      
              :global(.tooltip__arrow::after) {
                content: "";
                position: absolute;
                width: 0;
                height: 0;
                top: 0;
                left: 5%;
                box-sizing: border-box;
                border: 6px solid white;
                border-color: white white transparent transparent;
                transform-origin: 0 0;
                transform: rotate(-45deg);
                box-shadow: 1px -1px 1px 0 rgba(0, 0, 0, 0.4);
              }
      
              :global(.filter_item) {
                width: fit-content;
                font-size: 13px;
                cursor: pointer;
                position :relative;
              }
      
              :global(.filter_list) {
                display: flex;
                align-items: center;
                justify-content: between;
                padding: 5px 2px 6px 2px;
                cursor: pointer;
                // border-bottom: 1px solid ${GREY_VARIANT_4};
              }
      
              :global(.active_filter) {
                cursor: pointer;
                padding: 5px 2px 6px 2px;
                border-bottom: 2px solid ${THEME_COLOR};
              }
      
              :global(.popularity_filter_list) {
                // border-bottom: 1px solid ${GREY_VARIANT_4};
                padding: 5px 2px 6px 2px;
                width: 14.3vw;
              }
      
              :global(.active_popularity_filter) {
                border-bottom: 2px solid ${THEME_COLOR};
                padding: 5px 2px 6px 2px;
                width: 14.3vw;
              }
      
              :global(.popularity_container) {
                height: auto;
                width: 200px;
                position: absolute;
                top: 0;
                left: 15%;
                z-index: 3;
                margin-top: -10px;
                background: white;
                box-shadow: 0 0 5px 0 rgba(0, 0, 0, 0.4);
              }
      
              :global(.popularity_section) {
                padding: 10px 12px;
              }
      
              :global(.popularity_item_container) {
                display: flex;
                justify-content: center;
                align-items: center;
                padding: 6px 4px;
                border-radius: 33px;
              }
      
              :global(.brand_search input) {
                background: ${WHITE_COLOR};
                
                border: 1px solid #555;
                height: 39px;
                width: 100%;
                padding: 0px 10px 0px 30px;
                border-radius: 25px;
              }
              :global(.MuiPopover-paper){
                overflow: initial !important;
                outline: 0;
                position: absolute;
                max-width: calc(100% - 32px);
                min-width: 16px;
                max-height: calc(100% - 32px);
                min-height: 16px;
              }
              :global(.brand_search:focus) {
                outline: none;
              }
              :global(.popularity_item_container:hover) {
                cursor: pointer;
              }
      
              :global(.popularity_item) {
                // font-weight: 500;
              }
             `}
      </style>
    </>
  )
}
const mapStateToProps = (state) => {
  return {
    locale: state.locale,
   
  };
};
export default connect(mapStateToProps, null)(QuationAnswerRaffles);
