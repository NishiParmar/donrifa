// Main React Components
import React, { Component } from "react";

// wrapping component
import Wrapper from "../../hoc/wrapper";

// npm package
import Select, { components } from "react-select";

// jsx style component
import _JSXStyle from "styled-jsx/style";

// asstes and colors
import {
  THEME_COLOR,
  FONTGREY_COLOR,
  WHITE_COLOR,
  LIGHTER_GREY,
  THEME_COLOR_OPACITY,
  GREY_VARIANT_7,
  LIGHTGREY_COLOR_1,
  BLACK_COLOR,
  CHEVRON_DOWN_ICON,
} from "../../lib/config";
import Image from "../image/image";

const customStyles = {
  option: (provided, state) => ({
    ...provided,
    borderBottom: `1px dotted ${LIGHTER_GREY}`,
    color:
      state.isSelected || state.isFocused
        ? `${THEME_COLOR}`
        : `${FONTGREY_COLOR}`,
    opacity: state.isFocused ? "0.6" : "1",
    backgroundColor: `${WHITE_COLOR}`,
    padding: 10,
    fontSize: "12px",
    letterSpacing: "0.5px !important",
    margin: "0 !important",
  }),
  control: (provided, state) => ({
    ...provided,
    width: "100%",
    height: "auto",
    backgroundColor: `${LIGHTER_GREY}`,
    borderColor:
      state.isFocused || state.isSelected
        ? `${THEME_COLOR} !important`
        : `${GREY_VARIANT_7} !important`,
    boxShadow:
      state.isFocused || state.isSelected
        ? `0 0 0 0.2rem ${THEME_COLOR_OPACITY} !important`
        : `none`,
  }),
  indicatorSeparator: () => ({
    display: "none",
  }),
  placeholder: () => ({
    fontSize: "12px",
    color: `${BLACK_COLOR}`,
  }),
  singleValue: () => ({
    fontSize: "12px",
  }),
  dropdownIndicator: (provided) => ({
    ...provided,
    padding: "5px !important",
  }),
};

const personalInfocustomStyles = {
  option: (provided, state) => ({
    ...provided,
    // borderBottom: `1px dotted ${LIGHTGREY_COLOR_1}`,
    color:
      state.isSelected || state.isFocused
        ? `${THEME_COLOR}`
        : `${FONTGREY_COLOR}`,
    opacity: state.isFocused ? "0.6" : "1",
    backgroundColor: `${WHITE_COLOR}`,
    padding: 5,
    fontSize: "12px",
    letterSpacing: "0.5px !important",
    margin: "0 !important",
    borderRadius: "24px",
    // textAlign: "left",
    // "&:first-child": {
    //   color: `${FONTGREY_COLOR} !important`,
    //   opacity: "1 !important",
    // },
    // "&:last-child": {
    //   borderBottom: "none !important",
    // },
  }),
  valueContainer: (provided) => ({
    ...provided,
    padding: "0 0.75rem !important",
  }),
  control: (provided, state) => ({
    ...provided,
    width: "100%",
    height: "auto",
    cursor: "pointer",
    margin: "0.366vw 0",
    minHeight: "40px !important",
    height: "40px !important",
    borderRadius: "24px",
    border:
      state.isFocused || state.isSelected
        ? `0.021vw solid ${THEME_COLOR} !important`
        : `0.021vw solid #a2a2a2 !important`,
    boxShadow:
      state.isFocused || state.isSelected
        ? `0 0 0 0.2rem ${THEME_COLOR_OPACITY} !important`
        : `none`,
  }),
  indicatorSeparator: () => ({
    display: "none",
  }),
  placeholder: () => ({
    fontSize: "12px",
    color: `#bfbfbf`,
    fontWeight: "lighter",
    marginLeft: "2px",
    marginRight: "2px",
    position: "absolute",
    textOverflow: "ellipsis",
    whiteSpace: "nowrap",
    top: "50%",
    transform: "translateY(-50%)",
    boxSizing: "border-box",
  }),
  singleValue: () => ({
    marginLeft: "2px",
    marginRight: "2px",
    maxWidth: "calc(100% - 8px)",
    overflow: "hidden",
    position: "absolute",
    textOverflow: "ellipsis",
    whiteSpace: "nowrap",
    top: "50%",
    transform: "translateY(-50%)",
    boxSizing: "border-box",
    fontSize: "12px",
    // width: "0%",
    color: `${BLACK_COLOR}`,
    // fontWeight: "bold",
  }),
  dropdownIndicator: (provided) => ({
    ...provided,
    padding: "5px !important",
  }),
  menu: (provided) => ({
    ...provided,
    zIndex: "2 !important",
  }),
  menuList: (provided) => ({
    ...provided,
    padding: "0 8px !important",
    maxHeight: "30.248vw !important",
    scrollbarWidth: `thin !important`,
    scrollbarColor: "#c4c4c4 #f5f5f5",
  }),
};

class mobileSelectInput extends Component {
  render() {
    const { isMobile } = this.props;
    const DropdownIndicator = (props) => {
      return (
        <components.DropdownIndicator {...props}>
          <Image alt="CHEVRON_DOWN_ICON" src={CHEVRON_DOWN_ICON} className="greyChevronIcon" priority/>
        </components.DropdownIndicator>
      );
    };

    const { placeholder, options, onChange, personalInfo } = this.props;
    return (
      <Wrapper>
        <Select
          placeholder={placeholder}
          components={{ DropdownIndicator }}
          styles={personalInfo ? personalInfocustomStyles : customStyles}
          options={options}
          classNamePrefix="select"
          onChange={onChange}
          {...this.props}
        />
        <style jsx>
          {`
            :global(.greyChevronIcon) {
              width: ${isMobile ? `2.805vw` : `0.805vw`};
              margin-top: 0.219vw;
              margin-right: 0.366vw;
            }

            :global(.select__input) {
              color: ${THEME_COLOR};
            }
           
          `}
        </style>
      </Wrapper>
    );
  }
}

export default mobileSelectInput;
