import React from 'react';
import _JSXStyle from "styled-jsx/style";
import { CROSS, FONT_FAMILY } from "../../../lib/config";

function Header(props) {
    const { productName, currency, price } = props;
    return (
        <div className="pt-2 px-3 dialog-navbar">
            <div className="w-100 dialog-border-bottom">
                <div className="d-flex justify-content-between">
                    <div className="font-weight-bold heading">{productName}</div>
                    <div onClick={() => props.handleClose()}>
                    <img
                      src={CROSS}
                      style={{ cursor: "pointer" }}
                      alt=""
                    />
                    </div>
                </div>
                <div className="sub-heading mb-2">{currency} {price}</div>
            </div>
            <style jsx>
                {`
                    .dialog-border-bottom {
                        border-bottom: 0.5px solid rgb(243, 236, 236);
                    }
                    .dialog-navbar {
                        position: sticky;
                        top: 0;
                        background-color: white;
                        z-index: 1;
                    }
                    .heading {
                        font-family: ${FONT_FAMILY};
                        font-size: 16px;
                    }
                    .sub-heading {
                        font-family: ${FONT_FAMILY};
                        font-size: 13px;
                        color: rgb(159, 170, 183);
                        // font-weight: 500;
                    }
                `}
            </style>
        </div>
    );
}

export default Header;