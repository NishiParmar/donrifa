import _JSXStyle from 'styled-jsx/style'
import React from 'react'
import Wrapper from '../../hoc/wrapper'

const Mobile_header = (props) => {
    const { setSidebar, sidebar } = props;
    return (
        <Wrapper>
            <div className="navbar_mobile" id="navbar_mobile">
                <nav className="nav_menu">
                    <div className="nav_close" >
                            <div className="nav_close_icon" onClick={() => setSidebar(false)}>
                            <i className="fas fa-times"></i>
                        </div>
                    </div>
                    <ul className="nav_menu_items">
                        <li className="nav_item">
                        <a href="#">SALE</a>
                        </li>
                        <li className="nav_item">
                        <a href="#">Superbrands</a>
                        </li>
                        <li className="nav_item">
                        <a href="#">Just In</a>
                        </li>
                        <li className="nav_item">
                        <a href="#">Bestsellers</a>
                        </li>
                        <li className="nav_item">
                        <a href="#">Designers</a>
                        </li>
                        <li className="nav_item">
                        <a href="#">Clothes</a>
                        </li>
                        <li className="nav_item">
                        <a href="#">Shoes</a>
                        </li>
                        <li className="nav_item">
                        <a href="#">Bags</a>
                        </li>
                        <li className="nav_item">
                        <a href="#">Accessories</a>
                        </li>
                        <li className="nav_item">
                        <a href="#">Iris & Ink</a>
                        </li>
                        <li className="nav_item">
                        <a href="#">Editorial</a>
                        </li>
                        <li className="nav_item">
                        <div className="country_details_container">
                            <i className="fas fa-flag"></i>India
                        </div>
                        </li>
                        <li className="nav_item">
                        <a href="#">Customer Care</a>
                        </li>
                        <li className="nav_item">
                        <a href="#">Wish List</a>
                        </li>
                        <li className="nav_item">
                        <a href="#">Register</a>
                        </li>
                        <li className="nav_item">
                        <a href="#">Sign In</a>
                        </li>
                        <li className="nav_item">
                        <a href="#">Track Your Order</a>
                        </li>
                        <li className="nav_item">
                        <a href="#">Create a Return</a>
                        </li>
                    </ul>
                </nav>
            </div>

            <style jsx>{`
            .navbar_mobile {
                 position: absolute;
                 display: block;
                 width: 250px;
                 top: 0;
                 height: 100vh;
                 position: fixed;
                 background-color: #e6e6e6;
                 transition: 850ms;
                 padding: 20px 5px;
                 z-index: 999;
                 left:${sidebar ? "0%" : "-100%"};
                 overflow-y: scroll;
             }
            `}</style>
        </Wrapper>
    )
}

export default Mobile_header
