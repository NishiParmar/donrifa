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
import Snackbar from "../snackbar-new/snackbar";

class AddonDialog extends React.Component {
  state = {
    scroll: "paper",
    value: "size",
    product: [],
    price: 0,
    newAddons: [],
    finalAddonsArray: [],
    SelectedAddons: [],
    open: false,
    SelectedToppings: [],
    isSubChildChange: false,
    requireAddsOnCount: 0,
    requireAddson: [],
  };

  componentDidMount = async () => {
    if (
      this.props.addOn &&
      this.props.addOn.length > 0 &&
      this.props.addOn[0].addOns &&
      this.props.addOn[0].addOns.length > 0
    ) {
      // let finalAddonsArray = [...this.state.finalAddonsArray];
      // finalAddonsArray[0].id = this.props.addOn[0].addOns[0].unitAddOnId;
      let unitPrice = this.props.addOn[0].price;
      this.setState(
        {
          finalAddonsArray: [],
          price: unitPrice,
        },
        async () => {
          let SelectedAddons = [];
          for (
            let index = 0;
            index < this.props.product.addOns.length;
            index++
          ) {
            for (
              let ind = 0;
              ind < this.props.product.addOns[index].addOnGroup.length;
              ind++
            ) {
              SelectedAddons.push(
                this.props.product.addOns[index].addOnGroup[ind]
              );
            }
          }

          // SelectedAddons = (SelectedAddons && SelectedAddons[0]) || [];

          // let counter = 0;
          // let configObj = [];
          // let mData = this.props.addOn[0].addOns;
          // for (let index = 0; index < mData.length; index++) {
          //   let idArray = [];
          //   if(mData[index].maximumLimit <= 1){
          //     for (let ind = 0; ind < mData[index].addOns.length; ind++) {
          //       idArray.push(mData[index].addOns[ind].id);
          //       if(SelectedAddons.includes(mData[index].addOns[ind].id)){
          //         let mkObj = {target : {value : mData[index].addOns[ind].id }};
          //         await this.handleChangeForm(mData[index].addOns[ind],mData[index].groupName,mkObj,mData[index].unitAddOnId);
          //       }
          //     }
          //   }else{
          //     for (let ind = 0; ind < mData[index].addOns.length; ind++) {
          //       idArray.push(mData[index].addOns[ind].id);
          //       if( SelectedAddons.findIndex((item) => item == mData[index].addOns[ind].id) >= 0){
          //         let mkObj = {target : {checked : true }};
          //         await this.handleCheckFrom(mData[index].addOns[ind],mData[index].maximumLimit,ind,mkObj,mData[index].unitAddOnId);
          //       }
          //     }
          //   }
          //   configObj.push({
          //     ids : idArray,
          //     gName : mData[index].groupName,
          //     limit : mData[index].minimumLimit
          //   })
          //   counter = counter + mData[index].minimumLimit;
          // }
          // this.setState({requireAddsOnCount : counter});

          let counter = 0;
          let configObj = [];
          for (let ii = 0; ii < this.props.addOn.length; ii++) {
            let mData = this.props.addOn[ii].addOns;
            for (let index = 0; index < mData.length; index++) {
              let idArray = [];
              if (mData[index].maximumLimit <= 1) {
                for (let ind = 0; ind < mData[index].addOns.length; ind++) {
                  idArray.push(mData[index].addOns[ind].id);
                  if (SelectedAddons.includes(mData[index].addOns[ind].id)) {
                    let mkObj = {
                      target: { value: mData[index].addOns[ind].id },
                    };
                    await this.handleChangeForm(
                      mData[index].addOns[ind],
                      mData[index].groupName,
                      mkObj,
                      mData[index].unitAddOnId
                    );
                  }
                }
              } else {
                for (let ind = 0; ind < mData[index].addOns.length; ind++) {
                  idArray.push(mData[index].addOns[ind].id);
                  if (
                    SelectedAddons.findIndex(
                      (item) => item == mData[index].addOns[ind].id
                    ) >= 0
                  ) {
                    let mkObj = { target: { checked: true } };
                    await this.handleCheckFrom(
                      mData[index].addOns[ind],
                      mData[index].maximumLimit,
                      ind,
                      mkObj,
                      mData[index].unitAddOnId
                    );
                  }
                }
              }
              configObj.push({
                ids: idArray,
                gName: mData[index].groupName,
                limit: mData[index].minimumLimit,
              });
              counter = counter + mData[index].minimumLimit;
            }
          }
          this.setState({
            requireAddsOnCount: counter,
            requireAddson: configObj,
          });
        }
      );
    }
  };

