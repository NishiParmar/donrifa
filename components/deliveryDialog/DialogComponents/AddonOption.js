import React, { Component } from 'react';
import _JSXStyle from "styled-jsx/style";
import CheckboxButton from './CheckboxButton';

import RadioButton from "./RadioButton";

class AddonOption extends Component {

    render() {
        const { size, index, count, currencySymbol } = this.props;
        return (
            <div className="mb-3">
                <div className="d-flex">
                    <h6 className="addon-title">
                        {size.groupName}
                    </h6>
                    {size.mandatory == 1 && (
                        <span className="">*</span>
                    )}
                </div>
                {size.maximumLimit > 0 ? (
                    <p className="addon-condition">
                        you can choose minimum {size.minimumLimit} to maximum{" "}
                        {size.maximumLimit} Addon's
                    </p>
                ) : (
                        <p className="addon-condition"></p>
                    )}

                <div>
                    {
                        size.maximumLimit > 1
                            ? <CheckboxButton
                                size={size}
                                index={index}
                                count={count}
                                currencySymbol={currencySymbol}
                                handleCheckboxChange={this.props.handleCheckboxChange}
                            />
                            : <RadioButton
                                size={size}
                                index={index}
                                currencySymbol={currencySymbol}
                                handleRadioChange={this.props.handleRadioChange}
                            />
                    }
                </div>
                <style jsx>
                    {`
                        .addon-title {
                            margin: 0;
                            color: rgba(0, 0, 0, 0.54)
                        }
                        .addon-condition {
                            margin: 0;
                            font-size: 13px;
                            color: rgb(159, 170, 183);
                            opacity: 0.9;
                        }
                    `}
                </style>
            </div>
        );
    }
}

export default AddonOption;