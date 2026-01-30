import React, { Component } from 'react';
import _JSXStyle from "styled-jsx/style";

import Radio from '@material-ui/core/Radio';
import FormControlLabel from '@material-ui/core/FormControlLabel';
import FormControl from '@material-ui/core/FormControl';

class RadioButton extends Component {

    render() {
        const { size, currencySymbol } = this.props;

        return (
            <div className="">
                <FormControl component="fieldset" style={{ width: "100%" }}>
                    {
                        size.addOns.map((item, index) => (
                            <div className="d-flex align-items-center justify-content-between">
                                <FormControlLabel
                                    style={{ marginBottom: 0 }}
                                    className="radioBtn"
                                    control={
                                        <Radio
                                            type="radio"
                                            onChange={(e) => this.props.handleRadioChange(e, size)}
                                            // value={item.name}
                                            name={item.name}
                                            checked={item.isPrimary}
                                        />
                                    }
                                    label={item.name}
                                />
                                <div className="dialog-price">{item.price > 0 && `${currencySymbol} ${item.price}`}</div>
                            </div>
                        ))
                    }
                </FormControl>
                <style jsx>
                    {`
                        .dialog-price {
                            font-size: 16px;
                            color: rgba(0, 0, 0, 0.54)
                        }
                        :global(.radioBtn span span) {
                            color: #541871 !important;
                        }
                    `}
                </style>
            </div>
        );
    }
}

export default RadioButton;