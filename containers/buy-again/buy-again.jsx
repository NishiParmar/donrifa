import React from "react";
import _JSXStyle from "styled-jsx/style";
import NoProductsFound from "../empty-screens/no-products";
import ProductMobileCard from "../product-card/product-card-mobile";
const BuyAgainSub = (props) => {

    const { productList, productLoading } = props;
    return (
        <>
            <div className="row mx-0 pt-1 product-list-mobile">
                {productList && productList.length > 0
                    ? productList.map((product, pListIndex) => (
                        <ProductMobileCard
                            isMobileView={true}
                            key={"plist-" + pListIndex}
                            className="col-6 itemProduct"
                            {...product}
                            productLoading={productLoading}
                            product={product}


                        />
                    ))
                    : ""}

                {/* <div className="col-12 d-flex pagination-section mt-4">
                      {this.props.isApiCalling ? (
                        <div
                          className="col-12 text-center mb-3"
                          style={{ height: "100px" }}
                        >
                          <CircularUnderLoad
                            loaderStyle={{
                              color: THEME_COLOR,
                            }}
                            thickness={3}
                          />
                        </div>
                      ) : (
                        ""
                      )}
                    </div> */}

                {(!productList || productList.length < 1) &&
                    !productLoading ? (
                    <NoProductsFound
                        message={
                            "Oops! Could not find the products you are looking for, please try again later or go back to the home page by "
                        }
                    />
                ) : (
                    ""
                )}
            </div>
            <style jsx>
                {`
                .product-list-mobile{
                    margin-top: 68px;
                }
                `}
            </style>
        </>
    )
}
export default BuyAgainSub;