import React, { Component } from "react";
import _JSXStyle from "styled-jsx/style";
import CheckoutCardDetail from "./checkoutCardDetail";
import { checkoutPage_shopping_bag2, THEME_COLOR } from "../../lib/config";
import { getCookie } from "../../lib/session";

class CheckoutSelectedItems extends Component {
  state = {
    itemsListCategory: [1, 2, 3, 4, 5, 6],
    itemList: [1, 2, 3, 4, 5, 6, 7, 8],
    viewAll: false,
    indexNumber: -1,
    showMoreCards: "",
    cardClass: "",
    misc: "check",
    toggle: false,
  };

  handleViewAll = (index) => {
    this.setState({
      indexNumber: index,
      misc: "check",
    });
  };

  componentDidUpdate(prevProp, prevState) {
    if (
      prevState.indexNumber === this.state.indexNumber &&
      this.state.misc === "check"
    ) {
      this.setState(
        {
          cardClass: "same",
          misc: "",
        },
        () => this.cardstate()
      );
    }
    if (
      prevState.indexNumber !== this.state.indexNumber &&
      this.state.misc === "check"
    ) {
      this.setState(
        {
          cardClass: "diff",
          misc: "",
        },
        () => this.cardstate()
      );
    }
  }

  cardstate = () => {
    if (this.state.cardClass === "same") {
      this.setState(
        {
          toggle: !this.state.toggle,
        },
        () => {
          this.setState({
            showMoreCards: this.state.toggle,
          });
        }
      );
    } else {
      this.setState({
        showMoreCards: true,
        toggle: true,
      });
    }
  };

  render() {
    const { itemsListCategory, itemList, showMoreCards } = this.state;
    const { shoppedListData, loading } = this.props;
    return (
      <>
        <div className="checkout-items-list-container px-3">
          {shoppedListData.map((item, index) => (
            <div className="checkout-items-list-repeat">
              <div className="checkout-items-options d-flex justify-content-between align-items-center">
                <div>
                  <div className="checkout-list-heading">
                    <span>{item.title}</span>
                    <span className="pl-1" style={{ fontSize: "1.1vw" }}>
                      ({item.penCount})
                    </span>
                  </div>
                  <div className="fs-text edit-delete-class d-flex mt-1">
                    <div className="checkout-common-button">
                      <i className="fa fa-pencil-square-o"></i>
                      <span
                        onClick={() =>
                          this.props.DeleteWishList("editWishList", item.title)
                        }
                      >
                        Edit
                      </span>
                    </div>
                    <div className="checkout-common-button ml-2">
                      <i className="fa fa-trash-o"></i>
                      <span onClick={() => this.props.DeleteWishList("delete")}>
                        Delete
                      </span>
                    </div>
                  </div>
                </div>
                <div className="fs-text d-flex">
                  <div className="add-new-list-button d-flex justify-content-between align-items-center">
                    + ADD PRODUCTS
                  </div>
                  <div className="add-new-list-button d-flex justify-content-between align-items-center">
                    <img
                      src={checkoutPage_shopping_bag2}
                      style={{ width: "1.3vw", marginRight: "0.5vw" }}
                      alt=""
                    />
                    + ADD TO BAG
                  </div>
                </div>
              </div>
              <div className="inner-items-list">
                {item.products.length > 5 && (
                  <div
                    className="fs-text d-flex justify-content-end"
                    onClick={() => this.handleViewAll(index)}
                  >
                    {showMoreCards && this.state.indexNumber === index
                      ? "View Less"
                      : "View All"}
                  </div>
                )}
                <div
                  className={`individual-product-container d-flex flex-wrap
                                        ${
                                          item.products.length >= 5
                                            ? "justify-content-between"
                                            : ""
                                        }
                                    `}
                >
                  {item.products.map((innerItem, innerIndex) =>
                    showMoreCards && this.state.indexNumber === index ? (
                      <CheckoutCardDetail
                        innerItem={innerItem}
                        innerIndex={innerIndex}
                      />
                    ) : (
                      innerIndex < 5 && (
                        <CheckoutCardDetail
                          innerItem={innerItem}
                          innerIndex={innerIndex}
                        />
                      )
                    )
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
        <style jsx>
          {`
            .checkout-items-list-container {
              margin-top: 1vw;
              background-color: white;
            }
            .checkout-items-list-repeat {
              padding: 1vw 0vw;
            }
            .checkout-list-heading {
              // font-weight: 500;
              font-size: 1vw;
            }
            .fs-text {
              font-size: 0.8vw;
            }
            .add-new-list-button {
              // font-weight: 500;
              height: 2.5vw;
              padding: 0vw 1.2vw;
              margin-left: 1.5vw;
              border: 1px solid ${THEME_COLOR};
              color: ${THEME_COLOR};
            }
            .add-new-list-button:hover {
              color: white;
              background-color: ${THEME_COLOR};
            }
            .checkout-common-button {
              background-color: whitesmoke;
              padding: 0.2vw 0.5vw;
            }
            .inner-items-list {
              background-color: whitesmoke;
              margin-top: 1.5vw;
              padding: 2vw 4vw 2vw 2vw;
            }
            @media only screen and (min-width: 850px) and (max-width: 1200px) {
              .add-new-list-button {
                height: 3vw;
                padding: 0vw 1.8vw;
                margin-left: 2vw;
              }
              .fs-text {
                font-size: 0.9vw;
              }
            }
          `}
        </style>
      </>
    );
  }
}

export default CheckoutSelectedItems;
