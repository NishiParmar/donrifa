import React, { useState, useEffect } from "react";
import _JSXStyle from "styled-jsx/style";
import Wrapper from "../../hoc/wrapper";
import { FONT_FAMILY, THEME_COLOR, COLOR_FILTER } from "../../lib/config";
import { getCookie } from "../../lib/session";

function CustomCheckbox(props) {
    const [value, setValue] = React.useState("female");
    const { label, parent, onCBChange, customValue, penCount, item, parentCat, onCBChangeCat, brand } = props;
    const [color, setThemeColor] = useState(THEME_COLOR);

    function handleChange(event) {
        setValue(event.target.value);
        !brand ? onCBChange(parent, event) : onCBChangeCat(parent, event, props.RatingName);
    }

    useEffect(() => {
        setThemeColor(THEME_COLOR);
    }, []);

    return (
        <Wrapper>
            <label className="container">
                {
                    <div className="d-flex">
                        {parent == COLOR_FILTER ? (
                            <div
                                style={{
                                    backgroundColor: `${item && item.rgb}`,
                                    height: "14px",
                                    width: "14px",
                                    borderRadius: "50%",
                                    marginRight: "6px",
                                    marginTop: "3px",
                                }}
                            />
                        ) : (
                            ""
                        )}
                        <span className="cbLabel">
                            {props.RatingName} {penCount ? "(" + penCount + ")" : ""}{" "}
                        </span>
                    </div>
                }

                <input
                    type="checkbox"
                    value={customValue || label}
                    id={label}
                    onClick={handleChange}
                    checked={props.checked}
                />
                <span className="checkmark"></span>
            </label>

            <style jsx>
                {`
          .formControlLabel :global(span) {
            display: block;
            font-size: 12px;
            // font-weight: 500;
            margin: 8px 0px 8px 22px;
          }

          .cbLabel {
            display: block;
            font-size: ${props.isMobile ? "14px" : "0.922vw"}
            // font-weight: 500;
            text-transform: capitalize;
            font-family: 'clanpro-medium';
            // margin-bottom: ${props.isMobile ? "20px" : "10px"};
          }

          /* The container */
          .container {
            display: block;
            position: relative;
            padding-left: 30px;
            cursor: pointer;
            font-size: 22px;
            -webkit-user-select: none;
            -moz-user-select: none;
            -ms-user-select: none;
            user-select: none;
            font-size: 14px;
            text-transform: capitalize;
            font-family: ${FONT_FAMILY};
            margin: 7px 0;
          }

          /* Hide the browser's default checkbox */
          .container input {
            position: absolute;
            opacity: 0;
            cursor: pointer;
            height: 0;
            width: 0;
          }

          /* Create a custom checkbox */
          .checkmark {
            position: absolute;
            top: 0;
            left: 0;
            height: 18px;
            width: 18px;
            background-color: #fff;
            border: 2px solid #999;
            border-radius: 2px;
          }

          /* When the checkbox is checked, add a blue background */
          .container input:checked ~ .checkmark {
            background-color: ${color};
            border: none;
          }

          /* Create the checkmark/indicator (hidden when not checked) */
          .checkmark:after {
            content: "";
            position: absolute;
            display: none;
          }

          /* Show the checkmark when checked */
          .container input:checked ~ .checkmark:after {
            display: block;
          }

          /* Style the checkmark/indicator */
          .container .checkmark:after {
            left: 6px;
            top: 3px;
            width: 5px;
            height: 10px;
            border: solid white;
            border-width: 0 2px 2px 0;
            -webkit-transform: rotate(45deg);
            -ms-transform: rotate(45deg);
            transform: rotate(45deg);
          }
        `}
            </style>
        </Wrapper>
    );
}

export default CustomCheckbox;
