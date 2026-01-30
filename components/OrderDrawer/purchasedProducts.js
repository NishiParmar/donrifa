import React from 'react';
import { Shopping_check } from "../../lib/config";
import RemovePurchase from "./removePurchase.js";

function PurchasedProducts(props) {
    return (
        <div className="pl-3 pr-3 mt-3">
            <div className="d-flex">
                <div style={{ width: "15%" }}>icon</div>
                <div style={{ width: "85%", fontSize: "12px", fontWeight: 700 }}>
                    <span>Dolo 650 Tablet</span> <br/>
                    <span style={{ fontSize: "10px", fontWeight: 500, color: "rgb(133, 138, 168)" }}>400ml Bottle</span> <br/>
                    <span>2 Strips x 25.00</span>
                </div>
            </div>
        </div>
    );
}

export default PurchasedProducts;
