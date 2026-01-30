import React, { Component } from 'react';
import _JSXStyle from "styled-jsx/style";
import Snackbar from "../../../components/snackbar-new/snackbar";

import FormControl from '@material-ui/core/FormControl';
import FormGroup from '@material-ui/core/FormGroup';
import FormControlLabel from '@material-ui/core/FormControlLabel';
import Checkbox from '@material-ui/core/Checkbox';

class CheckboxButton extends Component {
    state = {
        open: false,
        variant: "error",
        usermessage: "You have reached maximum limits off Addon's",
    };

    // to apply the disable condition
    miscDisabled = (maxLimit, selectedTopping) => {
        const { count } = this.props;
        if (maxLimit < count + 1) {
            if (selectedTopping.isPrimary) {
                return false;
            } else {
                return true;
            }
        } else {
            return false;
        }
    };

    render() {
        const { open, variant, usermessage } = this.state;
        const { size, currencySymbol } = this.props;

        return (
            <div>
                <FormControl component="fieldset" style={{ width: "100%" }}>
                    <FormGroup>
                        {
                            size.addOns.map((item, index) => (
                                <div className="d-flex align-items-center justify-content-between">
                                    <FormControlLabel
                                        onClick={() => this.setState({
                                        open: this.miscDisabled(size.maximumLimit, item)
                                            ? true
                                            : false,
                                        })}
                                        className="radioBtn"
                                        control={
                                            <Checkbox
                                                type="checkbox"
                                                checked={item.isPrimary}
                                                onChange={(e) => this.props.handleCheckboxChange(e, size)}
                                                name={item.name}
                                                disabled={this.miscDisabled(size.maximumLimit, item)}
                                            />
                                        }
                                        label={item.name}
                                    />
                                    <div className="dialog-price">{item.price > 0 && `${currencySymbol} ${item.price}`}</div>
                                </div>
                            ))
                        }
                    </FormGroup>
                </FormControl>

                <Snackbar
                    type={variant}
                    message={usermessage}
                    open={open}
                    onClose={() => this.setState({ open: false })}
                />

                <style jsx>
                    {`
                        :global(.radioBtn span span) {
                            color: #541871 !important;
                        }
                        .dialog-price {
                            font-size: 16px;
                            color: rgba(0, 0, 0, 0.54)
                        }
                    `}
                </style>
            </div>
        );
    }
}

export default CheckboxButton;