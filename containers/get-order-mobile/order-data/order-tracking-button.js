import React from "react";
import _JSXStyle from "styled-jsx/style";

// Content Components
import Context from "../../../context/context";
import Wrapper from "../../../hoc/wrapper";

// Material-UI Components
import { withStyles } from "@material-ui/core/styles";

// Imported Components
import {
    NEW,
    ACCEPTED,
    CANCELLED,
    COMPLETED
} from "../../../fixtures/orders/order-status-codes";
import { PRODUCT_ORDER } from "../../../fixtures/orders/order-types";

// Images
import { THEME_COLOR } from "../../../lib/config";

// Redux Components
import { connect } from "react-redux";

const styles = () => ({});

const getProductStatus = product => {
    return product.status ? product.status.status : 99;
};

class OrderTrackingButton extends React.Component {
    render() {
        const { product, locale } = this.props;

        return (
            <Context.Provider value={{ locale: locale }}>
                <Wrapper>
                    <div className="col-12 cancel_order py-4">
                        {getProductStatus(product) == CANCELLED ||
                            getProductStatus(product) == COMPLETED ? (
                                <a
                                    className="m-0 orderaction"
                                    onClick={
                                        event =>
                                            handleReorder(product.productOrderId, PRODUCT_ORDER, event)
                                    }
                                >
                                    Reorder
                                        </a>
                            ) : getProductStatus(product) == NEW ||
                                getProductStatus(product) == ACCEPTED ? (
                                    <a
                                        className="m-0 orderaction py-4"
                                        onClick={() =>
                                            this.props.IsOpen(product, "productcancle")
                                        }
                                    >
                                        Cancel Item
                                            </a>
                                ) : (
                                    ""
                                )}
                    </div>

                    <style jsx>{`
                        .orderaction {
                            font-size: 19px;
                            color: ${THEME_COLOR} !important;
                        }
                    `}</style>
                </Wrapper>
            </Context.Provider>
        );
    }
}

const mapStateToProps = state => {
    return {
        selectedLang: state.selectedLang,
        locale: state.locale,
        cartProducts: state.cartProducts
    };
};

export default connect(mapStateToProps)(withStyles(styles)(OrderTrackingButton));