  checkAddOnList = () => {};

  handleResetOnAddson = () => {
    this.setState({
      scroll: "paper",
      value: "size",
      product: [],
      price: 0,
      newAddons: [],
      finalAddonsArray: [],
      SelectedAddons: [],
      open: false,
      SelectedToppings: [],
    });
  };

  //function for radio button
  handleChangeForm = async (item, groupName, event, addsOnId) => {
    if (groupName == "Sizes") {
      await this.props.changeAddsOn(
        item.id,
        this.props.product.centralProductId
      );
      await this.handleResetOnAddson();
    }

    let newAddons = [...this.state.newAddons];
    let finalAddonsArray = [...this.state.finalAddonsArray];

    let newAddons1 = {
      addOnGroup: [event.target.value],
      id: addsOnId,
    };

    let ii = finalAddonsArray.findIndex((item) => item.id == addsOnId);
    if (ii >= 0) {
      finalAddonsArray.splice(ii, 1);
    }

    // let newAddons1 = finalAddonsArray[0].addOnGroup;

    let productPrice = this.state.price;
    let i = newAddons.findIndex((item) => item.name == groupName);

    // let newAddons = [...this.state.newAddons];
    // let finalAddonsArray = [...this.state.finalAddonsArray];
    // let newAddons1 = finalAddonsArray[0].addOnGroup;
    // let productPrice = this.state.price;
    // let i = newAddons.findIndex((item) => item.name == groupName);
    // if (
    //   this.props.addOn &&
    //   this.props.addOn.length > 0 &&
    //   this.props.addOn[0].addOns &&
    //   this.props.addOn[0].addOns.length > 0
    // ) {
    //   finalAddonsArray[0].id = this.props.addOn[0].addOns[0].unitAddOnId;
    // }

    if (i == -1) {
      let obj = {};
      let newArr = [];
      productPrice = productPrice + Number(item.price);
      newArr.push(item);
      obj["name"] = groupName;
      obj["addOnGroup"] = newArr;
      // newAddons1.push(event.target.value);
      newAddons.push(obj);
    } else {
      productPrice = productPrice - Number(newAddons[i].addOnGroup[0].price);
      productPrice = productPrice + Number(item.price);
      // let pastId = newAddons.find((item) => item.name == groupName).addOnGroup[0].id;
      // let newIndex = newAddons1.indexOf(pastId);
      // newAddons1.splice(newIndex, 1);
      // newAddons1.push(item.id);
      newAddons[i].addOnGroup[0] = item;
    }
    // finalAddonsArray[0].addOnGroup = newAddons1;
    // this.props.addonsFromRestuarantBodyFunc(finalAddonsArray);
    finalAddonsArray.push(newAddons1);
    await this.setState({
      newAddons,
      price: productPrice,
      finalAddonsArray,
    });
    // this.setState({ newAddons, price: productPrice, finalAddonsArray });
  };

