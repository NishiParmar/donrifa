import React from "react";
import _JSXStyle from "styled-jsx/style";
import Radio from "@material-ui/core/Radio";
import RadioGroup from "@material-ui/core/RadioGroup";
import FormControlLabel from "@material-ui/core/FormControlLabel";
import FormControl from "@material-ui/core/FormControl";
import Checkbox from "@material-ui/core/Checkbox";

class ModalContent extends React.Component {
  state = { value: "size", product: [] };
  handleChange = (item, event) => {
    this.setState({ value: event.target.value });
  };

  handleCheck = (check, item) => {
    this.setState({ name: event.target.checked });
    let name = item.name;
    let price = item.price;
    if (event.target.checked) {
      this.state.product.push({ name, price });
    }

    let price1 =
      this.state.product.length > 1 &&
      this.state.product.forEach((item) =>
        // Number(item.price)+Number(item.price)
       {}
      );
  };

  render() {
    const { addOn } = this.props;

    return (
      <>
        {/* <div className="modal " id="cartModal"> */}
        <div className="modal" id="cartModal">
          <div className="modal-dialog modal-dialog-centered">
            <div className="modal-content">
              {/* Modal Header */}
              {this.props.addOn.map((item, index) => (
                <>
                  <div className="modal-header" key={"ad" + index}>
                    {/* heading */}
                    <div>
                      <h5 class="mb-1">{item.productName}</h5>
                    </div>
                    <button
                      type="button"
                      className="close"
                      data-dismiss="modal"
                    >
                      &times;
                    </button>
                  </div>
                  {/* Modal Header ends */}

                  {/* modal Body */}
                  <div className="modal-body">
                    {item.addOns.map((size, index) => (
                      <>
                        <h6 className="mt-3 " key={"addOn" + index}>
                          {size.groupName}
                        </h6>
                        {size.maximumLimit > 0 ? (
                          <p className="mb-1 recPrice">
                            you can choose uoto {size.maximumLimit} options
                          </p>
                        ) : (
                          <p className="mb-1"></p>
                        )}
                        <div>
                          {size.maximumLimit > 1 ? (
                            <>
                              {" "}
                              {size.addOns.map((item) => (
                                <div className="d-flex justify-content-between align-items-center">
                                  <FormControlLabel
                                    control={
                                      <Checkbox
                                        checked={this.state.checkedB}
                                        onChange={() =>
                                          this.handleCheck("checkedB", item)
                                        }
                                        value={item.name}
                                        color="primary"
                                      />
                                    }
                                    label={item.name}
                                    className="checked"
                                  />

                                  <div class="rareDesc mb-0">
                                    {" "}
                                    {item.currencySymbol}
                                    {item.price}
                                  </div>
                                </div>
                              ))}
                            </>
                          ) : (
                            <>
                              {" "}
                              {size.addOns.map((item) => (
                                <div className="d-flex justify-content-between align-items-center">
                                  <FormControl component="fieldset">
                                    <RadioGroup
                                      aria-label="filter"
                                      name={"filter" + index}
                                      value={this.state.value}
                                      onChange={() =>
                                        this.handleChange(item, event)
                                      }
                                    >
                                      <FormControlLabel
                                        className="radioBtn mb-0"
                                        value={item.name}
                                        control={<Radio />}
                                        label={item.name}
                                      />
                                    </RadioGroup>
                                  </FormControl>

                                  <div class="rareDesc mb-0">
                                    {" "}
                                    {item.currencySymbol}
                                    {item.price}
                                  </div>
                                </div>
                              ))}
                            </>
                          )}
                        </div>
                      </>
                    ))}
                  </div>
                  {/* modal Body */}

                  {/* modal Footer */}
                  <div className="modal-footer justify-content-start flex-column">
                    {/* <span className="rareDesc mb-2">Multigrain Bread</span> */}
                    <div className="col-12 py-2 backgroundBg">
                      <div className="row justify-content-between">
                        <div className="col-auto">
                          <h6 className="text-uppercase mb-0">
                            Item total : $ 160.00
                          </h6>
                        </div>
                        <div className="col-auto">
                          <h6
                            onClick={() =>
                              this.props.handleAddItem(this.props.product, 1)
                            }
                            className="text-uppercase mb-0 cursor"
                          >
                            Add Item
                          </h6>
                        </div>
                      </div>
                    </div>
                  </div>
                </>
              ))}
              {/* Modal Footer */}
            </div>
          </div>
        </div>
        <style jsx>{`
          .modal {
            overflow: hidden !important;
          }
          .modal .modal-header,
          .modal .modal-body,
          .modal .modal-footer {
            padding-left: 25px;
            padding-right: 25px;
          }
          .modal .modal-body {
            max-height: 300px;
            height: 100%;
            overflow: hidden;
            overflow-y: auto;
            padding-top: 0px;
          }
          .modal .modal-footer > * {
            margin: 0;
          }

          .recPrice {
            font-size: 13px;
            color: #9faab7;
            opacity: 0.9;
          }

          .cursor {
            cursor: pointer;
          }
          .backgroundBg {
            background: #ffcd00;
          }
          .rareDesc {
            white-space: nowrap;
            overflow: hidden;
            text-overflow: ellipsis;
            width: 250px;
            -webkit-line-clamp: 2;
            display: -webkit-box;
            -webkit-box-orient: vertical;
          }
          :global(.radioBtn span span) {
            color: #541871 !important;
          }
          :global(.radioBtn > span) {
            text-transform: capitalize;
            font-size: 14px !important;

            opacity: 0.8;
            font-family: "pedija-regular", sans-serif !important;
          }
          :global(.checked .MuiTypography-body1) {
            color: black !important;
            opacity: 0.8;
            font-size: 14px;

            font-family: "pedija-bold", sans-serif;
          }
          :global(.checked span) {
            color: #541871 !important;
          }
        `}</style>
      </>
    );
  }
}

