import Image from "next/image";
import React from "react";
import Wrapper from "../../hoc/wrapper";

import { blurDataURLCreator } from "../../lib/cloudfrontImage";
import { BLACK_COLOR, FONT_FAMILY2, FONT_FAMILY3_REGULAR, FONT_FAMILY_NEWS, saleTime, THEME_COLOR } from "../../lib/config";
import Router from "next/router";
import { connect } from "react-redux";

const Right_banner =(props) => {
const {
    cellType,
    isMobile,
    data,
    locale
    } = props;
return (
    <Wrapper>
        <div>
            {data?.map((item,index)=>
                <Wrapper key={index}>
                    <div  className={"col-11 sale_title_container"}>
                        <div className={isMobile ? " " : ""}>
                            <div className={"col-12 pt-0 pb-0 px-0 sale_title_container w309"}>
                                <div className="row m-0 sale_items">
                                    <div className="col-6 px-5">
                                        <div className="p-5 leftcontaine">
                                            <div className="text-center col-auto mx-auto righttext">
                                                <span>{item?.smallHeader}</span>
                                                <h2 className="py-3">{item.header}</h2>
                                                {/* {item?.Dec.map((details, index) => (
                                                    <p key={index}>{details}</p>                     
                                                ))} */}

                                                {item && item?.Dec ? 
                                                <div style={{fontSize: ".822vw"}}
                                                    dangerouslySetInnerHTML={{ __html: item?.Dec }}
                                                />
                                                : '-'}
                                            </div>
                                            { 
                                                item?.button ? (
                                                    <div className="bannerButton"
                                                    // onClick={() => handleEcomClick(data)}
                                                    onClick={()=>Router.push("/winners")}
                                                    >
                                                       <button className="bannerbuttonnew">{locale?.SeeWinners}</button> 
                                                    </div>
                                                ) :""
                                            }
                                           
                                        </div>
                                    </div>
                                    <div className="col-6 pr-1" style={{ aspectRatio: '858/769'}}>
                                        <Image
                                        unoptimized
                                            src={item.image
                                            }
                                            layout="fill"
                                            placeholder="blur"
                                            blurDataURL={
                                            cellType === 2 ? 
                                                blurDataURLCreator({ width: 500, height: 400 })
                                                : cellType === 3 ? 
                                                blurDataURLCreator({ width: 500, height: 400 })
                                                : blurDataURLCreator({ width: 500, height: 400 })
                                            }
                                            priority
                                        />
                                    </div>
                                </div>
                            
                            </div>
                        </div>
                    </div>

                </Wrapper>
            
        
            )}
        </div>

        <style jsx>{`
        .leftcontaine {
            height: 100%;
            display: flex;
            align-items: center;
            display: flex;
            flex-direction: column;
            justify-content: center;
        }
        .righttext h2{
            color:var(--font-grey-color);
            text-transform: uppercase;
            font-size: 32px;
            font-family:${FONT_FAMILY3_REGULAR};
            width: 256px;
            margin: auto;
        }
        .righttext {
            color:var(--font-grey-color);
            font-size:13px;
        }
        .righttext p {
            color:var(--font-grey-color);
            letter-spacing: 0.23px;
             font-size: 14px;
            font-family:${FONT_FAMILY_NEWS}
            
        }
        .righttext span{
            font-size: 13px;
            color:var(--font-grey-color);
            text-transform: uppercase;
            font-family:${FONT_FAMILY_NEWS}
        }
        .bannerbuttonnew {
            background:${THEME_COLOR};
            border:1px solid ${THEME_COLOR};
            border-radius:4px;
            color:#2F2F2F;
            padding: 7px 20px;
            font-size:13px;
            font-family:${FONT_FAMILY2};
            text-transform: uppercase;
        }
           
        
        `}</style>
    </Wrapper>
    );
}

const mapStateToProps = (state) => {
  return {
    selectedLang: state.selectedLang,
    locale: state.locale,
  };
};
export default connect(mapStateToProps)(Right_banner);
