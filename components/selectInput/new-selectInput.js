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
  BLACK_COLOR,
  CHEVRON_DOWN_ICON,
} from "../../lib/config";
import Image from "../image/image";

const customStyles = {
  option: (provided, state) => ({
    ...provided,
    // borderBottom: `1px dotted #000`,
    color:
      state.isSelected || state.isFocused
        ? `${THEME_COLOR}`
        : `${BLACK_COLOR}`,
    opacity: state.isFocused ? "0.6" : "1",
    backgroundColor: `${WHITE_COLOR} 1important`,
    paddingTop: 10,
    fontSize: "12px",
    letterSpacing: "0.5px !important",
    margin: "0 !important",
    cursor:'pointer'
  }),
  control: (provided, state) => ({
    ...provided,
    width: "100%",
    // borderRadius: '33px !important',
    border:'none',
    height: "auto",
    backgroundColor: `#F7F8FE`,
    borderColor:
      state.isFocused || state.isSelected
        ? `${THEME_COLOR} !important`
        : `${BLACK_COLOR} !important`,
    boxShadow:
      state.isFocused || state.isSelected
        ? `0 0 0 0.2rem ${THEME_COLOR_OPACITY} !important`
        : `none`,
    outline: 'none',
    boxShadow: 'none !important',
    cursor:'pointer',
    color:"#000",
  }),
  indicatorSeparator: () => ({
    display: "none",
  }),
  placeholder: () => ({
    fontSize: "12px",
    // fontWeight:"bold",
    color: `${BLACK_COLOR}`,
  }),
  singleValue: () => ({
    fontSize: "12px",
  }),
  dropdownIndicator: (provided) => ({
    ...provided,
    padding: "5px !important",
  }),
  menuList: (provided) => ({
    ...provided,
    borderRadius:'4px',
  }),
  menu: (provided) => ({
    ...provided,
    zIndex: "2 !important",
    borderRadius:'4px',
    textAlign: "left",
    marginTop:"0px !importnat",
    boxShadow: '0px 0px 6px 4px hsl(0deg 0% 0% / 3%), 0 4px 11px hsl(0deg 0% 0% / 10%)'
  }),
};
class NewselectInput extends Component {
  render() {
    const { isMobile } = this.props;
    const DropdownIndicator = (props) => {
      return (
        <components.DropdownIndicator {...props}>
          <Image alt="CHEVRON_DOWN_ICON" src={CHEVRON_DOWN_ICON} className="greyChevronIcon" priority></Image>
        </components.DropdownIndicator>
      );
    };

    const { placeholder, options, onChange,  isMobilestyle, MultiSelectOption } = this.props;
    return (
      <Wrapper>
        <Select
          isSearchable = {false}
          placeholder={placeholder}
          components={{ DropdownIndicator }}
          styles={customStyles}
          options={options}
          classNamePrefix="select"
          onChange={onChange}
          // menuIsOpen={true}
          {...this.props}
        />
        <style jsx>
          {`
            :global(.greyChevronIcon) {
              width: ${isMobilestyle ? `2.805vw` : `0.805vw`} !important;
              margin-top: 0.219vw !important;
              margin-right: ${isMobile ? `2.805vw` : `0.600vw`} !important;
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

export default NewselectInput;