export default ModalContent;

// { this.props.addOn.map((item, index) => (
//   <>
// <div className="modal-header">
//   <div>
//     <h5 class="mb-1">{item.productName}</h5>
//     <p class="recPrice mb-0">{item.currencySymbol} 150.00</p>
//   </div>
//   <button
//     type="button"
//     className="close"
//     data-dismiss="modal"
//   >
//     &times;
//   </button>
// </div>
// {/* Modal Header ends */}

// {/* modal Body */}
// <div className="modal-body">
//   <h6 className="mb-0">Bread*</h6>
//   <span className="rareDesc mb-3 d-block">
//     You can choose up to 1 option
//   </span>
//   <div>
//     <label className="itemContainer">
//       Multigrain Bread -{" "}
//       <span class="rareDesc mb-0">$ 10.00</span>
//       <input type="radio" checked="checked" name="radio" />
//       <span className="checkmark"></span>
//     </label>
//   </div>
// </div>
// {/* modal Body */}

// {/* modal Footer */}
// <div className="modal-footer justify-content-start flex-column">
//   <span className="rareDesc mb-2">Multigrain Bread</span>
//   <div className="col-12 py-2 backgroundBg">
//     <div className="row justify-content-between">
//       <div className="col-auto">
//         <h6 className="text-uppercase mb-0">
//           Item total : $ 160.00
//         </h6>
//       </div>
//       <div className="col-auto">
//         <h6
//           onClick={() =>
//             this.props.handleAddItem(props.product, 1)
//           }
//           data-dismiss="modal"
//           className="text-uppercase mb-0 cursor"
//         >
//           Add Item
//         </h6>
//       </div>
//     </div>
//   </div>
// </div>
//   </>
// ))}

{
  //   <label className="itemContainer">
  // Multigrain Bread -{" "}
  // <span class="rareDesc mb-0">$ 10.00</span>
  // <input type="radio" checked="checked" name="radio" />
  // <span className="checkmark"></span>
  // </label>
}
