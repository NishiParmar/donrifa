import React from 'react'
import Wrapper from '../../hoc/wrapper'

const Infobar = () => {
    return (
        <Wrapper>
            <div id="infoBar">
                <div className="infoBar">
                <ul>
                    <li class="infoBar_link"><a href="aaa">Track Your Order</a></li>
                    <li class="infoBar_link"><a href="#">Create a Return</a></li>
                    <li class="infoBar_link"><a href="#">Cutomer Care</a></li>
                    <li class="infoBar_link"><a href="#">Delivery</a></li>
                    <li class="infoBar_link"><a href="#">Returns</a></li>
                </ul>
                </div>
            </div>
        </Wrapper>
    )
}
export default Infobar