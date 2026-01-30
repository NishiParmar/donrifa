import React from 'react'
import Wrapper from '../../hoc/wrapper'
import CustomSlider from '../../components/slider/slider';

let benefits={
    slidesToShow: 1,
    slidesToScroll: 1,
    autoplay: true,
    dots: true,
    autoplaySpeed: 1000,
    arrows: false,
}

const Benefitsbar_mobile = () => {
    return (
        <Wrapper>
            <div className="benefits_bar_section_mobile">
                <div className="benefits_bar_container">
                <div className="benefitsSlider">
                    <CustomSlider settings={benefits}>
                        <div>
                            <div className="benefits_bar_details benefits_bar_truck">
                                <img src="/images/outnet/delivery-truck-data.png" alt=""/>
                                <p>
                                From Balmain to Burberry, discover our list of must-have
                                Superbrands
                                </p>
                            </div>
                        </div>
                        <div>
                            <div className="benefits_bar_details">
                                <img src="/images/outnet/hanger-data.png" alt=""/>
                                <p>Sale Further Reductions: Up to 80% Off</p>
                            </div>
                        </div>
                        <div>
                            <div className="benefits_bar_details">
                                <img src="/images/outnet/mobile-icon-data.png" alt=""/>
                                <p>Download the app for exclusive content</p>
                            </div>
                        </div>
                    </CustomSlider>
                </div>
                </div>
            </div>
        </Wrapper>
    )
}

export default Benefitsbar_mobile
