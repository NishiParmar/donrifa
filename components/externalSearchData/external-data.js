import React, { Component } from "react";
import _JSXStyle from "styled-jsx/style";
import { PROD_LIST_PAGE, SEARCH_URL } from "../../fixtures/path/path";
import Wrapper from "../../hoc/wrapper";
import {
  Clock_icon,
  PLACE_HOLDER2,
  SEARCH_MOBILE,
  Store_Placeholder,
  THEME_COLOR,
} from "../../lib/config";
import CustomLink from "../link/link";
class ExternalSearchData extends Component {
  // Click Redirect PLP Page
  handleProductRoute = (store) => {
    this.props.handlePLPRoute(store.name);
  };

  //  Make substring bold on search active
  funcToMakeStringBold = (str, query) => {
    const n = str.toUpperCase();
    const q = query.toUpperCase();
    const x = n.indexOf(q);
    if (!q || x === -1) {
      return str; // bail early
    }
    const l = q.length;
    let text = {
      __html: `${str.substr(0, x)}<b>${str.substr(x, l)}</b>${str.substr(
        x + l
      )}`,
    };
    return <span dangerouslySetInnerHTML={text} />;
  };

  render() {
    const { searchData, searchCategoryData } = this.props;

    if (this.props.isMobile) {
      return (
        <Wrapper>
          <div className="row">
            {/* Show Categories and brand Result from the API */}
            {searchCategoryData &&
            searchCategoryData.data &&
            searchCategoryData.data.length > 0 ? (
              <div className="col-12 text-left">
                <h6 className="ecom_mobSearch">
                  {searchCategoryData && searchCategoryData.text}
                </h6>
              </div>
            ) : (
              ""
            )}

            {/* Show Categories and brand Result from the API */}
            <div className="col-12">
              <div className="row">
                {searchCategoryData &&
                  searchCategoryData.data &&
                  searchCategoryData.data.length > 0 &&
                  searchCategoryData.data.map((category, index) => (
                    <CustomLink
                      href={`${PROD_LIST_PAGE}/${SEARCH_URL}/${category}`}
                    >
                      <div className="col-12 pb-1">
                        <div className="row justify-content-center align-items-center">
                          <div className="col-auto py-2" key={"search" + index}>
                            <img
                              src={SEARCH_MOBILE}
                              height="18px"
                              style={{
                                marginRight: "10px",
                                display: "block",
                                margin: "auto",
                              }}
                              alt=""
                            />
                          </div>
                          <div className="col p-0">
                            <p className="m-0">{category}</p>
                          </div>
                        </div>
                      </div>
                    </CustomLink>
                  ))}
              </div>
            </div>

            {/* Show Search Result from the API */}
            {searchData && searchData.data && searchData.data.length > 0 ? (
              <div className="col-12 text-left pt-3 pb-2 border-top">
                <h6 className="pt-0 ecom_mobSearch">
                  {searchData && searchData.text}
                </h6>
              </div>
            ) : (
              ""
            )}

            {/* Show Search Result from the API */}
            <div className="col-12 mb-3">
              <div className="row">
                {searchData &&
                  searchData.data &&
                  searchData.data.length > 0 &&
                  searchData.data.map((data, Index) => (
                    <CustomLink
                      href={`${PROD_LIST_PAGE}/${SEARCH_URL}/${data.productName}`}
                    >
                      <div className="col-12 pb-1">
                        <div className="row justify-content-center align-items-center">
                          <div className="col-auto py-2" key={"search" + Index}>
                            <img
                              src={SEARCH_MOBILE}
                              height="18px"
                              style={{
                                marginRight: "10px",
                                display: "block",
                                margin: "auto",
                              }}
                              alt=""
                            />
                          </div>
                          <div className="col p-0">
                            <p className="m-0">{data.productName}</p>
                          </div>
                        </div>
                      </div>
                    </CustomLink>
                  ))}
              </div>
            </div>
          </div>

          <style jsx>{`
            .ecom_mobSearch {
              font-size: 17px;
              padding: 10px 0;
              margin: 0;
            }
          `}</style>
        </Wrapper>
      );
    } else {
    }
  }
}

export default ExternalSearchData;