  //function for radio button
  handleChange = async (item, groupName, event, addsOnId) => {
    if (groupName == "Sizes") {
      await this.props.changeAddsOn(
        item.id,
        this.props.product.centralProductId
      );
      await this.handleResetOnAddson();

      let counter = 0;
      let configObj = [];
      for (let index = 0; index < this.props.addOn.length; index++) {
        for (let ind = 0; ind < this.props.addOn[index].addOns.length; ind++) {
          let idArray = [];
          for (
            let i = 0;
            i < this.props.addOn[index].addOns[ind].addOns.length;
            i++
          ) {
            idArray.push(this.props.addOn[index].addOns[ind].addOns[i].id);
          }
          configObj.push({
            ids: idArray,
            gName: this.props.addOn[index].addOns[ind].groupName,
            limit: this.props.addOn[index].addOns[ind].minimumLimit,
          });
          counter = this.props.addOn[index].addOns[ind].minimumLimit + counter;
        }
      }
      this.setState({
        requireAddsOnCount: counter,
        requireAddson: configObj,
        isSubChildChange: true,
      });
    }

    let newAddons = [...this.state.newAddons];
    let finalAddonsArray = [...this.state.finalAddonsArray];

    let newAddons1 = {
      addOnGroup: [event.target.value],
      id: addsOnId,
    };

    let ii = finalAddonsArray.findIndex((item) => item.id == addsOnId);
    if (ii >= 0) {
      finalAddonsArray.splice(ii, 1);
    }

    // let newAddons1 = finalAddonsArray[0].addOnGroup;

    let productPrice = this.state.price;
    let i = newAddons.findIndex((item) => item.name == groupName);

    // let newAddons = [...this.state.newAddons];
    // let finalAddonsArray = [...this.state.finalAddonsArray];
    // let newAddons1 = finalAddonsArray[0].addOnGroup;
    // let productPrice = this.state.price;
    // let i = newAddons.findIndex((item) => item.name == groupName);
    // if (
    //   this.props.addOn &&
    //   this.props.addOn.length > 0 &&
    //   this.props.addOn[0].addOns &&
    //   this.props.addOn[0].addOns.length > 0
    // ) {
    //   finalAddonsArray[0].id = this.props.addOn[0].addOns[0].unitAddOnId;
    // }

    if (i == -1) {
      let obj = {};
      let newArr = [];
      productPrice = productPrice + Number(item.price);
      newArr.push(item);
      obj["name"] = groupName;
      obj["addOnGroup"] = newArr;
      // newAddons1.push(event.target.value);
      newAddons.push(obj);
    } else {
      productPrice = productPrice - Number(newAddons[i].addOnGroup[0].price);
      productPrice = productPrice + Number(item.price);
      // let pastId = newAddons.find((item) => item.name == groupName).addOnGroup[0].id;
      // let newIndex = newAddons1.indexOf(pastId);
      // newAddons1.splice(newIndex, 1);
      // newAddons1.push(item.id);
      newAddons[i].addOnGroup[0] = item;
    }
    // finalAddonsArray[0].addOnGroup = newAddons1;
    // this.props.addonsFromRestuarantBodyFunc(finalAddonsArray);
    finalAddonsArray.push(newAddons1);
    await this.setState(
      {
        newAddons,
        price: productPrice,
        finalAddonsArray,
      },
      () => {
        setTimeout(() => {
          if (groupName == "Sizes") {
            for (let index = 0; index < this.props.addOn.length; index++) {
              for (
                let ind = 0;
                ind < this.props.addOn[index].addOns.length;
                ind++
              ) {
                if (
                  this.props.addOn[index].addOns[ind].groupName != "Sizes" &&
                  this.props.addOn[index].addOns[ind].minimumLimit == 0 &&
                  this.props.addOn[index].addOns[ind].mandatory == 1
                ) {
                  let event = {
                    target: {
                      value: this.props.addOn[index].addOns[ind].addOns[0].id,
                    },
                  };
                  let item = this.props.addOn[index].addOns[ind].addOns[0];
                  let groupName = this.props.addOn[index].addOns[ind].groupName;
                  let addsOnId = this.props.addOn[index].addOns[ind]
                    .unitAddOnId;

                  let newAddons = [...this.state.newAddons];
                  let finalAddonsArray = [...this.state.finalAddonsArray];

                  let newAddons1 = {
                    addOnGroup: [event.target.value],
                    id: addsOnId,
                  };
                  let productPrice = this.state.price;
                  let obj = {};
                  let newArr = [];
                  productPrice = productPrice + Number(item.price);
                  newArr.push(item);
                  obj["name"] = groupName;
                  obj["addOnGroup"] = newArr;
                  newAddons.push(obj);

                  finalAddonsArray.push(newAddons1);
                  // this.props.addonsFromRestuarantBodyFunc(finalAddonsArray);
                  this.setState({
                    newAddons,
                    price: productPrice,
                    finalAddonsArray,
                  });
                }
              }
            }
          }
        }, 2000);
      }
    );
    // this.setState({ newAddons, price: productPrice, finalAddonsArray });
  };

