// Main react Components
import React, { Component } from "react";
import InputRange from "react-input-range";

// import "../../public/scss/rangeSlider.scss";

class CustomRangeSliderPrice extends Component {
  state = {
    value: { min: 0, max: 0 },
  };

  changeVal = (value) => {
    this.setState(
      {
        value,
      },
      () => this.props.onCBChange(value, this.props.name)
    );
  };

  render() {
    return (
      <form className="form">
        <InputRange
          maxValue={this.props.data.max || this.props.data.maxPrice}
          minValue={this.props.data.min || this.props.data.minPrice}
          formatLabel={(value, maxValue) => `INR ${value} `}
          onChange={(value) => this.changeVal(value)}
          value={this.props.value}
        />
      </form>
    );
  }
}

export default CustomRangeSliderPrice;
