import React from "react";
import Button from "@material-ui/core/Button";
import Dialog from "@material-ui/core/Dialog";
import DialogActions from "@material-ui/core/DialogActions";
import DialogContent from "@material-ui/core/DialogContent";
import DialogContentText from "@material-ui/core/DialogContentText";
import DialogTitle from "@material-ui/core/DialogTitle";
import _JSXStyle from "styled-jsx/style";
import Radio from "@material-ui/core/Radio";
// import RadioGroup from "@material-ui/core/RadioGroup";
import { RadioGroup } from "@material-ui/core";
import FormControlLabel from "@material-ui/core/FormControlLabel";
import FormControl from "@material-ui/core/FormControl";
import Checkbox from "@material-ui/core/Checkbox";
import { CROSS, FONT_FAMILY } from "../../lib/config";
import Snackbar from "../../components/snackbar-new/snackbar";

class CartAddonDialog extends React.Component {
  state = {
    scroll: "paper",
    value: "size",
    product: [],
    price: 0,
    newAddons: [],
    finalAddonsArray: [{ addOnGroup: [] }],
    SelectedAddons: [],
  };

  componentDidMount = () => {
    if (
      this.props.addOn &&
      this.props.addOn.length > 0 &&
      this.props.addOn[0].addOns &&
      this.props.addOn[0].addOns.length > 0
    ) {
      let finalAddonsArray = [...this.state.finalAddonsArray];
      finalAddonsArray[0].id = this.props.addOn[0].addOns[0].unitAddOnId;
      this.setState({
        finalAddonsArray,
      });
    }

    const { product } = this.props;
    let price =
      product &&
      product.selectedAddOns.reduce((total, num) => {
        return total + parseInt(num.price);
      }, 0);

    let SelectedAddons =
      product && product.addOns
        ? product.addOns.map(
            (data) =>
              data.addOnGroup &&
              data.addOnGroup.map((innnderdata) => {
                return innnderdata;
              })
          )
        : "";
    SelectedAddons = (SelectedAddons && SelectedAddons[0]) || [];
    this.setState(
      {
        SelectedAddons: SelectedAddons,
        price,
        product: [...(product && product.selectedAddOns)],
      },
      () => {}
    );
  };

  //function for radio button
  handleChange = (item, groupName, event) => {
    let newAddons = [...this.state.newAddons];
    let finalAddonsArray = [...this.state.finalAddonsArray];
    let newAddons1 = finalAddonsArray[0].addOnGroup;
    let productPrice = this.state.price;
    let i = newAddons.findIndex((item) => item.name == groupName);

    if (
      this.props.addOn &&
      this.props.addOn.length > 0 &&
      this.props.addOn[0].addOns &&
      this.props.addOn[0].addOns.length > 0
    ) {
      finalAddonsArray[0].id = this.props.addOn[0].addOns[0].unitAddOnId;
    }

    if (i == -1) {
      let obj = {};
      let newArr = [];
      obj["name"] = groupName;

      productPrice = productPrice + Number(item.price);
      newArr.push(item);

      obj["addOnGroup"] = newArr;
      newAddons1.push(event.target.value);
      newAddons.push(obj);
    } else {
      productPrice = productPrice - Number(newAddons[i].addOnGroup[0].price);
      productPrice = productPrice + Number(item.price);
      let newIndex = newAddons1.indexOf(event.target.value);
      newAddons1.splice(newIndex, 1);
      newAddons[i].addOnGroup[0] = item;
    }

    finalAddonsArray[0].addOnGroup = newAddons1;
    this.setState({ newAddons, price: productPrice, finalAddonsArray });
  };

  //Function for checkbox
  handleCheck = (check, item, maximumLimit, miscIndex) => {
    let finalAddonsArray = [...this.state.finalAddonsArray];

    let newAddons = finalAddonsArray[0].addOnGroup;
    this.setState({ name: event.target.checked });

    let name = item.name;
    let price = item.price;
    let id = item.id;
    if (
      this.props.addOn &&
      this.props.addOn.length > 0 &&
      this.props.addOn[0].addOns &&
      this.props.addOn[0].addOns.length > 0
    ) {
      finalAddonsArray[0].id = this.props.addOn[0].addOns[0].unitAddOnId;
    }

    // Showing Selected Value for Cart Module
    let temppayload = [...this.state.SelectedAddons];
    let elementIndex = temppayload.findIndex((data) => {
      return data === id;
    });

    elementIndex == -1
      ? temppayload.push(id)
      : temppayload.splice(elementIndex, 1);

    this.setState({
      SelectedAddons: temppayload,
    });

    if (maximumLimit <= this.state.product.length + 1) {
      this.setState({
        open: false,
        variant: "error",
        usermessage: "You have reached maximum limits off Addon's",
      });
    }

    if (event.target.checked) {
      newAddons.push(id);
      finalAddonsArray[0].addOnGroup = newAddons;
      this.state.product.push({ name, price, id, miscIndex });
      let productPrice = this.state.price;
      let productPrice1 = productPrice + Number(price);
      this.setState({
        price: productPrice1,
        finalAddonsArray,
      });
    } else {
      let index = newAddons.indexOf(id);
      newAddons.splice(index, 1);
      finalAddonsArray[0].addOnGroup = newAddons;
      let productPrice = this.state.price;
      let productPrice1 = productPrice - Number(price);
      this.setState({ price: productPrice1 });
      let product = this.state.product.findIndex((x) => x.id == id);
      if (product > -1) {
        const productArray = [...this.state.product];
        productArray.splice(product, 1);
        this.setState({
          product: productArray,
          finalAddonsArray,
        });
      }
    }
  };