  // Function for the Notification (Snakbar)
  handleSnackbarClose = (reason) => {
    if (reason === "clickaway") {
      return;
    }
    this.setState({ open: false });
  };

  //Function for checkbox
  handleCheckFrom = async (item, maximumLimit, miscIndex, event, addsOnId) => {
    // new one
    const { SelectedToppings } = this.state;
    let temphandle = [];
    let localSelectedToppings = [...SelectedToppings];
    if (event.target.checked) {
      localSelectedToppings.push(item);
      this.setState(
        {
          SelectedToppings: localSelectedToppings,
        },
        () => {
          if (maximumLimit <= this.state.SelectedToppings.length) {
            this.setState({
              // open: true,
              variant: "error",
              usermessage: "You have reached maximum limits off Addon's",
            });
          }
        }
      );
    } else {
      temphandle = localSelectedToppings.filter(
        (check) => item.name !== check.name
      );
      this.setState({
        SelectedToppings: temphandle,
      });
    }

    // older one

    let finalAddonsArray = [...this.state.finalAddonsArray];
    let ii = finalAddonsArray.findIndex((item) => item.id == addsOnId);
    let newAddons = [];
    if (ii >= 0) {
      newAddons = finalAddonsArray[ii].addOnGroup;
    }

    // let finalAddonsArray = [...this.state.finalAddonsArray];
    // let newAddons = finalAddonsArray[0].addOnGroup;

    this.setState({ name: event.target.checked });
    let name = item.name;
    let price = item.price;
    let id = item.id;
    // if (
    //   this.props.addOn &&
    //   this.props.addOn.length > 0 &&
    //   this.props.addOn[0].addOns &&
    //   this.props.addOn[0].addOns.length > 0
    // ) {
    //   finalAddonsArray[0].id = this.props.addOn[0].addOns[0].unitAddOnId;
    // }

    if (event.target.checked) {
      newAddons.push(id);
      // finalAddonsArray[0].addOnGroup = newAddons;
      this.state.product.push({ name, price, id, miscIndex });
      let productPrice = this.state.price;
      let productPrice1 = productPrice + Number(price);

      let newAddons1 = null;
      if (ii >= 0) {
        newAddons1 = {
          addOnGroup: finalAddonsArray[ii].addOnGroup,
          id: addsOnId,
        };
        // newAddons1.addOnGroup.push(item.id);
        finalAddonsArray.splice(ii, 1);
      } else {
        newAddons1 = {
          addOnGroup: [item.id],
          id: addsOnId,
        };
      }
      finalAddonsArray.push(newAddons1);

      await this.setState({
        price: productPrice1,
        finalAddonsArray,
      });
    } else {
      let index = newAddons.indexOf(id);
      newAddons.splice(index, 1);
      // finalAddonsArray[0].addOnGroup = newAddons;
      let productPrice = this.state.price;
      let productPrice1 = productPrice - Number(price);
      this.setState({ price: productPrice1 });
      let product = this.state.product.findIndex((x) => x.id == id);
      if (product > -1) {
        const productArray = [...this.state.product];
        productArray.splice(product, 1);

        let newAddons1 = {
          addOnGroup: [],
          id: addsOnId,
        };

        if (ii >= 0) {
          newAddons1 = {
            addOnGroup: finalAddonsArray[ii].addOnGroup,
            id: addsOnId,
          };
          let removeindxe = newAddons1.addOnGroup.findIndex(
            (ite) => ite == item.id
          );
          if (removeindxe >= 0) {
            newAddons1.addOnGroup.splice(removeindxe, 1);
          }
          finalAddonsArray[ii] = newAddons1;
        }

        await this.setState({
          product: productArray,
          finalAddonsArray,
        });
      }
    }

    // this.props.addonsFromRestuarantBodyFunc(finalAddonsArray);
  };

