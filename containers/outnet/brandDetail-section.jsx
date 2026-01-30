import React from 'react'
import Wrapper from '../../hoc/wrapper'

const BrandDetailsection = () => {
    return (
        <Wrapper>
            <div className="editorial_container">
            <h1 className="sale_title"><span>Editorial</span></h1>
            <div className="editorial-banner">
            <div className="row">
                <div className="col-6 col-lg-3 col-xl-3">
                <a href="#">
                    <img
                    src="/images/outnet/editorial_img1.jpg"
                    alt="editorial img1"
                    className="img-fluid"
                    />
                    <div className="editorial_details">
                    <p className="editorial_by">BY THE OUTNET</p>
                    <h2>IRIS & INK</h2>
                    <p>Discover our in-house label's latest collection</p>
                    <button className="editorial_details_button">
                        Discover More
                    </button>
                    </div>
                </a>
                </div>

                <div className="col-6 col-lg-3 col-xl-3">
                <a href="#">
                    <img
                    src="/images/outnet/editorial_img2.jpg"
                    alt="editorial img2"
                    className="img-fluid"
                    />
                    <div className="editorial_details">
                    <p className="editorial_by">HOW TO</p>
                    <h2>THE JEANS FIT GUIDE</h2>
                    <p>
                        Our denim guide is full of expert advice to help you find
                        the best jeans
                    </p>
                    <button className="editorial_details_button">
                        Discover More
                    </button>
                    </div>
                </a>
                </div>

                <div className="col-6 col-lg-3 col-xl-3">
                <a href="#">
                    <img
                    src="/images/outnet/editorial_img3.jpg"
                    alt="editorial img3"
                    className="img-fluid"
                    />
                    <div className="editorial_details">
                    <p className="editorial_by">HOW TO</p>
                    <h2>WASH YOUR CLOTHES PROPERLY</h2>
                    <p>Tips on how to take care of your designer clothes</p>
                    <button className="editorial_details_button">
                        Discover More
                    </button>
                    </div>
                </a>
                </div>

                <div className="col-6 col-lg-3 col-xl-3">
                <a href="#">
                    <img
                    src="/images/outnet/editorial_img4.jpg"
                    alt="editorial img4"
                    className="img-fluid"
                    />
                    <div className="editorial_details">
                    <p className="editorial_by">STYLE IT OUT</p>
                    <h2>DRESS FOR JOY</h2>
                    <p>
                        Seek joy re-found friendships and mood-lifting maxis and
                        midis
                    </p>
                    <button className="editorial_details_button">
                        Discover More
                    </button>
                    </div>
                </a>
                </div>
            </div>
            </div>
        </div>
        </Wrapper>
    )
}

export default BrandDetailsection
