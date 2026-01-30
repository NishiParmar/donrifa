import React from 'react'
import Wrapper from '../../hoc/wrapper'

const Brand_banners = () => {
    return (
        <Wrapper>
            <div className="brand-banner">
                <div className="row">
                <div className="col-12 col-md-6 col-xl-6">
                    <a href="#">
                    <img
                        src="/images/outnet/brand_img1.jpg"
                        alt="brand img1"
                        className="img-fluid"
                    />
                    <div className="banner_details">
                        <h2>CHLOE AT UP TO 60% OFF</h2>
                        <p>Investing in new Chloe is never a bad idea</p>
                        <button className="banner_details_button">Shop Chloe</button>
                    </div>
                    </a>
                </div>

                <div className="col-12 col-md-6 col-xl-6">
                    <a href="#">
                    <img
                        src="/images/outnet/brand_img2.jpg"
                        alt="brand img2"
                        className="img-fluid"
                    />
                    <div className="banner_details">
                        <h2>FIVE STAR SUPERBRANDS AT UP TO 60% OFF</h2>
                        <p>Shop the most-wanted styles from our star designers</p>
                        <button className="banner_details_button">
                        Shop SuperBrands
                        </button>
                    </div>
                    </a>
                </div>
                </div>
            </div>
        </Wrapper>
    )
}

export default Brand_banners