  //Function for checkbox
  handleCheck = async (item, maximumLimit, miscIndex, event, addsOnId) => {
    // new one
    const { SelectedToppings } = this.state;
    let temphandle = [];
    let localSelectedToppings = [...SelectedToppings];
    if (event.target.checked) {
      localSelectedToppings.push(item);
      this.setState(
        {
          SelectedToppings: localSelectedToppings,
        },
        () => {
          if (maximumLimit <= this.state.SelectedToppings.length) {
            this.setState({
              // open: true,
              variant: "error",
              usermessage: "You have reached maximum limits off Addon's",
            });
          }
        }
      );
    } else {
      temphandle = localSelectedToppings.filter(
        (check) => item.name !== check.name
      );
      this.setState({
        SelectedToppings: temphandle,
      });
    }

    // older one

    let finalAddonsArray = [...this.state.finalAddonsArray];
    let ii = finalAddonsArray.findIndex((item) => item.id == addsOnId);
    let newAddons = [];
    if (ii >= 0) {
      newAddons = finalAddonsArray[ii].addOnGroup;
    }

    // let finalAddonsArray = [...this.state.finalAddonsArray];
    // let newAddons = finalAddonsArray[0].addOnGroup;

    this.setState({ name: event.target.checked });
    let name = item.name;
    let price = item.price;
    let id = item.id;
    // if (
    //   this.props.addOn &&
    //   this.props.addOn.length > 0 &&
    //   this.props.addOn[0].addOns &&
    //   this.props.addOn[0].addOns.length > 0
    // ) {
    //   finalAddonsArray[0].id = this.props.addOn[0].addOns[0].unitAddOnId;
    // }

    if (event.target.checked) {
      newAddons.push(id);
      // finalAddonsArray[0].addOnGroup = newAddons;
      this.state.product.push({ name, price, id, miscIndex });
      let productPrice = this.state.price;
      let productPrice1 = productPrice + Number(price);

      let newAddons1 = null;
      if (ii >= 0) {
        newAddons1 = {
          addOnGroup: finalAddonsArray[ii].addOnGroup,
          id: addsOnId,
        };
        // newAddons1.addOnGroup.push(item.id);
        finalAddonsArray.splice(ii, 1);
      } else {
        newAddons1 = {
          addOnGroup: [item.id],
          id: addsOnId,
        };
      }
      finalAddonsArray.push(newAddons1);

      await this.setState({
        price: productPrice1,
        finalAddonsArray,
      });
    } else {
      let index = newAddons.indexOf(id);
      newAddons.splice(index, 1);
      // finalAddonsArray[0].addOnGroup = newAddons;
      let productPrice = this.state.price;
      let productPrice1 = productPrice - Number(price);
      this.setState({ price: productPrice1 });
      let product = this.state.product.findIndex((x) => x.id == id);
      if (product > -1) {
        const productArray = [...this.state.product];
        productArray.splice(product, 1);

        let newAddons1 = {
          addOnGroup: [],
          id: addsOnId,
        };

        if (ii >= 0) {
          newAddons1 = {
            addOnGroup: finalAddonsArray[ii].addOnGroup,
            id: addsOnId,
          };
          let removeindxe = newAddons1.addOnGroup.findIndex(
            (ite) => ite == item.id
          );
          if (removeindxe >= 0) {
            newAddons1.addOnGroup.splice(removeindxe, 1);
          }
          finalAddonsArray[ii] = newAddons1;
        }

        await this.setState({
          product: productArray,
          finalAddonsArray,
        });
      }
    }

    // this.props.addonsFromRestuarantBodyFunc(finalAddonsArray);
  };

  miscConditionCheck = (limit, index) => {
    let temp;
    if (limit < this.state.product.length + 1) {
      this.state.product.map((check) => {
        if (index === check.miscIndex) {
          temp = false;
        }
      });
      return temp === undefined ? true : temp;
    } else {
      return false;
    }
  };

  resetHendler = (data) => {
    const productPrice = this.state.price;
    let productPrice1 = productPrice;
    const mNewAddons = [...this.state.newAddons];
    const mFinalAddonsArray = [...this.state.finalAddonsArray];
    const newAddonsIndex = mNewAddons.findIndex(
      (list) => list.name == data.groupName
    );
    const finalAddonsArrayIndex = mFinalAddonsArray.findIndex(
      (list) => list.id == data.unitAddOnId
    );

    if (newAddonsIndex >= 0) {
      mNewAddons.splice(newAddonsIndex, 1);
    }

    if (finalAddonsArrayIndex >= 0) {
      const addOnsId = mFinalAddonsArray[finalAddonsArrayIndex].addOnGroup[0];
      let addOnsData = data.addOns.findIndex((list) => list.id == addOnsId);
      if (addOnsData >= 0) {
        addOnsData = data.addOns[addOnsData];
        productPrice1 = productPrice - Number(addOnsData.price);
      }

      mFinalAddonsArray.splice(finalAddonsArrayIndex, 1);
    }

    this.setState({
      price: productPrice1,
      newAddons: mNewAddons,
      finalAddonsArray: mFinalAddonsArray,
    });
  };

