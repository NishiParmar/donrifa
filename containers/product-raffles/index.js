import React, { useState, useEffect, useRef } from "react";
import dynamic from "next/dynamic";
import _JSXStyle from "styled-jsx/style";
import Wrapper from "../../hoc/wrapper";

import NewselectInput from "../../components/selectInput/new-selectInput";
import { EmptyRaffles, FONT_FAMILY, FONT_FAMILY3_REGULAR, THEME_COLOR } from "../../lib/config";
import { ShimmerPostList } from "react-shimmer-effects";

const ProductGridRaffles = dynamic(() => import("../product-grid/productlist-raffles"));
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

function ProductListRaffles(props) {
  const {plpList,timer,Loding,locale,Total} = props;
  return (
    <Wrapper>
      <div className="row m-0 MainRaffle">
        <div className="col-12 px-4 pt-4 pb-2">
                <div className="raffle_header">
                    <div className="col-6 pl-0">
                        <h5 className="rafel_sub">{Total || 0} {locale.RAFFLES}</h5>
                    </div>
                    {/* <div className="col-6 filter_sec d-flex justify-content-end">
                        <div className="searchBar">
                            <div className="filterList">
                            <NewselectInput
                                placeholder={locale.AVALIBILITY}
                                options={Avibility}
                                // value={this.state.seletedOption}
                                // onChange={this.handleSortFilter}
                            />
                            </div>
                        </div>
                        <div className="searchBar">
                            <div className="filterList">
                            <NewselectInput
                                placeholder={locale.PRICE}
                                options={price}
                                // value={this.state.seletedOption}
                                // onChange={this.handleSortFilter}
                            />
                            </div>
                        </div>
                        <div className="searchBar">
                            <div className="filterList">
                            <NewselectInput
                                placeholder={locale.SORTBY}
                                options={sortby}
                                // value={this.state.seletedOption}
                                // onChange={this.handleSortFilter}
                            />
                            </div>
                        </div>
                       
                    </div> */}
                </div>
        </div>
          {!Loding ? (
            <Wrapper>
              <div className={`col-12 m-0  ${plpList?.length > 0 ? "raffelsMainSection" : ""}`}>
                {plpList?.length > 0 ? 
                     <ProductGridRaffles  plpList={plpList} timer={timer} locale={locale}/>
                    : 
                    <Empty image={EmptyRaffles} message={"NO Raffles Found "}/>}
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
        .MainRaffle {
          background: #f7f8fe;
        }

        .raffelsMainSection{
            display: grid;
           background: #f7f8fe;
            grid-template-columns: 25% 25% 25% 25%
        }
        .rafel_sub {
          font-family: ${FONT_FAMILY3_REGULAR};
        }
        .filter_sec {
            text-align: end;
        }
        .searchBar {
            min-width: 15%;
        }
          `}</style>
    </Wrapper>
  );
}

export default  ProductListRaffles;
