import React from 'react'
import Wrapper from '../../hoc/wrapper'
import CustomList from '../../components/nested-list/custom-list';
import SubFooter from './subFooter'

const Footer = () => {
    const HELP='Help & Information'; 
    const CARE='24 / 7 Cutomer Care'
 
    const [open, setAccordian] = React.useState([HELP,CARE])

    const handleLinkToggle = (data) => {
        let tempState = [...open];
        let existsIndex = tempState.findIndex((item) => item == data);

        existsIndex < 0 ? tempState.push(data) : tempState.splice(existsIndex, 1);

        setAccordian(tempState);
    };

    return (
        <Wrapper>
            <div className="footer_section">
                <div className="subscribe_email">
                <h1>Want to stay stylishly in the know?</h1>
                <p className="subscribe_text">
                    Sign up today for email exclusives including early access to Sale,
                    the latest trends and arrivals from your favorite designers and
                    can't miss promotions.
                </p>
                <div className="subscribe_email_container">
                    <input type="email" placeholder="Enter your Email Address" />
                    <button className="subscribe_email_button">Subscribe</button>
                </div>
                </div>
            
                <div className="help_and_information">
                 
                <div className="accordion" id="accordionExample">

                    <CustomList
                        name={HELP}
                        open={
                            open && open.includes(HELP)
                        }
                        onClick={handleLinkToggle.bind(
                            HELP
                        )}
                        style={{
                            border: "1px solid #d8d8d8",
                            margin: "0 15px",
                            width: "calc(100% - 30px)",
                            paddingBottom: "5px",
                            backgroundColor: "white",
                        }}
                        >
                        <p>About Us</p>
                        <p>Affiliates</p>
                        <p>Careers</p>
                        <p>Contact Us</p>
                        <p>Help</p>
                        <p>How to Wash Clothes</p>
                        <p>Privacy Policy</p>
                        <p>Terms and Conditions</p>
                        <p>Payment</p>
                        <p>Delivery</p>
                        <p>Returns & Refunds</p>
                        <p>Track your Order</p>
                        <p>Create a Return</p>
                        <p>Track your Return</p>
                        <p>Cookie Policy</p>
                    </CustomList> 
                    <div className="accordion-item">
                    <h2 className="accordion-header" id="headingOne">
                        <button
                        className="accordion-button collapsed"
                        type="button"
                        data-bs-toggle="collapse"
                        data-bs-target="#collapseOne"
                        aria-expanded="false"
                        aria-controls="collapseOne"
                        >
                        Help & Information
                        </button>
                    </h2>
                    <div
                        id="collapseOne"
                        className="accordion-collapse collapse"
                        aria-labelledby="headingOne"
                        data-bs-parent="#accordionExample"
                    >
                        <div className="accordion-body">
                        <p>About Us</p>
                        <p>Affiliates</p>
                        <p>Careers</p>
                        <p>Contact Us</p>
                        <p>Help</p>
                        <p>How to Wash Clothes</p>
                        <p>Privacy Policy</p>
                        <p>Terms and Conditions</p>
                        <p>Payment</p>
                        <p>Delivery</p>
                        <p>Returns & Refunds</p>
                        <p>Track your Order</p>
                        <p>Create a Return</p>
                        <p>Track your Return</p>
                        <p>Cookie Policy</p>
                        </div>
                    </div>
                    </div>
                </div>
                <div className="help_and_information_desktop">
                    <h1>Help and Information</h1>
                    <div className="row">
                    <div className="col-12 col-sm-12 col-md-12 col-lg-6 col-xl-6">
                        <div>
                        <p>About Us</p>
                        <p>Affiliates</p>
                        <p>Careers</p>
                        <p>Contact Us</p>
                        <p>Help</p>
                        <p>How to Wash Clothes</p>
                        <p>Privacy Policy</p>
                        <p>Terms and Conditions</p>
                        </div>
                    </div>
                    <div className="col-12 col-sm-12 col-md-12 col-lg-6 col-xl-6">
                        <p>Payment</p>
                        <p>Delivery</p>
                        <p>Returns & Refunds</p>
                        <p>Track your Order</p>
                        <p>Create a Return</p>
                        <p>Track your Return</p>
                        <p>Cookie Policy</p>
                    </div>
                    </div>
                </div>
                </div>
                <div className="customer_care">
                <div className="accordion" id="accordionExample1">
                    <div className="accordion-item">
                    <h2 className="accordion-header" id="headingTwo">
                        <button
                        className="accordion-button collapsed"
                        type="button"
                        data-bs-toggle="collapse"
                        data-bs-target="#collapseTwo"
                        aria-expanded="false"
                        aria-controls="collapseTwo"
                        >
                        24 / 7 Cutomer Care
                        </button>
                    </h2>
                    <div
                        id="collapseTwo"
                        className="accordion-collapse collapse"
                        aria-labelledby="headingTwo"
                        data-bs-parent="#accordionExample1"
                    >
                        <div className="accordion-body">
                        <div className="customer_care_mobile">
                            <div>
                            <i className="fas fa-phone"></i>
                            <p>+44 330 022 4250</p>
                            </div>
                            <div>
                            <i className="fas fa-envelope"></i>
                            <p>customercare@theoutnet.com</p>
                            </div>
                        </div>
                        </div>
                    </div>
                    </div>
                </div>
                <div className="customer_care_desktop">
                    <h1>24/7 Cutomer Care</h1>
                    <div>
                    <i className="fas fa-phone"></i>
                        <p>+44 330 022 4250</p>
                    </div>
                    <div>
                    <i className="fas fa-envelope"></i>
                    <p>customercare@theoutnet.com</p>
                    </div>
                </div>
                </div>
                <div className="social_icons">
                <h1>Stay Social</h1>
                <div>
                    <a href="#"><i className="fab fa-facebook-f"></i></a>
                    <a href="#"><i className="fab fa-twitter"></i></a>
                    <a href="#"><i className="fab fa-pinterest-p"></i></a>
                    <a href="#"><i className="fab fa-youtube"></i></a>
                    <a href="#"><i className="fab fa-instagram"></i></a>
                </div>
                </div>
                <div className="payment_options">
                <i className="fab fa-cc-visa"></i>
                <i className="fab fa-cc-mastercard"></i>
                <i className="fab fa-cc-amex"></i>
                </div>
            </div>

            <Wrapper>
                <SubFooter/>
            </Wrapper>
        </Wrapper>
    )
}

export default Footer
