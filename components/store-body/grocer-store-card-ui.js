import React, { Component } from 'react'
import _JSXStyle from "styled-jsx/style";
import Wrapper from '../../hoc/wrapper'
import { FONT_FAMILY, Offer_img1, Rating_icon } from '../../lib/config'

class GrocerStoreCardUI extends Component {
    render() {
        const {store} = this.props

        return (
            <Wrapper>
                <div
                    className="col-sm-6 col-lg-3 col-3 mb-2 py-2 hoverEffect"
                    onClick={() => this.props.handleStoreLink(store)}
                >
                    <div className="">
                        <div className="col-12 col-md-auto mb-4 mb-md-0 d-flex justify-content-center">
                            {store.logoImages.logoImageweb ? (
                            <>
                                {" "}
                                <figure className="position-relative">
                                    <img
                                        src={store.logoImages.logoImageweb}
                                        className="categoryImg"
                                        alt="Heritage Fresh"
                                    />
                                    {store.storeTag && (
                                        <Wrapper>
                                        <div className=" px-1 openTime text-center d-flex justify-content-center align-items-center">
                                            {store.storeTag}
                                        </div>
                                        </Wrapper>
                                    )}
                                </figure>
                            </>
                            ) : (
                            <>
                                <div className="restContainer d-flex justify-content-center align-items-center">
                                <p className="m-0 restName">
                                    {store.storeName[0]}
                                </p>
                                </div>
                            </>
                            )}
                        </div>
                        <div className="col d-flex flex-column d-flex align-items-center py-3">
                            <p className="subTitle mb-0 text-center">
                                {store.storeName}
                            </p>
                            {store.cuisines && (
                                <span className="rareDesc d-block my-1">
                                    {store.cuisines}
                                </span>
                            )}
                            <span className="rareDesc d-block my-2">
                                {store.addressArea}, {store.city}
                            </span>
                            {store.percentageText ? (
                                <span className="rareDesc d-block mb-2 offer">
                                    <img
                                        className="offerImg"
                                        src={Offer_img1}
                                        alt=""
                                    />
                                    {store.percentageText}
                                </span>
                            ) : (
                                ""
                            )}
                            <span className="rareDesc">
                                <img
                                    className="starImg"
                                    src={Rating_icon}
                                    alt=""
                                />
                                <span className="">
                                    {" "}
                                    {store.avgRating}
                                </span>
                                {" • "}
                                <span className="">
                                    {store.distanceKm}km{" "}
                                </span>
                                {" • "}
                                <span className="">
                                    Min Order: {store.currencySymbol}
                                    {store.minimumOrder}
                                </span>
                            </span>
                        </div>
                    </div>
                </div>
                <style jsx>{`
                .offer {
                    color: #ffffff !important;
                    background-image: linear-gradient(92deg, #cf93ed, #a502f4);
                    border-radius: 20px;
                    width: fit-content;
                    padding: 2px 7px;
                }
                .offerImg {
                    width: 12px;
                    height: 12px;
                    vertical-align: middle;
                    margin-right: 4px;
                    opacity: 0.8;
                    margin-bottom: 3px;
                  }
                .hoverEffect:hover {
                    cursor: pointer;
                    border-color: #d3d5df;
                    box-shadow: 0 4px 7px 0 rgba(218, 220, 230, 0.6);
                }
                .categoryImg {
                    height: 155px;
                    width: 155px;
                    border-radius: 15px;
                    border: 1px solid #dee2e6;
                }
                .restContainer {
                height: 90px;
                width: 90px;
                background: #f2a7ef;
                }
                .restContainer:hover {
                height: 90px;
                width: 90px;
                cursor: pointer;
                transform: scale(1.05);
                }
                .restName {
                font-family: ${FONT_FAMILY};
                color: white;
                font-size: 60px;
                }
                .subTitle {
                    color: #242a4b;
                    font-size: 15px;
                    text-transform: capitalize;
                    //font-weight: 600;
                }
                .rareDesc {
                    color: #8e8e8e;
                    font-size: 13px;
                }
                .starImg {
                    width: 7px;
                    height: 7px;
                    vertical-align: middle;
                    margin-right: 2px;
                    opacity: 0.8;
                }

                .openTime {
                    position: absolute;
                    border-radius: 0 0 15px 15px;
                    bottom: 0px;
                    font-size: 10px;
                    background-image: linear-gradient(to right, #ce00ff, #fe5196);
                    width: calc(100% - 2px);    //1-1px left and Right border 
                    left: 1px;
                    height: 30px;
                    color: white;
                }
                @media only screen and (min-width: 768px) and (max-width: 1024px) {
                    .openTime {
                      width: 70px;
                    }
                }                
                `}</style>
            </Wrapper>
        )
    }
}

export default GrocerStoreCardUI
