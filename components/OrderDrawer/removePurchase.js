import React from 'react';
import _JSXStyle from "styled-jsx/style";
import { Shopping_timer } from "../../lib/config"

function RemovePurchase(props) {
    return (
        <>
            <div style={{ width: "15%" }}></div>
            <div style={{ width: "75%" }}>
                <div style={{ color: "#F50B38", fontSize: "10px" }}>Reason : Need Prescription</div>
                <div className="d-flex">
                    <div className="d-flex justify-content-between" style={{ width: "85%" }}>
                        <div className="remove d-flex justify-content-center align-items-center mt-2 mb-2"
                            onClick={() => props.handleModel(true, "Approve")}
                            style={{ fontWeight: 700 }}>
                            Approve
                        </div>
                        <div className="remove d-flex justify-content-center align-items-center mt-2 mb-2"
                            onClick={() => props.handleModel(true, "Remove")}
                            style={{ fontWeight: 700 }}>
                            Remove
                        </div>
                        <div className="remove d-flex justify-content-center align-items-center mt-2 mb-2"
                            onClick={() => props.handleModel(true, "Reject")}
                            style={{ fontWeight: 700 }}>
                            Reject
                        </div>
                    </div>
                </div>
            </div>
            <div className="d-flex justify-content-end align-items-center"
                style={{ fontSize: "10px", width: "15%" }}>
                <img src={Shopping_timer} className="timer-icon" alt="timer" />
                <p className="ml-1" style={{ color: "red", margin: 0 }}>00:20</p>
            </div>
            <style jsx>
                {`
                    .remove {
                        font-size: 10px;
                        width: 60px;
                        height: 20px;
                        border: 1px solid #858AA8;
                    }
                `}
            </style>
        </>
    );
}

export default RemovePurchase;