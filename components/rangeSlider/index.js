// Main react Components
import React, { Component } from "react";
import InputRange from "react-input-range";
// import "../../public/scss/rangeSlider.scss";

class CustomRangeSlider extends Component {
  constructor(props) {
    super(props);
  }
  state = {
    min: 5,
    max: 14,
    step: 1,
    value: { min: 5, max: 10 },
  };

  componentDidMount = () => {
    this.setState({
      value: {
        min: Number(this.props.min),
        max: Number(this.props.max),
      },
      min: Number(this.props.min),
      max: Number(this.props.max),
      priceCalled: true,
    });
  };

  handleChange = (event) => {
    this.setState({ value: event, moved: true });
  };

  handleChangeComplete = (selectionData) => {
    this.props.onComplete(selectionData);
  };

  static getDerivedStateFromProps(props, state) {
    // Any time the current user changes,
    // Reset any parts of state that are tied to that user.

    if (
      !state.moved &&
      (Number(props.min) !== state.value.min ||
        Number(props.max) !== state.value.max)
    ) {
      return {
        ...state,
        value: {
          ...state.value,
          max: Number(props.max),
          min: Number(props.min),
        },
      };
    }
    return null;
  }

  render() {
    const { unitSymbol } = this.props;

    return (
      <form className="form">
        <InputRange
          maxValue={this.state.max}
          minValue={this.state.min}
          value={this.state.value}
          step={this.state.step}
          formatLabel={(value) => `${unitSymbol || ""}${value}`}
          onChange={this.handleChange}
          onChangeComplete={this.handleChangeComplete}
        />
        {/* <InputRange
          maxValue={this.props.data.max || this.props.data.maxPrice}
          minValue={this.props.data.min || this.props.data.minPrice}
          formatLabel={(value, maxValue) => `${maxValue} ${value} `}
          onChange={(value) => this.handleChange(value)}
          value={this.props.value}
        /> */}
      </form>
    );
  }
}

export default CustomRangeSlider;