  checkIsValid = (selectedIdsArray) => {
    let mData = [...this.state.requireAddson];
    let validationArray = [];
    let message = "";
    let isValid = true;
    for (let index = 0; index < mData.length; index++) {
      let con = 0;
      for (let ind = 0; ind < mData[index].ids.length; ind++) {
        if (selectedIdsArray.includes(mData[index].ids[ind])) {
          con = con + 1;
        }
      }

      if (mData[index].limit <= con) {
        validationArray.push({
          status: true,
          name: mData[index].gName,
          req: 0,
        });
      } else {
        validationArray.push({
          status: false,
          name: mData[index].gName,
          req: mData[index].limit - con,
        });
        isValid = false;
        message = message + " ";
      }
    }

    return isValid;
  };

  render() {
    const { customItem, product } = this.props;
    const { newAddons, SelectedAddons } = this.state;

    let groupArray = this.state.newAddons.map((list) => list.name);

    let selectedIdsArray = [];
    for (let index = 0; index < this.state.finalAddonsArray.length; index++) {
      for (
        let ind = 0;
        ind < this.state.finalAddonsArray[index].addOnGroup.length;
        ind++
      ) {
        selectedIdsArray.push(
          this.state.finalAddonsArray[index].addOnGroup[ind]
        );
      }
    }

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
                    <h6 className=" font-weight-bold mb-1">
                      {item.productName}
                    </h6>
                    <h6 className="m-0 recPrice">
                      {item.currency} {item.price}
                    </h6>
                  </div>
                  <div className="col-2 text-right pr-0">
                    <img
                      src={CROSS}
                      onClick={this.props.handleClose}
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
                    <>
                      <div className="row align-items-center justify-content-between">
                        <div className="d-flex">
                          <h6
                            className="mt-3 pl-3 addons_title "
                            key={"addOn" + index}
                          >
                            {size.groupName}
                          </h6>
                          {size.mandatory == 1 && (
                            <span className="mt-3 ml-2 ">*</span>
                          )}
                        </div>
                        <div className="pr-3">
                          {size.maximumLimit <= 1 && size.mandatory == 0 ? (
                            <button
                              className="btn btn-warning"
                              disabled={!groupArray.includes(size.groupName)}
                              onClick={() => this.resetHendler(size)}
                            >
                              Reset
                            </button>
                          ) : null}
                        </div>
                      </div>
                      {size.maximumLimit > 1 ? (
                        <p className="mb-1 recPrice">
                          You can choose minimum {size.minimumLimit} to maximum{" "}
                          {size.maximumLimit} Addon's
                        </p>
                      ) : size.maximumLimit == 1 || size.mandatory == 1 ? (
                        <p className="mb-1 recPrice">you must choose 1 item.</p>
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
                                  onClick={() =>
                                    this.setState({
                                      open: this.miscConditionCheck(
                                        size.maximumLimit,
                                        miscIndex
                                      )
                                        ? true
                                        : false,
                                    })
                                  }
                                  control={
                                    <Checkbox
                                      onChange={(e) =>
                                        this.handleCheck(
                                          item,
                                          size.maximumLimit,
                                          miscIndex,
                                          e,
                                          size.unitAddOnId
                                        )
                                      }
                                      value={item.name}
                                      checked={
                                        selectedIdsArray.includes(item.id)
                                          ? true
                                          : false
                                      }
                                      disabled={this.miscConditionCheck(
                                        size.maximumLimit,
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
                              <div className="d-flex justify-content-between align-items-center">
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
                                        event,
                                        size.unitAddOnId
                                      )
                                    }
                                  >
                                    <FormControlLabel
                                      className="radioBtn mb-0"
                                      value={item.id}
                                      control={<Radio />}
                                      label={item.name}
                                    />
                                  </RadioGroup>
                                </FormControl>
                                {item.price >= 0 && (
                                  <div className="rareDesc mb-0">
                                    {item.currencySymbol} {item.price}
                                  </div>
                                )}
                              </div>
                            ))}
                          </div>
                        )}
                      </div>
                    </>
                  ))}
                </DialogContentText>
              </DialogContent>

              {/* Button Module */}
              <DialogActions className="addItemBtm">
                <div className="my-1 w-100">
                  {this.props.isMobile ? (
                    <div className="row w-100 mb-2 m-0 justify-content-between">
                      {this.state.product && this.state.product.length > 0 && (
                        <div>
                          {this.state.product.map((addOn, index) => (
                            <span
                              className="cartProductAttrs mb-0"
                              style={{ fontSize: "11px" }}
                            >
                              {addOn.name}{" "}
                              {this.state.product.length != index + 1 && ", "}
                            </span>
                          ))}
                        </div>
                      )}
                    </div>
                  ) : (
                    <div className="row w-100 mb-1 m-0 justify-content-between">
                      <div className="col">
                        <p className=" mb-1" style={{ fontSize: "15px" }}>
                          {item.productName}
                        </p>
                      </div>
                      <div className="col-auto">
                        {selectedIdsArray.length > 0 && (
                          <p className="mb-1" style={{ fontSize: "15px" }}>
                            {` + ${selectedIdsArray.length} Addon's`}
                          </p>
                        )}
                      </div>
                    </div>
                  )}
                  <div className="col-12 footer py-2 backgroundBg">
                    <div className="row item_data">
                      <div className="col d-flex align-items-center px-2 ">
                        <h6 className="text-uppercase mb-0">
                          Item total : {this.props.product.currencySymbol}{" "}
                          {this.state.price}
                        </h6>
                      </div>

                      {/* Cart Addons Check  */}
                      <div className="col-auto text-right d-flex align-items-center px-2">
                        <h6
                          onClick={() => {
                            this.checkIsValid(selectedIdsArray)
                              ? customItem &&
                                customItem.action &&
                                customItem.action == 2
                                ? this.props.handleAddItemCart(
                                    this.props.product,
                                    5,
                                    customItem.modifyOperator,
                                    customItem.qty,
                                    this.state.finalAddonsArray,
                                    this.state.isSubChildChange
                                  )
                                : this.props.handleAddItemCart(
                                    this.props.product,
                                    5,
                                    null,
                                    null,
                                    this.state.finalAddonsArray,
                                    this.state.isSubChildChange
                                  )
                              : this.setState({
                                  open: true,
                                  variant: "error",
                                  usermessage: "Add Required Addon's",
                                });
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
            :global(.MuiDialog-paper) {
              margin: ${this.props.isMobile ? "0px!important" : ""};
            }
            :global(.MuiDialog-scrollPaper) {
              align-items: ${this.props.isMobile ? "flex-end" : ""};
            }
            .cartProductAttrs {
              margin: 0;
              font-size: 12px;
              text-transform: capitalize;
              color: #979797;
            }
            .backgroundBg {
              background: #ffcd00;
              cursor: pointer;
              transition: box-shadow 200ms ease;
            }
            .backgroundBg:hover {
              box-shadow: 0px 0px 3px 1px #00000052;
            }
            .cursor {
              cursor: pointer;
            }
            :global(.addItemBtm) {
              position: sticky;
              bottom: 0;
              background: #fff;
              border-top: 0.5px solid rgb(243, 236, 236) !important;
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
              text-overflow: ellipsis;
              -webkit-line-clamp: 2;
              display: -webkit-box;
              -webkit-box-orient: vertical;
              font-family: ${FONT_FAMILY};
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

export default AddonDialog;

// {this.props.addOn.map((item,index)=>(
// <div>
// <h5 class="mb-1" key={"heading"+index}>{item.productName}</h5>
// </div>
// ))}

// let price1 =
// this.state.product.length > 1 &&
// this.state.product.forEach(item =>
// // Number(item.price)+Number(item.price)
// );
