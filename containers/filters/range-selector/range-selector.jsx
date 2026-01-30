// main react components
import React from "react";
import _JSXStyle from "styled-jsx/style";

// Input rabge Slider module
import InputRange from "react-input-range";

class RangeSelector extends React.Component {
  state = {
    value: { min: 0, max: 0 },
  };

  componentDidMount = () => {
    this.setState({
      value: this.props.isValueSelected || {
        min: Number(this.props.min),
        max: Number(this.props.max),
      },
      min: Number(this.props.min),
      max: Number(this.props.max),
      priceCalled: true,
    });
  };

  handleChange = (event) => {

    if (this.props.min <= event.min && this.props.max >= event.max){
      this.setState({ value: event, moved: true });  
    }
    
  };

  handleChangeComplete = (selectionData) => {
      this.props.onComplete(this.props.name, selectionData);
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
          max: props.isValueSelected?.max || Number(props.max),
          min: props.isValueSelected?.min || Number(props.min),
        },
      };
    }
    return null;
  }

  render() {
    const { unitSymbol, cannabis } = this.props;
    return (
      <div className={`priceFilterData`}>
        <div className="col-12 py-2">
          <InputRange
            maxValue={this.state.max}
            minValue={this.state.min}
            value={this.state.value}
            step={this.state.step}
            formatLabel={

              (value) => `${unitSymbol || ""}${value}`
            }
            onChange={this.handleChange}
            onChangeComplete={this.handleChangeComplete}
          />
          {this.props.children}

          <style jsx>{`
            :global(.input-range__label-container) {
              font-size: 12px;
              color: #595959;
            }

            :global(.priceFilterData){
              width: 82%;
              margin: auto;
            }


            :global(.input-range__label--max){
              display : none;
            }
            :global(.input-range__label--min){
              display : none;
            }
            :global(.input-range__label--value){
              position: absolute;
              top: 12px !important;
            }
            :global(.input-range__label-container){
              font-size: 12px;
              color: white;
              background: #64716e;
              padding: 3px;
              border-radius: 4px;
            }
            
            @media only screen and (min-width: 768px) and (max-width: 992px) {
              :global(.input-range__label-container) {
                font-size: 11px;
              }
            }

            @media only screen and (min-width: 993px) and (max-width: 1150px) {
              :global(.input-range__label-container) {
                font-size: 11px;
              }
            }
          `}</style>
        </div>
      </div>
    );
  }
}
export default RangeSelector;
