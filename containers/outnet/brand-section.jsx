import React from 'react'
import Wrapper from '../../hoc/wrapper'

const Brandsection = () => {
    return (
        <Wrapper>
            <div className="brand-banner">
                <div className="row">
                <div className="col-12 col-md-4 col-xl-4">
                    <a href="#">
                    <img
                        src="/images/outnet/brand_img3.jpg"
                        alt="brand img6"
                        className="img-fluid"
                    />
                    <div className="banner_details">
                        <h2>PRINT-TASTIC DRESSES AT UP TO 60% OFF</h2>
                        <p>Chic, printed dresses to add to your summer rotation</p>
                        <button className="banner_details_button">
                        Shop Printed Dresses
                        </button>
                    </div>
                    </a>
                </div>

                <div className="col-12 col-md-4 col-xl-4">
                    <a href="#">
                    <img
                        src="/images/outnet/brand_img4.jpg"
                        alt="brand img7"
                        className="img-fluid"
                    />
                    <div className="banner_details">
                        <h2>BESTSELLERS AT UP TO 60% OFF</h2>
                        <p>
                        Look your best with the help of THE OUTNET's most-wanted
                        styles
                        </p>
                        <button className="banner_details_button">
                        Shop Bestsellers
                        </button>
                    </div>
                    </a>
                </div>

                <div className="col-12 col-md-4 col-xl-4">
                    <a href="#">
                    <img
                        src="/images/outnet/brand_img5.webp"
                        alt="brand img7"
                        className="img-fluid"
                    />
                    <div className="banner_details">
                        <h2>ONE-AND-DONE AT UP TO 60% OFF</h2>
                        <p>
                        Your outfit woes are solved - you can't go wrong with a
                        jumpsuit
                        </p>
                        <button className="banner_details_button">Shop Jumpsuits</button>
                    </div>
                    </a>
                </div>
                </div>
            </div>
        </Wrapper>
    )
}

export default Brandsection
