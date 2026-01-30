import React from "react";
import _JSXStyle from "styled-jsx/style";
import Wrapper from "../../hoc/wrapper";
import Router from "next/router";
import { getCookie, setCookie } from "../../lib/session";
import CircularProgress from "@material-ui/core/CircularProgress";
import { No_Active_Cart } from "../../lib/config";

class CategoriesData extends React.Component {
  handleRoute = (catName) => {
    Router.push(`/product-list/categories/${catName}`);
  };

  linkTosite = (category, subCategory) => {
    Router.push(`/product-list/categories/${category}/${subCategory}`);
  };

  routeToplp = () => {
    Router.push(`/stores/${getCookie("service")}`);
  };

  render() {
    const { category, Categoryloading } = this.props;

    return (
      <Wrapper>
        {Categoryloading ? (
          <div
            className="position-absolute col-12 d-flex justify-content-center align-items-center bg"
            style={{ height: "100vh", zIndex: "200" }}
          >
            <CircularProgress />
          </div>
        ) : (
          <div
            className="row bg"
            style={{ paddingTop: "140px", height: "fit-content" }}
          >
            <div className="container">
              {category && category.length > 0 ? (
                <Wrapper>
                  <h4 className="text-center Heading">Categories</h4>
                  <div className="row">
                    <div className="col-auto pr-0" onClick={this.routeToplp}>
                      <p className="custBreadcum">{getCookie("service")}</p>
                    </div>
                    <div className="col-auto" style={{ padding: "2px 8px" }}>
                      <i className="fas fa-chevron-right"></i>
                    </div>
                    <div
                      className="col-auto p-0"
                      onClick={this.props.handleCatagories}
                    >
                      <p className="custBreadcum">{getCookie("storeName")}</p>
                    </div>
                    <div className="col-auto" style={{ padding: "2px 8px" }}>
                      <i className="fas fa-chevron-right"></i>
                    </div>
                    <div className="col-auto pl-0">
                      <p
                        className="custBreadcum font-weight-bold"
                        style={{ color: "#541871" }}
                      >
                        Categories
                      </p>
                    </div>
                  </div>

                  <div className="row">
                    {category &&
                      category.map((item, index) => (
                        <Wrapper>
                          {item.subCategory && item.subCategory.length > 0 && (
                            <div
                              className="col-xl-3 col-lg-3 col-md-6  my-3"
                              key={"category" + index}
                            >
                              <div className="customCard">
                                <div
                                  className="cardHeader"
                                  onClick={() => this.handleRoute(item.catName)}
                                >
                                  <div className="row m-0  justify-content-between align-items-center">
                                    <h6 className="title">{item.catName}</h6>
                                    <div className="imgContainer">
                                      <img
                                        src={item.websiteImageUrl}
                                        className="productImg"
                                        alt=""
                                      />
                                    </div>
                                  </div>
                                </div>
                                <div className="cardBody">
                                  <ul className="nav flex-column">
                                    {item.subCategory.map(
                                      (innerItem, index) =>
                                        index < 4 && (
                                          <li
                                            className="nav-item"
                                            key={"subCategoryName" + index}
                                            onClick={() =>
                                              this.linkTosite(
                                                item.catName,
                                                innerItem.subCategoryName
                                              )
                                            }
                                          >
                                            {innerItem.subCategoryName}
                                          </li>
                                        )
                                    )}
                                  </ul>
                                </div>
                                {item.subCategory.length > 4 && (
                                  <div
                                    className="cardFooter"
                                    onClick={() =>
                                      this.handleRoute(item.catName)
                                    }
                                  >
                                    See more
                                  </div>
                                )}
                              </div>
                            </div>
                          )}
                        </Wrapper>
                      ))}
                  </div>
                </Wrapper>
              ) : (
                <div
                  className="row  flex-column justify-content-center align-items-center"
                  style={{ height: "70vh" }}
                >
                  <div className="pt-3 d-flex flex-column align-items-center">
                    <img src={No_Active_Cart} style={{ width: "10vw" }} alt=""/>
                    <h4
                      className="py-2  text-center"
                      style={{ fontSize: "18px" }}
                    >
                      No Categories Found
                    </h4>
                  </div>
                </div>
              )}
            </div>
          </div>
        )}

        <style jsx>
          {`
            .bg {
              background-color: #f8f8f8;
            }
            .cardHeader {
              margin-bottom: 0;
              border-bottom: 1px solid rgba(0, 0, 0, 0.125);
              padding: 5px 0px;
            }
            .title {
              font-size: 12px;
              // font-weight: bold;
              color: #242a4b;
              margin-bottom: 0;
              text-transform: capitalize;
            }
            .Heading {
              color: #242a4b;
              margin: 25px 0px 15px 0px;
            }
            .customCard {
              position: relative;
              display: flex;
              flex-direction: column;
              min-width: 0;
              word-wrap: break-word;
              background-color: #fff;
              background-clip: border-box;
              border: 1px solid rgba(0, 0, 0, 0.125);
              border-radius: 15px;
              padding: 5px 20px;
              height: 180px;
            }

            .customCard:hover {
              cursor: pointer;
              box-shadow: 0 4px 7px 0 rgba(218, 220, 230, 0.6);
            }
            .cardBody ul li {
              padding-top: 8px;
              color: #242a4b;
              font-size: 11px;
            }
            .cardBody ul li:hover {
              cursor: pointer;
              color: #fccb01;
              // font-weight: bold;
            }
            .custBreadcum {
              font-size: 15px;
            }
            .custBreadcum:hover {
              cursor: pointer;
              // font-weight: bold;
            }
            .cardBody {
              padding: 4px 0px;
            }
            .cardFooter {
              padding: 0px 0px 8px 0px;
              color: #10b11c;
            }
            .cardFooter:hover {
              // font-weight: bold;
              cursor: pointer;
            }
            .productImg {
              border-radius: 50%;
              width: 30px;
              height: 30px;
              padding: 4px;
            }
            .imgContainer {
              border-radius: 50%;
              background: #b19e1026;
              width: 35px;
              height: 35px;
              display: flex;
              justify-content: center;
              align-items: center;
            }
          `}
        </style>
      </Wrapper>
    );
  }
}

export default CategoriesData;
