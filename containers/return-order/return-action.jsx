import React from "react";
import { withStyles } from "@material-ui/core/styles";
import _JSXStyle from "styled-jsx/style";
import { THEME_COLOR } from "../../lib/config";
import {
    FormControl,
    RadioGroup,
    FormControlLabel,
    Radio,
} from "@material-ui/core";
import { useState } from "react";
const styles = (theme) => ({
    radioRoot: {
        width: "2px !important",
        height: "2px !important",
        margin: "10px",
    },
    checked: {
        color: `${THEME_COLOR} !important`,
    },
    disabled: {
        opacity: 0.5,
    },
    label: {
        fontSize: "10px",
        width: "100%",
    },
    formControl: {
        width: "100%",
    },
    labelRoot: {
        padding: "5px 0",
    },
    root: {
        display: "flex",
    },
    formControl: {
        margin: 0,
    },
    group: {
        margin: 0,
    },
    labellabel: {
        margin: 0,
    },
});
const ReturnAction = (props) => {
    const { classes, handleReturnTerm, OrderData } = props;
    const [selected, setSelected] = useState(true);
    return (
        <>
            <div className="">
                {OrderData?.paymentType !== 2 ? (
                    <div className="pt-2">
                        <FormControl className="col signup_country">
                            <RadioGroup
                                name="cod"
                                className={classes.group}
                                onClick={() => setSelected(false)}
                                onChange={(e) => props.handleOnlinePyment(e, 1)}
                                value={props.SelectedMethod}
                            >
                                <FormControlLabel
                                    value={"Original Payment Mode"}
                                    control={
                                        <Radio
                                            checked={props.type == 1}
                                        />
                                    }
                                    label={"Original Payment Mode"}
                                    labelPlacement="end"
                                    size="small" 
                                    className={classes.labellabel}

                                />
                            </RadioGroup>
                        </FormControl>
                        <div className="col-12 pl-4 pr-0  payment_borderbottom">
                            <p className="m-0 px-3 py-1 wallet_amount">
                                Refund will be transferred to your original payment mode within 9 days after pick up is completed
                            </p>

                        </div>
                    </div>
                ) : ""}
                <div className="">
                    <FormControl className="col signup_country">
                        <RadioGroup
                            name="wallte"
                            className={classes.group}
                            onClick={() => setSelected(true)}
                            onChange={(e) => props.handleOnlinePyment(e, 2)}
                            value={props.SelectedMethod}
                        >
                            <FormControlLabel
                                value={"Wallet"}
                                control={
                                    <Radio
                                        checked={props.type == 2}
                                    />
                                }
                                label={"Wallet"}
                                labelPlacement="end"
                                size="small" 
                                className={classes.labellabel}

                            />
                        </RadioGroup>
                    </FormControl>
                    <div className="col-12 pl-4 pr-0  payment_borderbottom">
                        <p className="m-0 px-3 py-1 wallet_amount">
                            Refund will be transferred to your original payment mode within 9 days after pick up is completed
                        </p>

                    </div>
                </div>
                <div className="terms_">
                    <p>By clicking on “Request Return”, I agree to <span style={{ color: THEME_COLOR }} onClick={handleReturnTerm}> Terms And Conditions</span>  of refunds</p>
                </div>
                <button className={props.type ? "button_container" : "disabale_button"} onClick={props.handleSelect}>
                    REQUEST RETURN
                </button>
            </div>
            <style jsx>
                {`
                :global(.MuiRadio-colorSecondary.Mui-checked){
                    color: ${THEME_COLOR};
                }
                .terms_{
                    color: #919191;
                    padding-left: 41px;
                    padding-top: 21px;
                    cursor: pointer;
                }
                .button_container{
                    border: none;
                    background: ${THEME_COLOR};
                    color: white;
                    height: 35px;
                    border-radius: 24px;
                    margin-left: 41px;
                    width: 177px;
                }
                .disabale_button{
                    border: none;
                    background: #999;
                    color: white;
                    height: 35px;
                    border-radius: 24px;
                    margin-left: 41px;
                    width: 177px;
                }
                `}
            </style>
        </>
    )
}
export default (withStyles(styles)(ReturnAction));