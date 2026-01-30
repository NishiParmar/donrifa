import React from 'react'
import Wrapper from '../../hoc/wrapper'
import Benefitsbar_mobile from './benefitsbar-mobile'

const Benefits_bar = () => {
    return (
        <Wrapper>
            <Wrapper>
                <Benefitsbar_mobile/>
            </Wrapper>
            <div className="benefits_bar_section_desktop">
                <div className="benefits_bar_container">
                <div className="row">
                    <div className="col-4">
                    <div className="benefits_bar_details">
                        <img src="/images/outnet/delivery-truck-data.png" alt=""/>
                        <p>
                        From Balmain to Burberry, discover our list of must-have
                        Superbrands
                        </p>
                    </div>
                    </div>
                    <div className="col-4">
                    <div className="benefits_bar_details">
                        <img src="/images/outnet/hanger-data.png" alt=""/>
                        <p>Sale Further Reductions: Up to 80% Off</p>
                    </div>
                    </div>
                    <div className="col-4">
                    <div className="benefits_bar_details">
                        <img src="/images/outnet/mobile-icon-data.png" alt=""/>
                        <p>Download the app for exclusive content</p>
                    </div>
                    </div>
                </div>
                </div>
            </div>
        </Wrapper>
    )
}

export default Benefits_bar
