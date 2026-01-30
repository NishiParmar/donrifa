import React, { Component } from "react";
import _JSXStyle from "styled-jsx/style";
import { getCookie } from "../../lib/session";
import MainModel from "../model/model";
import CheckoutSelectedItems from "./checkoutSelectedItems";

class CheckoutItemInfo extends Component {
  state = {
    Model: false,
    whishlistName: "",
    setWishlistName: "",
  };

  handleModel = (from, tag = "New list") => {
    this.setState({
      from,
      whishlistName: tag === "New list" ? "" : tag,
      Model: !this.state.Model,
    });
  };

  handleChange = (e) => {
    this.setState({
      whishlistName: e.target.value,
    });
  };

  handleSaveWishListName = () => {
    this.setState(
      {
        setWishlistName: this.state.whishlistName,
      },
      () => this.props.createEditWishlist(this.state.setWishlistName)
    );
    this.handleModel(this.state.from, "");
  };

  render() {
    const { shoppedListData, loading } = this.props;

    return (
      <>
        <div className="checkout-item-contianer">
          <div className="checkout-inner-header d-flex justify-content-between align-items-center px-3">
            <div className="inner-left-heading">Shopping List</div>
            <div className="inner-right-options fs-text d-flex align-items-center">
              <div className="search-input-class d-flex align-items-center">
                <i className="fa fa-search" aria-hidden="true"></i>
                <input className="search-input-box" type="text" />
              </div>
              <div className="pl-5">
                <span className="pr-1">Filter | Sort</span>
                <i className="fa fa-angle-down" aria-hidden="true"></i>
              </div>
              <div
                className="add-new-list-button d-flex justify-content-between align-items-center"
                onClick={() =>
                  this.setState({ value: "" }, () =>
                    this.handleModel("createWishList")
                  )
                }
              >
                + ADD WISH LIST
              </div>
            </div>
          </div>
          <CheckoutSelectedItems
            shoppedListData={shoppedListData}
            DeleteWishList={this.handleModel}
          />
          <MainModel
            open={this.state.Model}
            onClose={this.handleModel}
            borderRadius="0px"
          >
            <div className="checkoutPage-model">
              {this.state.from === "editWishList" ? (
                <input
                  className="new-wishlist"
                  type="text"
                  value={this.state.whishlistName}
                  onChange={(e) => this.handleChange(e)}
                />
              ) : this.state.from === "delete" ? (
                <div className="delete-wishlist">
                  <div style={{ color: "red", fontWeight: 500 }}>
                    DELETE LIST ?
                  </div>
                  <div>Are you sure you want to delete this list ?</div>
                </div>
              ) : (
                <div className="delete-wishlist">
                  <div style={{ fontWeight: 500, marginBottom: "0.6vw" }}>
                    Create A New List
                  </div>
                  <input
                    className="new-wishlist"
                    type="text"
                    value={this.state.whishlistName}
                    placeholder="New list"
                    onChange={(e) => this.handleChange(e)}
                  />
                </div>
              )}
              <div
                className="d-flex justify-content-end"
                style={{ marginTop: "1vw" }}
              >
                <div
                  onClick={this.handleModel}
                  className="d-flex align-items-center justify-content-center checkoutPage-cancel-button"
                >
                  Cancel
                </div>
                <div
                  onClick={
                    this.state.from === "editWishList"
                      ? this.handleSaveWishListName
                      : this.state.from === "delete"
                      ? this.deleteWishlist
                      : this.handleSaveWishListName
                  }
                  className="d-flex align-items-center justify-content-center checkoutPage-save-button"
                >
                  {this.state.from === "delete" ? "Delete" : "Save"}
                </div>
              </div>
            </div>
          </MainModel>
        </div>
        <style jsx>
          {`
            .delete-wishlist {
              // font-weight: 500;
              font-size: 0.9vw;
            }
            .checkoutPage-cancel-button {
              border: 1px solid #16b59d;
              color: #16b59d;
              width: 4vw;
              // font-weight: 500;
              font-size: 0.9vw;
              height: 2vw;
            }
            .checkoutPage-save-button {
              background-color: #16b59d;
              color: white;
              width: 4vw;
              margin-left: 1vw;
              // font-weight: 500;
              font-size: 0.9vw;
              height: 2vw;
            }
            .checkoutPage-model {
              padding: 1.5vw;
            }
            .new-wishlist {
              width: 30vw;
              // font-weight: 500;
              font-size: 0.9vw;
              border: 1px solid #d3d3d3;
              padding: 0.3vw 0.2vw;
            }
            .checkout-item-contianer {
              width: 88vw;
              background-color: whitesmoke;
              padding: 0vw 4.4vw 0vw 1vw;
              margin-left: 12vw;
            }
            .checkout-inner-header {
              width: 100%;
              margin-top: 1vw;
              height: 3.5vw;
              background-color: white;
            }
            .inner-left-heading {
              font-size: 1.5vw;
              // font-weight: 500;
            }
            .fs-text {
              font-size: 0.8vw;
            }
            .add-new-list-button {
              height: 2.5vw;
              padding: 0vw 1.2vw;
              color: white;
              margin-left: 1.5vw;
              background-color: ${THEME_COLOR};
            }
            .search-input-box {
              height: 100%;
              width: 13vw;
              background-color: whitesmoke;
              border: none;
              padding-left: 10px;
              border-radius: 5px;
            }
            .search-input-class {
              height: 1.6vw;
              padding-left: 5px;
              border: 1px solid #e0e0e0;
              background-color: whitesmoke;
              border-radius: 5px;
              color: #949494;
            }
            .search-input-box:focus {
              outline: none;
            }
            @media only screen and (min-width: 850px) and (max-width: 1200px) {
              .checkout-item-contianer {
                width: 84vw;
                margin-left: 16vw;
              }
              .checkout-inner-header {
                height: 4.5vw;
              }
              .inner-left-heading {
                font-size: 2vw;
              }
              .fs-text {
                font-size: 0.9vw;
              }
              .add-new-list-button {
                height: 3vw;
                padding: 0vw 1.8vw;
                margin-left: 2vw;
              }
              .search-input-box {
                width: 16vw;
              }
              .search-input-class {
                height: 2vw;
              }
            }
          `}
        </style>
      </>
    );
  }
}

export default CheckoutItemInfo;
