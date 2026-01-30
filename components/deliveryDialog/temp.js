import React from "react";
import Dialog from "@material-ui/core/Dialog";
import _JSXStyle from "styled-jsx/style";
import { FONT_FAMILY } from "../../lib/config";

// components import from DailogComponent folder
import Header from "./DialogComponents/Header";
import AddonOption from "./DialogComponents/AddonOption";

class AddonDialog extends React.Component {
  state = {
    addOn: [],
    scroll: "paper",
    totalPrice: 0,
    count: 0,
  };

  componentDidMount() {
    const { addOn } = this.props;
    let totalPrice = []; // to store the initial total price of mandetory
    addOn[0].addOns.forEach((item, index) => {
      item.addOns.forEach((innerItem, innerIndex) => {
        if (innerIndex === 0 && item.mandatory) {
          totalPrice.push(parseInt(innerItem.price));
          innerItem.isPrimary = true;
        }
      });
    });

    this.setState({
      addOn,
      totalPrice: totalPrice.reduce((total, amount) => total + amount),
    });
  }

  handleCheckboxChange = (e, SelectedOption) => {
    const { name, checked } = e.target;

    let count = 0; // to keep track of -> how many checkbox are true,
    let totalPrice = 0; // to store the updated cost
    let temp = []; // to store the global updated array
    let tempArray = []; // to store the each group updated array
    let UpdatedAddOn = []; // to store all group updated arrays
    let addOn = [...this.state.addOn[0].addOns]; // getting the initial global array

    // logic to toggle the isPrimary boolean
    tempArray = SelectedOption.addOns.map((item, index) => {
      if (name === item.name) {
        item.isPrimary = checked;
      }
      return item;
    });

    // getting the total price of isPrimary  true
    tempArray.forEach((item) => {
      if (item.isPrimary) {
        count++;
      }
    });

    // storing the whole updated array in the set of arrays
    UpdatedAddOn = addOn.map((item, index) => {
      if (SelectedOption.groupName === item.groupName) {
        item.addOns = tempArray;
      }
      return item;
    });

    // storing the set of arrays into the global array
    temp[0] = {
      ...this.state.addOn[0],
      addOns: UpdatedAddOn,
    };

    // setting the state from local to state object
    this.setState(
      {
        addOn: temp,
        totalPrice,
        count,
      },
      () => this.totalPrice()
    );
  };

  handleRadioChange = (e, SelectedOption) => {
    const { name } = e.target;

    let temp = []; // to store the global updated array
    let UpdatedAddOn = []; // to store all group updated arrays
    let tempArray = []; // to store the each group updated array
    let addOn = [...this.state.addOn[0].addOns]; // getting the initial global array

    // logic to toggle the isPrimary boolean
    tempArray = SelectedOption.addOns.map((item, index) => {
      if (name === item.name) {
        item.isPrimary = true;
      } else {
        item.isPrimary = false;
      }
      return item;
    });

    // storing the whole updated array in the set of arrays
    UpdatedAddOn = addOn.map((item, index) => {
      if (SelectedOption.groupName === item.groupName) {
        item.addOns = tempArray;
      }
      return item;
    });

    // storing the set of arrays into the global array
    temp[0] = {
      ...this.state.addOn[0],
      addOns: UpdatedAddOn,
    };

    // setting the state from local to state object
    this.setState(
      {
        addOn: temp,
      },
      () => this.totalPrice()
    );
  };

  totalPrice = () => {
    const { addOn } = this.state;
    let totalPrice = []; // to store the updated total prices
    addOn[0].addOns.forEach((item, index) => {
      item.addOns.forEach((innerItem, innerIndex) => {
        if (innerItem.isPrimary) {
          totalPrice.push(parseInt(innerItem.price));
        }
      });
    });
    this.setState({
      addOn,
      totalPrice: totalPrice.reduce((total, amount) => total + amount),
    });
  };

  render() {
    const { addOn, count } = this.state;

    const { product, openDialog } = this.props;

    return (
      <div className="dialogWidth">
        <Dialog
          open={openDialog}
          onClose={this.props.handleClose}
          className="option-select-dialog"
          aria-labelledby="alert-dialog-title"
          aria-describedby="alert-dialog-description"
        >
          <div className="" style={{ width: "580px" }}>
            {addOn.map((item, index) => (
              <div key={`addon-model-${index}`}>
                <Header
                  productName={item.productName}
                  currency={item.currency}
                  price={item.price}
                  handleClose={this.props.handleClose}
                />
                <div className="mx-3 pt-2">
                  {item.addOns.map((size, index) => (
                    <AddonOption
                      key={`addonTypes-${index}`}
                      size={size}
                      index={index}
                      count={count}
                      currencySymbol={product.currencySymbol}
                      handleCheckboxChange={this.handleCheckboxChange}
                      handleRadioChange={this.handleRadioChange}
                    />
                  ))}
                </div>
                <div className="dialog-footer px-3 pb-2">
                  <span className="heading">{item.productName}</span>
                  <div className="d-flex justify-content-between align-items-center dialog-button py-1 px-2 mt-2">
                    <div>
                      <span>Total Price:</span>
                      <span className="ml-2">{product.currencySymbol}</span>
                      <span>{this.state.totalPrice}</span>
                    </div>
                    <div>Add Item</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </Dialog>

        <style jsx>
          {`
            :global(.option-select-dialog > div:nth-child(3) > div) {
              border-radius: 0px !important;
            }
            .dialog-footer {
              position: sticky;
              bottom: 0px;
              background: white;
            }
            .heading {
              font-family: ${FONT_FAMILY};
              font-size: 14px;
            }
            .dialog-button {
              font-family: ${FONT_FAMILY};
              // font-weight: 500;
              font-size: 16px;
              background-color: rgb(255, 205, 0);
              transition: box-shadow 200ms ease;
            }
            .dialog-button:hover {
              box-shadow: #0000001c 0px 0px 3px 1px;
            }
          `}
        </style>
      </div>
    );
  }
}

export default AddonDialog;
