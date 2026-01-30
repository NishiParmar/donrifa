import React from 'react'
// import GpsFixedIcon from "@material-ui/icons/GpsFixed";
import { Google_Icon, LOCATION_ICON } from '../../lib/config';
import _JSXStyle from "styled-jsx/style";
import Wrapper from '../../hoc/wrapper';

const SearchUi = (props) => {
  const {
    suggestions, 
    getSuggestionItemProps, 
    showCurrentLocBar, 
    handleLocation,
    address
  } = props;

  let commonStyles = {
    fontSize: "12px",
    cursor: "pointer",
    // margin: "5px 0",
    transition: "0.3s",
    padding: "10px",
    textAlign: "left",
  }; 

  const activeItem = {
    ...commonStyles,
  };
  
  const normalItem = {
    ...commonStyles,
  };

  const funcToMakeStringBold = (str, query) => {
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
 
  return (
    <Wrapper>
      <div className={`p-3`}>
        {showCurrentLocBar  && (
          <div 
            className="bongMeCurrentLocation d-flex align-items-center px-3"
            onClick={handleLocation}
          >
            {/* <GpsFixedIcon
              style={{ width: "20px", height: "20px" }}
            /> */}
            <span className="pl-2">Use Current Location</span>
          </div>
        )}
        {suggestions && suggestions.length > 0 ? (
          <div className={`bg-white`}>
            {suggestions.map((suggestion) => {
              const className = suggestion.active
                ? "suggestion-item--active"
                : "suggestion-item";
              // inline style for demonstration purpose
              const style = suggestion.active
                ? { ...activeItem }
                : { ...normalItem };
              return (
                <div
                  {...getSuggestionItemProps(suggestion, {
                    className,
                    style,
                  })}
                  className={`descriptionDiv mt-2 d-flex px-3 align-items-center`}
                >
                  <img
                    src={LOCATION_ICON}
                    className="resultLocicon mr-2"
                    alt="Dutchie-Search"
                  />
                  <span className={`sugText`}>
                    {funcToMakeStringBold(suggestion.description,address)}
                    {/* {suggestion.description} */}
                  </span>
                </div>
              );
            })}
            <div className="col-12 d-flex justify-content-end">
              <img src={Google_Icon} alt=""/>
            </div>
            {/* <GpsFixedIcon
              style={{ width: "20px", height: "20px" }}
            /> */}
          </div>
        ) : (
          ""
        )}
      </div>
              
      <style jsx>{`
      .resultLocicon {
        width: 20px;
        height: 18px;
      }
      .descriptionDiv:hover {
        background-color: #f3f6f8;
        border-radius: 5px;
      }
      .sugText {
        font-size: 14px;
        color: rgb(57, 61, 64);
       
      }
      .bongMeCurrentLocation{
        background-color: #f3f6f8;
        border-radius: 5px;
        color: rgb(103, 120, 130);
        cursor: pointer;
        //font-weight: 600;
        border: 0px;
        font-size: 14px;
        height: 50px;
        -webkit-box-pack: start;
        justify-content: flex-start;
      }

      `}</style>
    </Wrapper>
  );    
}
export default SearchUi