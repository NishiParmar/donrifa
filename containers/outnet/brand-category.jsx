import React from 'react'
import Wrapper from '../../hoc/wrapper'

const Brandcategory = () => {
    return (
        <Wrapper>
            <div className="brand-banner">
                <div className="row">
                <div className="col-12 col-md-6 col-xl-6">
                    <a href="#">
                    <img
                        src="/images/outnet/brand_img6.webp"
                        alt="brand img6"
                        className="img-fluid"
                    />
                    <div className="banner_details">
                        <h2>BURBERRY AT UP TO 60% OFF</h2>
                        <p>The legendary house's iconic styles are here...</p>
                        <button className="banner_details_button">Shop Burberry</button>
                    </div>
                    </a>
                </div>
    
                <div className="col-12 col-md-6 col-xl-6">
                    <a href="#">
                    <img
                        src="/images/outnet/brand_img7.webp"
                        alt="brand img7"
                        className="img-fluid"
                    />
                    <div className="banner_details">
                        <h2>DIANE VON FURSTENBERG AT UP TO 70% OFF</h2>
                        <p>Fresh arrivals from the ultra-feminine label</p>
                        <button className="banner_details_button">
                        Shop Diane Von Furstenberg
                        </button>
                    </div>
                    </a>
                </div>
                </div>
            </div>
        </Wrapper>
    )
}

export default Brandcategory
