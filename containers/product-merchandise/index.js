import dynamic from "next/dynamic";
import _JSXStyle from "styled-jsx/style";
import Wrapper from "../../hoc/wrapper";
import { EMPTY_MERCHANDISE, FONT_FAMILY3_REGULAR, THEME_COLOR } from "../../lib/config";
import { ShimmerPostList } from "react-shimmer-effects";
import { isMobile } from "../../lib/platform/device-data";
import { getWindowSlug } from "../../lib/url/getSlugs";


const ProductGirdMerchandise = dynamic(() => import("../product-grid/productlist-merchandise"));
const Empty = dynamic(() => import("../empty-screens/empty"),{ ssr: false });


const Avibility = [
    {
      label: 'New Arrival ',
      value: 0
    },
    {
      label: 'New Raffles',
      value: 12456
    },
    {
      label: 'Raffles Completed',
      value: 3
    },
    {
      label: 'Completed',
      value: 7
    },
  ];
  
  const price = [
    {
      label: 'High to Low',
      value: 1
    },
    {
      label: 'Low to High',
      value: 3
    },
    {
      label: 'Max Price',
      value: 12
    },
    {
      label: 'Min Price',
      value: 13
    },
  ];

  const sortby = [
    {
        label: 'Popularity',
        value: 1
      },
      {
        label: 'High to low price',
        value: 3
      },
      {
        label: 'Low to high price',
        value: 12
      },
      {
        label: 'Newest first',
        value: 2
      }
  ]

function ProductListMerchandise(props) {
  const {plpList,Total,Loading,locale} = props;
  const isMobileView = isMobile()
  const windowPath = getWindowSlug();
  console.log("plpListplpList",plpList)
  // const productData = useMemo(() => {
  //   return plpList?.reduce((pV, cV) => [...pV, ...cV.products], []);  
  // }, [plpList]);

  return (
    <Wrapper>
      <div className="row m-0 MainMerchandiase">
                  <div className="col-12 px-4 pt-4 pb-2">
                          <div className="raffle_header">
                              <div className="col-6 pl-0">
                                  <h5 className="rafel_sub">{plpList && plpList?.length || 0} {locale?.Commodity}</h5>
                              </div>
                              <div className="col-6 filter_sec d-flex justify-content-end pr-0">
                                  {/* <div className="searchBar">
                                      <div className="filterList">
                                      <NewselectInput
                                          placeholder={locale.AVALIBILITY}
                                          options={Avibility}
                                          // value={this.state.seletedOption}
                                          // onChange={this.handleSortFilter}
                                      />
                                      </div>
                                  </div> */}
                                  {/* <div className="">
                                      <div className="filterList">
                                      <NewselectInput
                                          placeholder={locale.PRICE}
                                          options={price}
                                          // value={this.state.seletedOption}
                                          // onChange={this.handleSortFilter}
                                      />
                                      </div>
                                  </div> */}
                                  {/* <div className="">
                                      <div className="filterList">
                                      <NewselectInput
                                          placeholder={locale?.SORTBY}
                                          options={sortby}
                                          // value={this.state.seletedOption}
                                          // onChange={this.handleSortFilter}
                                      />
                                      </div>
                                  </div> */}
                                
                              </div>
                          </div>
                  </div>
                {!Loading ? (
                    <Wrapper>
                    <div className={`col-12 m-0 ${plpList?.length > 0 ? "raffelsMainSection" : ""}`}>
                          {plpList?.length > 0 ?
                          (

                              <ProductGirdMerchandise plpList={plpList} />
                          ) : (
                            <Empty image={EMPTY_MERCHANDISE} message="NO MERCHANDISE FOUND" />
                          )}
                    </div>

                    </Wrapper>
                  ) : (
                    <Wrapper>
                      <div className="col-12 m-0">
                        <ShimmerPostList postStyle="STYLE_FOUR" col={4} row={2} gap={30} />
                      </div>
                    </Wrapper>
                  )}

                  
      </div>
      <style jsx>{`
      .raffle_header {
        display:flex;
        border-bottom: 1px solid #C9CBDD;
        }
        .MainMerchandiase {
          background: #f7f8fe;
        }


        .raffelsMainSection{
          display: grid;
          grid-template-columns: 25% 25% 25% 25% ;
        }
        .rafel_sub {
          font-family:${FONT_FAMILY3_REGULAR};
        }
        .filter_sec {
            text-align: end;
        }
        .searchBar {
            min-width: 15%;
        }

        @media (max-width:991px){
            .raffelsMainSection{
              grid-template-columns:33.33% 33.33% 33.33%;
            }
        }

        @media (max-width:767px){
            .raffelsMainSection{
              grid-template-columns:50% 50%;
            }
        }

        @media (max-width:639px){
            .raffelsMainSection{
              grid-template-columns: 100%;
            }
        }
          `}</style>
    </Wrapper>
  );
}

export default  ProductListMerchandise;
