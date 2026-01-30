import React from "react";
import Image from "../../components/image/image";
import { BLACK_COLOR, CROSS, GREY_VARIANT_3 } from "../../lib/config";
import _JSXStyle from "styled-jsx/style";
const SortFilter = (props) => {

  let TabLabels = ["Most Answers", "Most Recent Questions", "Most Recent Answers", "Oldest Questions"]
  return (
    <>
      <div className="filterContent">
        <div className="sticky-filter-header">
          <div className="col-12">
            <div className="row">
              <div className="col px-0">
                <h4 className="filterHeading">Sort By</h4>
              </div>
              <div className="col-2 pr-1 text-center">
                <a onClick={props.onClose}>
                  <Image src={CROSS} height={16} priority/>
                </a>
              </div>
            </div>
          </div>
        </div>
        <div className="filter_content px-3 pt-3">
          {TabLabels.map((items, index) => {
            return (
              <p className={props.sortState.value  == index ? "active_style" : "items_style"} onClick={()=>props.handleSortChange(index)}> {items} </p>
            )
          })}

        </div>
      </div>
      <style jsx>
        {`
                  .active_style{
                    font-size:14px;
                     font-weight : 600;
                  }
                   .items_style{
                     font-size:14px;
                     font-weight : 400;
                   }
                  :global(.applyBtn button) {
                    width: 100%;
                    height: 42px;
                  }
                
                  .filterContent {
                    width: 100vw;
                    height: auto;
                    overflow: hidden;
                  }
  
                  .sticky-filter-header {
                    margin: 0 15px;
                    padding: 20px 0;
                    border-bottom: 1px dashed ${GREY_VARIANT_3};
                  }
  
                  
  
                  .filterHeading {
                    margin: 0;
                    color: ${BLACK_COLOR};
                    font-size: 18px;
                  }
  
                  .filter-selection{
                    padding: 10px 15px;
                  }
                  `}
      </style>
    </>
  )
}
export default SortFilter;