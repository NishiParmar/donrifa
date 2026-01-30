import React, { useState } from "react"
import _JSXStyle from "styled-jsx/style";
import MainDrawer from "../../components/Drawer/Drawer";
import MoreAnswer from "./more-answer"
import { BebasNeue_REGULAR, CROSS, Ecom_NewSearch, EMPTY_SEARCH, FONT_FAMILY2, FONT_FAMILY3_BOLD, RIGHTARROW, THEME_COLOR, WHITE_COLOR } from "../../lib/config";
const SearchMobile = (props) => {
    const [OpenMoreMobile, setOpenMoreMobile] = useState(false)
    const [SelectedQuetion, setSelectedQuetion] = useState("")
    const [show, setShow] = useState(false)
    const handleOpenMoreAnswerMobile = (item) => {

        setOpenMoreMobile(true)
        setSelectedQuetion(item)
    }
    const handleCloseMoreAnswerMobile = () => {

        setOpenMoreMobile(false)
    }
    const viewMore = () => {
        setShow(!show)
    }
    return (
        <>
            <div className="quation_module ">
                <div className="col-12 py-3 sticky_header">
                    <div className="row align-items-center">
                        <div className="col-3 text-left">
                            <a >
                                <img
                                    src={RIGHTARROW}
                                    width={"18px"}
                                    onClick={props.handleSearch}
                                    alt=""
                                />
                            </a>
                        </div>
                        <div className="col-6 p-0 text-center">
                            <h6 className="m-0 headerText">Questions & Answers</h6>
                            {/* <input className="input_fillerd" /> */}
                        </div>
                        <div className="col-3"></div>
                    </div>
                </div>
                <div className="col-12" style={{ position: "relative", marginTop: "20px" }}>
                    <div className="position-relative">
                        <input className="input_fillerd" value={props.searchName} placeholder="Search" onChange={props.handleSearchFiter} />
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
                    </div>
                    <img src={Ecom_NewSearch} width="14px" className="Search_icon" alt="Search" />
                </div>
                <div className="col-12 pt-3">
                    <div className="Quation_answer">

                        {props.Quations ?

                            props.Quations.map((item, index) => {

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
                                                Asked {props.getRelativeTime(item.postedOn)} by {item.userName}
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
                                                            Answered {props.getRelativeTime(item.answer[0].postedOn)}  by {item.answer[0].userName}
                                                        </div>

                                                        <div className="d-flex pt-2">
                                                            {props.handleAbuseModule(item.answer[0])}
                                                            <div className="px-3">
                                                                {props.handleLikeModule(item.answer[0])} ({item.answer[0].upVoteCount || 0})
                                                            </div>
                                                            <div className="">
                                                                {props.handleDislikeModule(item.answer[0])} ({item.answer[0].downVoteCount})
                                                            </div>
                                                        </div>
                                                    </div>
                                                    {item.answer.length > 1 ?
                                                        <div className="more_anser pl-3 pt-2" onClick={() => handleOpenMoreAnswerMobile(item)}>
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
                                        </div>
                                    </div>

                                )
                            }) : ""}
                    </div>
                    {props.penCount > 5 ?
                        <div className="show_more_button">
                            <button className="show_more_less" onClick={props.stopApi ? props.handleShowLess : props.handleShowMoreLess}>{props.stopApi ? "Show Less" : "Show more Questions & Answers"}</button>
                        </div>
                        : props.penCount === 0 && <div className="empty_search">
                            <img src={EMPTY_SEARCH} width="200px" alt=""/>
                        </div>}
                </div>
            </div>
            <MainDrawer
                open={OpenMoreMobile}
                onClose={handleCloseMoreAnswerMobile}
            >
                <MoreAnswer
                    SelectedQuetion={SelectedQuetion}
                    getRelativeTime={props.getRelativeTime}
                    handleAbuseModule={props.handleAbuseModule}
                    handleLikeModule={props.handleLikeModule}
                    handleDislikeModule={props.handleDislikeModule}
                    onClose={handleCloseMoreAnswerMobile}
                    isMobile={true}
                />
            </MainDrawer>
            <style jsx>
                {`
                .Search_icon{
                    position: absolute;
    top: 11px;
    left: 27px;
                }
                .show_more_button{
                    display: flex;
    justify-content: center;
    margin-bottom: 20px;
                }
                .show_more_less{
                    border: 1px solid ${THEME_COLOR};
    background: white;
    color: ${THEME_COLOR};
    padding: 10px 15px;
    border-radius: 25px;
    min-width: 200px;
                }
                .empty_search{
                    width: 100%;
                    height: 80vh;
                    display: flex;
                    justify-content: center;
                    align-items: center;
                }
                .more_dec_mobile{
                    font-size: 12px;
                    display: -webkit-box;
                    -webkit-line-clamp: 3;
                    -webkit-box-orient: vertical;
                    overflow: hidden;
                  }
                  .clearEmail{
                    position: absolute;
                    right: 10px;
                    bottom: 8px;
                    cursor: pointer;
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
                .quation_time{
                    color:#999;
                    display: flex;
                }
                .headerText{
                    font-family: ${FONT_FAMILY3_BOLD};
                    color:#2F2F2F;
                    font-size: 18px;
                }
                .quation_module{
                    width: 100vw;
                }
                .input_fillerd{
                    height: 35px;
                    background: #F7F8FF;
                    border: none;
                    border-radius: 4px;
                    width: 100%;
                    padding: 0px 33px;
                }
                 .sticky_header {
                    position: sticky;
                    top: 0;
                    z-index: 99;
                    background: ${WHITE_COLOR};
                    box-shadow: rgba(0, 0, 0, 0.05) 0px 4px 2px;
                  }
                `}
            </style>
        </>
    )
}
export default SearchMobile;