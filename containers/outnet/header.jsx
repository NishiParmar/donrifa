import React from 'react'
import Wrapper from '../../hoc/wrapper'
import Mobile_header from './mobile-header'

const Header = () => {
    const [sidebar, setSidebar] = React.useState(false)

    return (
        <Wrapper>
            <Wrapper>
                <Mobile_header setSidebar={setSidebar} sidebar={sidebar}/>
            </Wrapper>
            <div className="header">
                <div className="header_container">
                <div className="header_leftSide">
                    <div className="header_navigation">
                    <div className="nav_icon" onClick={() => setSidebar(true)}><i className="fas fa-bars"></i></div>
                    </div>
                    <div className="header_account">
                    <a href="#">
                        <div className="header_account_container">
                        <div className="myaccount_icon">
                            <i className="fas fa-user"></i>
                        </div>

                        <div className="nav_accountTitle">
                            Sign In
                            <span></span>
                        </div>
                        </div>
                    </a>
                    </div>
                    <div className="header_localeSwitch">
                    <div className="localeSwitch_countrySwitch">
                        <a href="#">
                        <div className="localeSwitch_container">
                            <div className="countrySwitch_icon">
                            <i className="fas fa-flag"></i>
                            </div>
                            <div className="localeSwitch_countryWithFlag">India</div>
                        </div>
                        </a>
                    </div>
                    </div>
                </div>

                <div className="header_logo_container">
                    <a href="#" alt="THE OUTNET Logo" className="header_logo"></a>
                </div>

                <div className="header_rightSide">
                    <div className="header_search">
                    <a href="#">
                        <div className="header_search_container">
                        <div className="header_search_icon">
                            <i className="fas fa-search"></i>
                        </div>
                        <div className="header_search_text">Search</div>
                        </div>
                    </a>
                    </div>
                    <div className="header_wishlist">
                    <a href="#"><i className="far fa-heart"></i></a>
                    </div>
                    <div className="header_basket">
                    <a href="#"><i className="fas fa-shopping-bag"></i></a>
                    </div>
                </div>
                </div>
                <nav className="header_navigation_category">
                <div className="header_navigation_container">
                    <ul className="nav_list">
                    <li className="categoryMenu"><a href="#">SALE</a></li>
                    <li className="categoryMenu"><a href="#">Superbrands</a></li>
                    <li className="categoryMenu"><a href="#">Just In</a></li>
                    <li className="categoryMenu"><a href="#">Bestsellers</a></li>
                    <li className="categoryMenu"><a href="#">Designers</a></li>
                    <li className="categoryMenu"><a href="#">Clothing</a></li>
                    <li className="categoryMenu"><a href="#">Shoes</a></li>
                    <li className="categoryMenu"><a href="#">Bags</a></li>
                    <li className="categoryMenu"><a href="#">Accessories</a></li>
                    <li className="categoryMenu"><a href="#">Iris & Ink</a></li>
                    <li className="categoryMenu"><a href="#">Editorial</a></li>
                    </ul>
                </div>
                </nav>
            </div>
        </Wrapper>
    )
}

export default Header
