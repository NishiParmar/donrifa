import React from "react";
import _JSXStyle from "styled-jsx/style";
import Drawer from "../../components/Drawer/Drawer";
import CircularUnderLoad from "../../components/loader/circular-loader";
import { CROSS_ICON, THEME_COLOR, WHITE_COLOR } from "../../lib/config";
import { getSimilarProduct } from "../../services/similar-product";
import NoProductsFound from "../empty-screens/no-products";
import ProductGrid from "../product-grid/product-grid";
const BuyAgainWeb = (props) => {
    const [SelectedparentProductId, setSelectedparentProductId] = React.useState()
    const [productDrawer, setproductDrawer] = React.useState(false)
    const [similarProduct, setsimilarProduct] = React.useState()

    const { productList, productLoading } = props;
    const handleSimilarProduct = (parentProductId) => {
        setSelectedparentProductId(parentProductId)

        getSimilarProduct(parentProductId)
            .then((data) => {
                setproductDrawer(!productDrawer)
                setsimilarProduct(data && data.data && data.data.products ? data.data.products : [])
            })
            .catch((err) => {
                setproductDrawer(!productDrawer)
                setsimilarProduct([])
            });
    };
    const closeDrawer = () => {
        setproductDrawer(false)
    };
    return (
        <>
            <div className="col-12 text-center recenet_header border-bottom">
                <div className="row">
                    <div className="col-2">
                        <h1>Buy It Again</h1>
                        <p>{productList && productList.length ? productList.length : "0"} Items</p>
                    </div>
                </div>
            </div>
            {productLoading ? (
                <div className="loading_cotainer">
                    <CircularUnderLoad
                        loaderStyle={{ color: THEME_COLOR }}
                        thickness={3}
                    />
                </div>
            ) : (
                <div className="col-12" style={{ padding: "0px 60px" }}>
                    <div className="row m-0" style={{ flexWrap: "wrap" }}>
                        {productList &&
                            productList.length > 0 ? (
                            productList.map((product, plIndex) => (
                                <ProductGrid
                                    key={plIndex}
                                    {...product}
                                    product={product}
                                    arrowView={false}
                                    handleSimilarProduct={handleSimilarProduct}
                                    SelectedparentProductId={SelectedparentProductId}
                                // recentCss={true}

                                />
                            ))
                        ) : (
                            <NoProductsFound />
                        )}
                    </div>
                </div>
            )}
            <Drawer
                anchor="right"
                open={productDrawer}
                onClose={closeDrawer}
            >
                <div className="col-12">
                    <div className="row d-flex mx-0 mb-3 pb-3 align-items-center drawer_header border-bottom mt-3">
                        <img
                            src={CROSS_ICON}
                            width="15px"
                            onClick={closeDrawer}
                            alt=""
                        />
                        <h5 className="m-0 ml-3">Similar Items</h5>
                    </div>

                    <div className="similar_container row">
                        {similarProduct &&
                            similarProduct.length > 0 ? (
                            similarProduct.map((product, plIndex) => (
                                <ProductGrid
                                    key={plIndex}
                                    {...product}
                                    product={product}
                                    similarItem={true}

                                />
                            ))
                        ) : (
                            <NoProductsFound similarItem={true} />
                        )}
                    </div>
                </div>
            </Drawer>
            <style jsx>
                {`
                  .recenet_header h1 {
                    font-size: 21px;
                  }
                  .drawer_width {
                    width: 600px;
                  }
      
                  .loading_cotainer {
                    height: 70vh;
                    display: flex;
                    justify-content: center;
                    align-items: center;
                    flex-direction: column;
                  }
      
                  .drawer_header {
                    position: sticky;
                    top: 0;
                    background: ${WHITE_COLOR};
                    z-index: 99;
                    padding-top: 10px;
                  }
      
                  .drawer_header img {
                    width: 13px;
                    cursor: pointer;
                  }
      
                  .drawer_header h5 {
                    font-size: 19px;
                    //font-weight: 700;
                  }
      
                  .recenet_header p {
                    font-size: 14px;
                    color: #807979;
                  }
      
                  .recenet_header {
                    padding-top: 12em;
                  }
                  .similar_container {
                    width: 500px;
                  }
                `}
            </style>
        </>
    )
}
export default BuyAgainWeb;