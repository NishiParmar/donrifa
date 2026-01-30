import React, { useRef, useState } from "react";
import Router from "next/router";
import Wrapper from "../../hoc/wrapper";
import CustomSlider from "../../components/slider/slider";
import { PLACE_HOLDER, THEME_COLOR,FONT_FAMILY_LIGHT } from "../../lib/config";
import _JSXStyle from "styled-jsx/style";
import { handleEcomClick } from "../../components/redirect/redirect";
import { blurDataURLCreator, fetchKeyAndGenLink } from "../../lib/cloudfrontImage";
import { convertToFloat } from "../../lib/math/convertToFloat";
import { JUST_IN, PROD_LIST_PAGE } from "../../fixtures/path/path";
import { parseStringToHtml } from "../../lib/parsers/html-parser";
import ProductGrid from "../product-grid/product-grid";
import Image from "next/image";
import CustomSnackbars from "../../components/snackbar/snackbar";
import { getSimilarProduct } from "../../services/similar-product";
let webSettings = {
    arrows: false,
    dots: false,
    infinite: false,
    speed: 300,
    slidesToShow: 4,
    slidesToScroll: 1,
    responsive: [
      {
        breakpoint: 1440,
        settings: {
          slidesToShow: 4.6,
          slidesToScroll: 1,
          dots: false,
          infinite: false,
        },
      },
      {
        breakpoint: 1024,
        settings: {
          slidesToShow: 4.5,
          slidesToScroll: 1,
          dots: false,
          infinite: false,
        },
      },
      {
        breakpoint: 992,
        settings: {
          slidesToShow: 4,
          slidesToScroll: 1,
          dots: false,
          infinite: false,
        },
      },
      {
        breakpoint: 768,
        settings: {
          slidesToShow: 3,
          slidesToScroll: 1,
          dots: false,
          infinite: false,
        },
      },
      {
        breakpoint: 512,
        settings: {
          slidesToShow: 2.5,
          slidesToScroll: 1,
          dots: false,
          infinite: false,
        },
      },
    ],
  };
  const ProductsliderNew = (props) => {
    const { 
      visible,
      title,
      entity,
      numberOfRows,
      cellType,
      isMobile,
      description,
      type,
      section,
      buttonText,
      _id,
      data
     } = props;
     const SBarRef = useRef();
     const [loading, setLoading] = React.useState(false);
     const [parentProductId, setParentProductId] = React.useState("");
     const [productDrawer, setproductDrawer] = React.useState(false);
     const [similarProduct, setsimilarProduct] = React.useState(false);
     const [boxView, setboxView] = React.useState(true);
     const [arrowView, setarrowView] = React.useState(false);
     const [currentItems, setCurrentItems] = useState(null);
     const [pageCount, setPageCount] = useState(0);
     // Here we use item offsets; we could also use page offsets
     // following the API or data you're working with.
     const [itemOffset, setItemOffset] = useState(0);
     const [state, setState] = React.useState({
       snackbarMsg: '',
       vertical: 'top',
       horizontal: 'center',
     });
     const [isSnakBar, setIsSnakBar] = useState(false);
  
    const [show, setShow] = React.useState(false);
  
    React.useEffect(() => {
      setShow(true);
    }, []);
  
    // View More Moulde for Just In
    const handleViewMore = (id) => {
      Router.push(`${PROD_LIST_PAGE}/${JUST_IN}/${id}`);
    };
  
       // Similar product
       const handleSimilarProduct = (parentProductId) => {
        setParentProductId(parentProductId);
        setLoading(true);
    
        getSimilarProduct(parentProductId)
          .then((data) => {
            setproductDrawer(!productDrawer);
            setsimilarProduct(
              data && data.data && data.data.products ? data.data.products : []
            );
            setLoading(false);
          })
          .catch((err) => {
            setproductDrawer(!productDrawer);
            setsimilarProduct([]);
            setLoading(false);
          });
      };
    
      const closeDrawer = () => {
        setproductDrawer(false);
      };
    
      const showSnackbar = (message, type, timeout, horizontal, vertical) => {
        setState(
          { snackbarMsg: message, variant: type, timeout: timeout }
        );
        SBarRef.current.show();
        // setIsSnakBar(!isSnakBar);
      };
  
      const TitleSection = () => {
        return true ? (
          <Wrapper>
            {isMobile ? (
                ""
            //   <div className="col-12 theme_border_bottom text-left">
            //     <h2 className="ecom_title" style={{ fontSize: '21px' }}>{visible ? title : ""}</h2>
            //     {description ? (
            //     <p className="ecom_dec slider_description_section">{parseStringToHtml(description)}</p>
            //   ) : (
            //     ""
            //   )}
            //   </div>
            ) : (
              <div className="row">
                <div className="col-12  text-center">
                  <h2 className={`ecom_title m-0 ${title === "Top Categories" ? "" : " "}`}>{visible ? title : ""}</h2>
                  {description ? (
                    <p className="ecom_dec">{parseStringToHtml(description)}</p>
                    
                      // <div
                      //   className="ecom_dec"
                      //   dangerouslySetInnerHTML={{ __html: parseStringToHtml(description) }}
                      // />

                   ) : (
                     ""
                   )}
                    {/* <p className="ecom_dec">{"Play and Win"}</p> */}

                </div>
              </div>
            )}
          </Wrapper>
        ) : (
          ""
        )
      }
    return (
      <Wrapper>
          <Wrapper>
            {/* merchandiase */}
            <div className="col-12 sale_title_container px-5">
                <div>
                    {TitleSection()}
                </div>
                <div className="col-sm-12 col-md-12 col-lg-12 col-xl-12 px-0 pt-2">
                        {/* <div className="shadowlayer"></div> */}
                            <CustomSlider
                            settings={webSettings}
                            >
                                {entity && entity.length > 0
                                ? entity.map((data, index) => (
                                    <Wrapper key={data._id || data.id || index}>
                                      {/* Rigt now i addes false because we not need this ui */}
                                    {data?.plpResponse && false ? (
                                        <ProductGrid
                                          key={index}
                                          {...data?.plpResponse}
                                          product={data?.plpResponse}
                                          handleSimilarProduct={handleSimilarProduct}
                                          arrowView={arrowView}
                                          loading={loading}
                                          extraClass="col-12"
                                          recentCss={true}
                                          showSnackbar={showSnackbar}
                                          SelectedparentProductId={parentProductId}
                                          isStore={props.isStore}
                                          isHomeProduct={true}
                                        />
                                    ) : (
                                        <div className="col-12 sale_item" key={index}>
                                        <span
                                            className="d-inline-block position-relative"
                                            style={{ width: "100%", aspectRatio: cellType === 1
                                            ? "1/1"
                                            : cellType === 2 ? "1/1" 
                                            : cellType === 3 ? "2/1" : "2/1"
                                          }}
                                        >
                                            <Image
                                            unoptimized
                                            src={
                                                data.images && data.images[0]
                                                ? fetchKeyAndGenLink({
                                                    URL:
                                                        data.images[0].extraLarge ||
                                                        data.images[0].large || PLACE_HOLDER,
                                                        width: 200,
                                                        height: 200,
                                                         quality: 80,
                                                    })
                                                : ""
                                            }
                                            // width={200}
                                            // height={200}
                                            objectFit="contain"
                                            layout='fill'
                                            placeholder="blur"
                                            blurDataURL={blurDataURLCreator({
                                              width: 200,
                                              height: 200,
                                            })}
                                            onClick={() => handleEcomClick(data)}
                                            //   alt={data && data.value}
                                        
                                            className={
                                                cellType === 1
                                                ? "border_radius img-fluid gradient-border"
                                                : cellType === 2 ? "img-fluid gradient-border" 
                                                    : cellType === 3 ? "rectengleImage gradient-border" : "NocellType"
                                            }
                                            quality="100"
                                            priority
                                            />
                                        </span>
                                            {(data.name || data.desc) && <div className="banner_details m-0">
                                            {data.name && <span>{data.name}</span>}
                                            {data.desc && <h6>{data.desc}</h6>}
                                            {data.price && <h6>{data?.currencySymbol} {" "}{convertToFloat(data?.price, 2)}</h6>}
                                            
                                            
                                            </div>}
                                        </div>
                                    )}
                                    </Wrapper>
                                    ))
                                : ""}
                            </CustomSlider>
                </div>
            </div>
          </Wrapper>
        <CustomSnackbars
          onRef={(ref) => (SBarRef.current = ref)}
          vertical="top"
          horizontal="center"
          message={state.snackbarMsg}
          variant={state.variant}
          timeout={state.timeout}
        />
  
        
  
        <style jsx>{`
        .sale_title_container_new{
            padding: 1px 5px;
          }
        .product_slider_button {
            color: #fff;
            font-size:15px;
            border:1px solid #000;
            background:#000;
            border-radius:33px;
            font-family: ${FONT_FAMILY_LIGHT};
        }
        .mainprogress { 
            background: grey;
            border-radius: 33px;
        }
        .subProgress {
            background: #f7cf46;
            border: 1px solid #f7cf46;
            border-radius: 33px;
        }
        .price {
            float:right;
            background:#000;
            color: #fff;
            // padding:2px;
        }
        :global(.rectengleImage){
          object-fit: cover;
        }
        
          .trendingNowArrows{
            padding: 0px 16px!important;
          }
   
          .trendingNowArrows > :global(div > .slick-prev) {
            background: #fff;
            border: 1px solid ${THEME_COLOR};
            border-radius: 50%;
            height: 54px;
            width: 54px;
            right: -20px;
            box-shadow: 0 3px 10px rgba(0, 0, 0, 0.2);
            left: -11px;
          }
  
          .trendingNowArrows > :global(div > .slick-next) {
            background: #fff;
            border: 1px solid ${THEME_COLOR};
            border-radius: 50%;
            border-radisu: 1px solid ${THEME_COLOR};
            box-shadow: 0 3px 10px rgba(0, 0, 0, 0.2);
            height: 54px;
            width: 54px;
            right: -11px;
          }
  
          .trendingNowArrows > :global(div > .slick-prev:before) {
            color: #000 !important;
            // border: 1px solid ${THEME_COLOR};
            border-bottom: 3px solid;
            border-left: 3px solid;
            transform: rotate(45deg);
            left: 22px;
            width: 15px;
            height: 15px;
            position: absolute;
            top: 21px;
            content: "" !important;
            opacity: inherit !important;
          }
  
          .trendingNowArrows > :global(div > .slick-next:before) {
            color: #000 !important;
            // border: 1px solid ${THEME_COLOR};
            border-bottom: 3px solid;
            border-left: 3px solid;
            transform: rotate(-135deg);
            right: 23px;
            width: 15px;
            height: 15px;
            position: absolute;
            top: 20px;
            content: "" !important;
            opacity: inherit !important;
          }
        `}</style>
      </Wrapper>
    );
  };
export default ProductsliderNew;
