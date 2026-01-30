
import _JSXStyle from "styled-jsx/style";
import { connect } from "react-redux";

// Wrapper Components
import Wrapper from "../../hoc/wrapper";

// Assets && Color
import { WHITE_COLOR, FONT_FAMILY_LIGHT, FONT_FAMILY2 } from "../../lib/config";



import { convertToFloat, } from "../../lib/math/convertToFloat";

import { getCookie } from "../../lib/session";

const ProductGirdMerchandise = (props) => {
  const { plpList } = props;

  // const productData = useMemo(() => {
  //   return plpList.reduce((pV, cV) => [...pV, ...cV.products], []);
  // }, [plpList]);
  return (
    <Wrapper>
      {plpList?.length > 0 &&
        plpList.map((data, index) => (
          <Wrapper>
            <div className="Merchandiease_plp" key={index} style={{ cursor: "pointer" }}>
            <a
                href={`/product/${data?.productName?.replace(/\//g, "-").replace("&", "").replace("%", "").replace("0.5%", "").replace("10%", "").replace("+", "").replace(/#/g, "%23")}?pid=${data?.productId}&cpid=${
                data?.parentProductId
                }`}
                as={
                `/product/${data?.productName?.replace(/\//g, "-").replace("&", "").replace("%", "").replace("10%", "").replace("0.5%", "").replace("+", "").replace(/#/g, "%23")}?pid=${data?.productId}`
                    .replace(/%20/g, "-")
                    .replace(/,/g, "")
                    .replace(/ /g, "-") + `&cpid=${data?.parentProductId}`
                }
                // target="_blank"
                style={{ textDecoration: "none", color: "#000" }}
                >
              <div className="">
                <div className="product_img">
                  <img src={data?.images?.[0]?.medium} className="prod_img" alt=""/>
                </div>
                  <div className="pt-1">
                    <div className="product_Det w-100">
                      {/* <p className="m-0 rafflename">{data?.campaignTitle}</p> */}
                      <p className="m-0">{data?.productName}</p>
                    </div>

                    <div className="d-flex subdiv ">
                      <div className="w-50 pl-0 pr-1 timer">
                        {/* Price and Goal */}
                        <div className="d-flex align-items-end">
                          <div className="price">
                            {data?.currencySymbol || Buffer.from(getCookie('currencySymbol'), 'base64').toString('utf-8')}  {convertToFloat(data?.finalPriceList?.finalPrice, 2)}
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                
              </div>
            </a>
            </div>
          </Wrapper>
        ))}

      <style jsx>
        {`
          .product_img {
            position: relative;
            width: 100%;
            height: 14.725vw;
            background:${WHITE_COLOR};
          }
          .rafflename {
            color: #f6cb02;
            // font-weight: bold;
            font-size: 15px;
          }
          .Merchandiease_plp {
              background: #f7f8fe;
              padding: 10px 10px;
          }
          .perce {
            // font-weight: bold;
            font-size: 13px;
          }
          .prod_img {
            height: 100%;
            width: 100%;
            object-fit: contain;
          }
          .Linktag {
            cursor: pointer;
          }
          .subdiv {
            align-items: end;
          }
          .back {
            background: #f6cb02;
          }
          .product_details {
            display: flex;
          }
          .product_Det p {
            font-size: 16px;
            font-family: ${FONT_FAMILY_LIGHT};

            
          }
          .price-stop {
            display: flex;
            justify-content: space-between;
          }
          .price {
            font-size: 18px;
            font-family: ${FONT_FAMILY2};
            color:#2F2F2F;
          }
          @media (max-width:991px){
            .product_img{
              min-height: 235px;
            }
          }
        `}
      </style>
    </Wrapper>
  );
};

const mapStateToProps = (state) => {
  return {
    selectedLang: state.selectedLang,
    locale: state.locale,
    menuCategories: state.menuCategories,
    cartProducts: state.cartProducts,
    userProfileData: state.userProfileData,
    outOfstock: state.outOfstock,
    cartError: state.cartError,
    myCart: state.myCart,
    cartLoading: state.cartLoading,
    addCartProductId: state.addCartProductId,
    cartSucess: state.cartSucess,
  };
};

export default connect(mapStateToProps)(ProductGirdMerchandise);
