import React from "react";
import _JSXStyle from "styled-jsx/style";
import CloseIcon from "@material-ui/icons/Close";
import { RIGHTARROW, WHITE_COLOR } from "../../lib/config";
import Image from "../../components/image/image";
const MoreAnswer = (props) => {
    return (
        <div>
            {props.isMobile ? <>

                <div className="" style={{ width: "100vw" }}>
                    <div className="sticky-filter-header bg-white border-bottom">
                        <div className="row filterContainer align-items-center pr-0 mx-0">
                            <div className="col-3 pl-0 text-left">
                                <a>
                                    <Image
                                        src={RIGHTARROW}
                                        onClick={props.onClose}
                                        className="filterIcons"
                                        priority
                                    />
                                </a>
                            </div>
                            <div className="col-5 text-center pr-0">
                                <h5 className="title_bar m-0">All {props.SelectedQuetion?.answer?.length || 0} Answers</h5>
                            </div>
                           
                        </div>
                    </div>
                    <div className="">
                        <div className="d-flex question_main border-bottom">
                            <div className="">
                                Q:
                            </div>
                            <div className="question_css pl-2">
                                {props.SelectedQuetion.question}
                            </div>
                        </div>
                        <div className="pb-3">
                            {props.SelectedQuetion.answer && props.SelectedQuetion.answer.length > 0 ?
                                props.SelectedQuetion.answer.map((items, subindex) => {
                                    return (
                                        <>
                                            <div className="border-bottom" style={{ padding: "20px" }}>
                                                <div className="Answer_module d-flex">
                                                    <div className="" style={{ fontSize: "14px", fontWeight: "600" }}>
                                                        A
                                                    </div>
                                                    <div className="pl-2" style={{ fontSize: "13px" }}>
                                                        {items.answer}
                                                    </div>

                                                </div>

                                                <div className=" pl-3" style={{ color: "#999" }}>
                                                    <div className="pr-5">
                                                        Answered {props.getRelativeTime(items.postedOn)}  by {items.userName}
                                                    </div>

                                                    <div className="d-flex pt-2">
                                                        {props.handleAbuseModule(items)}
                                                        <div className="px-3">
                                                            {props.handleLikeModule(items)} ({items.upVoteCount || 0})
                                                        </div>
                                                        <div className="">
                                                            {props.handleDislikeModule(items)} ({items.downVoteCount})
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>


                                        </>

                                    )
                                }) : <div className="Answer_module d-flex">
                                    <div className="" style={{ fontSize: "14px", fontWeight: "600" }}>
                                        A
                                    </div>
                                    <div className="pl-2" style={{ fontSize: "13px" }}>
                                        No Answers Found
                                    </div>

                                </div>}


                        </div>
                    </div>
                </div>
            </>
                :
                <>
                    <div className="close_btnproduct">
                        <CloseIcon
                            style={{ color: WHITE_COLOR, fontSize: "30px" }}
                            onClick={props.onClose}
                        />
                    </div>
                    <div className="" style={{ width: "60vw" }}>
                        <div className="">
                            <div className="d-flex question_main border-bottom">
                                <div className="">
                                    Q:
                                </div>
                                <div className="question_css pl-2">
                                    {props.SelectedQuetion.question}
                                </div>
                            </div>
                            <div className="pb-3">
                                {props.SelectedQuetion.answer && props.SelectedQuetion.answer.length > 0 ?
                                    props.SelectedQuetion.answer.map((items, subindex) => {
                                        return (

                                            <>
                                                <div className="border-bottom" style={{ padding: "20px" }}>
                                                    <div className="Answer_module d-flex">
                                                        <div className="" style={{ fontSize: "14px", fontWeight: "600" }}>
                                                            A
                                                        </div>
                                                        <div className="pl-2" style={{ fontSize: "13px" }}>
                                                            {items.answer}
                                                        </div>

                                                    </div>

                                                    <div className=" pl-3" style={{ color: "#999" }}>
                                                        <div className="pr-5">
                                                            Answered {props.getRelativeTime(items.postedOn)}  by {items.userName}
                                                        </div>

                                                        <div className="d-flex pt-2">
                                                            {props.handleAbuseModule(items)}
                                                            <div className="px-3">
                                                                {props.handleLikeModule(items)} ({items.upVoteCount || 0})
                                                            </div>
                                                            <div className="">
                                                                {props.handleDislikeModule(items)} ({items.downVoteCount})
                                                            </div>
                                                        </div>
                                                    </div>
                                                </div>


                                            </>

                                        )
                                    }) : <div className="Answer_module d-flex">
                                        <div className="" style={{ fontSize: "14px", fontWeight: "600" }}>
                                            A
                                        </div>
                                        <div className="pl-2" style={{ fontSize: "13px" }}>
                                            No Answers Found
                                        </div>

                                    </div>}


                            </div>
                        </div>
                    </div>
                </>
            }
            <style jsx>
                {`
                 :global(.filterIcons) {
                    height: 14px;
                    margin: 0 8px;
                  }
                    :global(.MuiDialog-paperWidthSm) {
                        max-width: inherit !important;
                        overflow-y: inherit !important;
                    }
                    .question_css{
                        display: -webkit-box;
                        -webkit-line-clamp: 1;
                        -webkit-box-orient: vertical;
                        overflow: hidden;
                    
                    }
                    .title_bar{
                        font-size: 18px;
                        //font-weight: 700;
                    }
                    .sticky-filter-header {
                        position: sticky;
                        padding: 20px 10px;
                        top: 0;
                        z-index: 99;
                        margin-bottom: 1px;
                      }
                    .question_main{
                        font-size: 16px;
                        //font-weight: 600;
                        padding: 20px;
                    }
                    .close_btnproduct {
                        position: absolute;
                        right: -40px;
                        z-index: 9999;
                        cursor: pointer;
                        top: -5px;
                      }
                `}
            </style>
        </div>
    )
}
export default MoreAnswer;