  miscConditionCheck = (condition, index) => {
    const { SelectedAddons } = this.state;
    if (SelectedAddons.length === 4) {
      if (condition) {
        return false;
      } else {
        return true;
      }
    } else {
      return false;
    }
  };

  render() {
    const { customItem, product } = this.props;
    const { newAddons, SelectedAddons } = this.state;

    return (
      <div className="dialogWidth">
        <Dialog
          open={this.props.OpenCartDialog}
          onClose={this.handleClose}
          scroll={this.state.scroll}
          aria-labelledby="alert-dialog-title"
          aria-describedby="alert-dialog-description"
        >
          {this.props.addOn.map((item, index) => (
            <div className="p-2" key={index}>
              <div className="col-12 sticky dialogBorder">
                <div className="row w-100 crossMark justify-content-center">
                  <div className="col-10 pl-0">
                    <h6 className="mb-1 font-weight-bold">
                      {item.productName}
                    </h6>
                    <h6 className="m-0 recPrice">
                      {item.currency} {item.price}
                    </h6>
                  </div>
                  <div className="col-2 text-right pr-0">
                    <img
                      src={CROSS}
                      onClick={this.props.handleCloseCartAddons}
                      style={{ cursor: "pointer" }}
                      alt=""
                    />
                  </div>
                </div>
              </div>

              <DialogContent>
                <DialogContentText id="alert-dialog-description">
                  {/* Addons data */}
                  {item.addOns.map((size, index) => (
                    <div>
                      <div className="row align-items-center">
                        <h6
                          className="mt-3 pl-3 addons_title"
                          key={"addOn" + index}
                        >
                          {size.groupName}
                        </h6>
                        {size.mandatory == 1 && (
                          <span className="mt-3 ml-2 ">*</span>
                        )}
                      </div>
                      {size.maximumLimit > 0 ? (
                        <p className="mb-1 recPrice">
                          you can choose minimum {size.minimumLimit} to maximum{" "}
                          {size.maximumLimit} options
                        </p>
                      ) : (
                        <p className="mb-1"></p>
                      )}

                      {/* Addons Radio / Checkbox Module */}
                      <div>
                        {size.maximumLimit > 1 ? ( // CheckBox Module
                          <div>
                            {size.addOns.map((item, miscIndex) => (
                              <div className="d-flex justify-content-between align-items-center customCheck">
                                <FormControlLabel
                                  control={
                                    <Checkbox
                                      onChange={() =>
                                        this.handleCheck(
                                          "checkedB",
                                          item,
                                          size.maximumLimit,
                                          miscIndex
                                        )
                                      }
                                      value={item.name}
                                      checked={
                                        SelectedAddons.includes(item.id)
                                          ? true
                                          : false
                                      }
                                      disabled={this.miscConditionCheck(
                                        SelectedAddons.includes(item.id),
                                        miscIndex
                                      )}
                                    />
                                  }
                                  label={item.name}
                                  className="checked"
                                />

                                <div className="rareDesc mb-0">
                                  {" "}
                                  {item.currencySymbol}
                                  {item.price}
                                </div>
                              </div>
                            ))}
                          </div>
                        ) : (
                          <div>
                            {size.addOns.map((
                              item // Radio Module
                            ) => (
                              <div className="d-flex justify-content-between align-items-center customRadio">
                                <FormControl component="fieldset">
                                  <RadioGroup
                                    aria-label={size.groupName}
                                    name={size.groupName}
                                    value={
                                      newAddons.length > 0 &&
                                      newAddons.findIndex(
                                        (item) => item.name == size.groupName
                                      ) != -1 &&
                                      newAddons[
                                        newAddons.findIndex(
                                          (item) => item.name == size.groupName
                                        )
                                      ].addOnGroup[0].id
                                    }
                                    onChange={() =>
                                      this.handleChange(
                                        item,
                                        size.groupName,
                                        event
                                      )
                                    }
                                  >
                                    <FormControlLabel
                                      className="radioBtn mb-0"
                                      value={item.id}
                                      control={
                                        <Radio
                                          checked={
                                            SelectedAddons.includes(item.id)
                                              ? true
                                              : false
                                          }
                                        />
                                      }
                                      label={item.name}
                                    />
                                  </RadioGroup>
                                </FormControl>
                                {item.price > 0 && (
                                  <div class="rareDesc mb-0">
                                    {item.currencySymbol} {item.price}
                                  </div>
                                )}
                              </div>
                            ))}
                          </div>
                        )}
                      </div>
                    </div>
                  ))}
                </DialogContentText>
              </DialogContent>

              {/* Button Module */}
              <DialogActions className="addItemBtm">
                <div className="my-1">
                  <div className="row w-100 mb-1 m-0 justify-content-between">
                    <div className="col">
                      <p className=" mb-1" style={{ fontSize: "15px" }}>
                        {item.productName}
                      </p>
                    </div>
                    <div className="col-auto">
                      {this.state.product.length > 0 && (
                        <p className="mb-1" style={{ fontSize: "15px" }}>
                          {` + ${this.state.product.length} Addon's`}
                        </p>
                      )}
                    </div>
                  </div>
                  <div className="col-12 footer py-2 backgroundBg">
                    <div className="row item_data">
                      <div className="col-6">
                        <h6 className="text-uppercase mb-0">
                          Item total : {this.props.product.currencySymbol}
                          {this.state.price}
                        </h6>
                      </div>

                      {/* Cart Addons Check  */}
                      <div className="col-6 text-right">
                        <h6
                          onClick={() => {
                            customItem &&
                            customItem.action &&
                            customItem.action == 2
                              ? this.props.handleAddItemCart(
                                  this.props.product,
                                  5,
                                  customItem.modifyOperator,
                                  customItem.qty,
                                  this.state.finalAddonsArray
                                )
                              : this.props.handleAddItemCart(
                                  this.props.product,
                                  1,
                                  null,
                                  null,
                                  this.state.finalAddonsArray
                                );
                          }}
                          className="text-uppercase mb-0 cursor"
                        >
                          Update Item
                        </h6>
                      </div>
                    </div>
                  </div>
                </div>
              </DialogActions>
            </div>
          ))}
        </Dialog>

        <Snackbar
          type={this.state.variant}
          message={this.state.usermessage}
          open={this.state.open}
          onClose={this.handleSnackbarClose}
        />
        <style jsx>
          {`
            .backgroundBg {
              background: #ffcd00;
            }
            .cursor {
              cursor: pointer;
            }
            :global(.addItemBtm) {
              position: sticky;
              bottom: 0;
              background: #fff;
            }
            .addons_title {
              //font-weight: 600;
            }
            :global(.MuiDialogContent-root) {
              padding: 8px 15px !important;
            }
            .footer {
              width: 540px !important;
              height: 35px !important;
            }
            .item_data {
              justify-content: space-between;
            }
            .rareDesc {
              white-space: nowrap;
              overflow: hidden;
              text-overflow: ellipsis;
              -webkit-line-clamp: 2;
              display: -webkit-box;
              -webkit-box-orient: vertical;
            }
            .sticky {
              position: sticky;
              top: 0;
              background: #fff;
              z-index: 20 !important;
            }
            .crossMark {
              justify-content: flex-end;
              margin: 0 !important;
              padding: 10px 0;
            }
            .dialogBorder {
              border-bottom: 0.5px solid rgb(243, 236, 236) !important;
            }
            :global(.customCheck > label) {
              margin-bottom: 0px !important;
            }
            :global(.customRadio div) {
              text-transform: capitalize;
              font-size: 14px !important;
              opacity: 0.8;
              font-family: ${FONT_FAMILY};
            }
            :global(.radioBtn span span) {
              color: #541871 !important;
            }
            :global(.radioBtn .MuiTypography-body1) {
              text-transform: capitalize;
              font-size: 14px !important;
              opacity: 0.8;
              font-family: ${FONT_FAMILY};
            }
            :global(.checked .MuiTypography-body1) {
              color: black !important;
              opacity: 0.8;
              font-size: 14px;
              font-family: ${FONT_FAMILY};
            }
            :global(.checked span) {
              color: #541871 !important;
            }
            .recPrice {
              font-size: 13px;
              color: #9faab7;
              opacity: 0.9;
            }
          `}
        </style>
      </div>
    );
  }
}

export default CartAddonDialog;
