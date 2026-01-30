import React from 'react'
import Wrapper from '../../hoc/wrapper'
import _JSXStyle from "styled-jsx/style";
import { THEME_COLOR, WHITE_COLOR } from '../../lib/config';
import Button from "../../components/button/button";

const QuntityExceed = (props) => {
    return (
        <Wrapper>
            <div className="Quantity_container">
                <div className="col-12 text-center">
                <p className="notAvailble">
                    We're sorry ! Only {props.productQuantity}{" "}
                    {props.productUnits} allowed in order.
                </p>
                <Button
                    onClick={props.handleCloseQuantity}
                    className="confromslot"
                >
                    Close
                </Button>
                </div>
            </div>
            <style jsx>{`
            .notAvailble {
                margin: 0;
                font-size: 16px;
            }
            .Quantity_container {
                padding: 15px;
                width: ${props.isMobile ? "80vw" : ""}            
            }
            :global(.confromslot) {
                height: 35px;
                border: none;
                padding: 1px 15px;
                border-radius: 3px;
                font-size: 12px;
                color: ${WHITE_COLOR};
                background: ${THEME_COLOR};
                width: auto;
                margin-top: 15px;
            }
            `}</style>
        </Wrapper>
    )
}

export default QuntityExceed
