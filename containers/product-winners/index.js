import dynamic from "next/dynamic";
import _JSXStyle from "styled-jsx/style";
import Wrapper from "../../hoc/wrapper";
import { EmptyRaffles, FONT_FAMILY, FONT_FAMILY3_REGULAR, NO_WINNER_IMG, SEARCH, SORT_ICON, THEME_COLOR } from "../../lib/config";

const ProductGridWinners = dynamic(() => import("../product-grid/productlist-winners"));
const Empty = dynamic(() => import("../empty-screens/empty"),{ ssr: false });
import { ShimmerPostList } from "react-shimmer-effects";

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
        label: 'Newest Frist',
        value: 1
      },
      {
        label: 'Sort By Time',
        value: 3
      },
      {
        label: 'Sort By Date',
        value: 12
      }
  ]

function ProductListWinners(props) {
  const {plpList,Loading,locale, isMobile } = props;
  return (
    <Wrapper>
      {isMobile ? (
        <div className={'plp_winner_mobile'}>
          <div className="row mb-2 m-0">
            <div className="col p-0 mr-3 input_wishlist position-relative">
              <img src={SEARCH} className="search_icon" alt=""/>
              <input
                className="user_input"
                type="text"
                placeholder={locale?.Search}
              />
            </div>
            <div
              className="col-auto p-0 d-flex justify-content-end"
            >
              <span className="filter_wishlist">
                <img src={SORT_ICON} width="12px" alt=""/>
              </span>
            </div>
          </div>

          <div className="row">
            <div className="col-12">
              {!Loading ? (
                <Wrapper>
                  <div className={`${plpList?.length > 0 ? "WinnerMain_section" : ""} winnerMainSection`}>
                    {plpList?.length > 0 ?
                      <ProductGridWinners plpList={plpList} locale={locale} isMobile={isMobile} />
                      :
                      <Empty image={EmptyRaffles} message={locale?.NoWinnerFound} />}
                  </div>
                </Wrapper>
              ) : (
                <Wrapper>
                {[...Array(2)].map((item) => (
                    <div className={ "col-12"} key={item}>
                        <div style={{ aspectRatio: "1/1"} }  className="w-100 animate" />
                        <span className="animate mt-2 d-inline-block" style={{ height: 50, width: "50%", borderRadius: 5 }} />   
                    </div>
                ))}
    
              </Wrapper>
              )}
            </div>
          </div>
        </div>
      ) : (
        <div className="row m-0" style={{background:"#f7f8fe"}}>
          <div className="col-12 px-4 pt-4 pb-4">
            {!Loading ? (
              <Wrapper>
                <div className={`col-12 m-0  ${plpList?.length > 0 ? "WinnerMain_section" : ""}`}>
                  {plpList?.length > 0 ? 
                      <ProductGridWinners  plpList={plpList} locale={locale}/>
                      : 
                      <Empty image={NO_WINNER_IMG} message={"NO WINNERS FOUND "}/>}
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
      </div>
      )}

     
      <style jsx>{`
      .raffle_header {
        display:flex;
        border-bottom: 1px solid #C9CBDD;

        }

        .WinnerMain_section{
            display: grid;
            // grid-gap: 29px;
            background: #f7f8fe;
            grid-template-columns: 25% 25% 25% 25%;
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
        .plp_winner_mobile{
          padding-top: 65px !important;
          height: 100vh;
          background: var(--border-light);
          padding: 10px 15px;
        }
        .input_wishlist input {
          background: #FFFFFF;
          border: none;
          height: 42px;
          width: 100%;
          color: #000000 !important;
          border-radius: 4px;
          padding-left: 36px;
          padding-right: 50px;
        }
        .search_icon {
          position: absolute;
          left: 10px;
          top: 14px;
          width: 15px;
        }
        .user_input:focus {
          outline: none;
        }
        .filter_wishlist {
          padding: 11px 15px;
          border-radius: 40px;
          background: #FFFFFF;
          border-radius:4px;
        }
        .winnerMainSection{
          display:flex;
          flex-direction:column;
        }
          `}</style>
    </Wrapper>
  );
}

export default ProductListWinners;
