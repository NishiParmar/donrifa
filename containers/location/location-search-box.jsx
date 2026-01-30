// Main react Components
import React from "react";
import _JSXStyle from "styled-jsx/style";
import PlacesAutocomplete from "react-places-autocomplete";
import dynamic from "next/dynamic";

// Wrapper Components
import Wrapper from "../../hoc/wrapper";

// Img && Color
import {
  WHITE_COLOR,
  CROSS,
  Google_Icon,
  BLACK_COLOR,
  THEME_COLOR_OPACITY,
  THEME_COLOR,
} from "../../lib/config";
const SearchUi = dynamic(() => import("./searchUiSection"));

import NormalTabs from "../../components/tabs/normal-tabs";

// Services Components
import { setCookie, getCookie } from "../../lib/session";
import {
  getCityFromGoogle,
  getCountryFromGoogle,
  getAreaFromGoogle,
  getZipCodeFromGoogle,
  getStateFromGoogle,
} from "../../lib/location/location";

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

const searchOptions = {
  // types: ["establishment"],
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

export default class LocationSearchInput extends React.Component {
  constructor(props) {
    super(props);
    this.state = {
      address: "",
      showForm: false,
      isNewAdrChanged: false,
      recentSearchedAddress: [],
      insideBlockClick : false
    };
  }

  addNewAddressToRecentSearches = (addr) => {
    let obj = [...this.state.recentSearchedAddress];
    if (obj.length >= 3) {
      obj[0] = addr;
      this.setState({ recentSearchedAddress: obj });
      setCookie("recentSearches", JSON.stringify(obj));
    } else {
      let getIndex = obj.findIndex((k) => k.lat === addr.lat);
      if (typeof getIndex === "number" && getIndex > -1) {
      } else {
        obj.push(addr);
        this.setState({ recentSearchedAddress: obj });
        setCookie("recentSearches", JSON.stringify(obj));
      }
    }
  };

  componentDidMount() {
    document.addEventListener('mousedown', this.handleClick, false)
    this.props.onRef ? this.props.onRef(this) : "";
    let recentSearches = getCookie("recentSearches");
    if (recentSearches == null || recentSearches == undefined) {
      this.setState({ recentSearchedAddress: [] });
    } else {
      this.setState({ recentSearchedAddress: JSON.parse(recentSearches) });
    }
  }

  componentWillUnmount() {
    document.removeEventListener('mousedown', this.handleClick, false)
    this.setState({ address: "" });
  }
  handleClick = (e) => {
    if(this.node?.contains(e.target)) {
      this.setState({
        insideBlockClick: true,
      })
      return
    } else {
      this.setState({
        insideBlockClick: false,
      })
    }
    return 
  }

  // search change
  handleChange = (address) => {
    this.setState({ address: address, isNewAdrChanged: true }, () => {});
  };

  // search select
  handleSelect = async (address) => {
    let country = "";
    let city = "";
    let area = "";
    let zipCode = "";
    let state = "";
    let addressString = "";
    const { showOnlyAddress } = this.props;
    const googleAddressService = await import("react-places-autocomplete");
    googleAddressService.geocodeByAddress(address)
      .then((results) => {
       
        document.getElementById("locationInput").blur();
        country = getCountryFromGoogle(results[0].address_components);
        city = getCityFromGoogle(results[0].address_components);
        area = getAreaFromGoogle(results[0].address_components);
        zipCode = getZipCodeFromGoogle(results[0].address_components);
        state = getStateFromGoogle(results[0].address_components)
        let addressLine = address.toString().substr(0, address.indexOf(area)) || address;
        // console.log('dbjbdjbdc', addressLine);
        addressString = addressLine && addressLine.length > 1 && showOnlyAddress
        ? addressLine
        : address;
        this.handleChange(
          addressLine && addressLine.length > 1 && showOnlyAddress
            ? addressLine
            : address
        );
        return googleAddressService.getLatLng(results[0]);
      })
      .then((latLng) => {
        this.updateData(latLng, city, country, area, zipCode,state, addressString)
      })
      .catch((error) => console.error("Error", error));
  };

  updateData(data, city, country, area, zipCode,state, addressString = "") {
    data["address"] = addressString || this.state.address;
    data["city"] = city;
    data["country"] = country;
    data["area"] = area;
    data["zipCode"] = zipCode;
    data["state"] = state;
    this.addNewAddressToRecentSearches(data);
    this.props.updateLocation(data);
  }

  componentWillReceiveProps = async (nextProps) => {
    (await !this.state.isNewAdrChanged) ? this.clearAddress() : "";
    this.props.locErrMessage ? this.clearAddress() : "";
    await this.setState({
      address:
        nextProps.address && !this.state.isNewAdrChanged || nextProps.address !== this.state.address
          ? nextProps.address
          : this.state.address,
      showForm: true,
    });
  };

  clearAddress() {
    this.setState({ address: "" });
  }

  clearState = () => this.setState({ isNewAdrChanged: false });

  onValueChanger = (address) => {
    this.setState({ address: address, showForm: true, isNewAdrChanged: true });
  };

  // handleChangeStatus = () => {
  //   this.props.status();
  // };
  handlesetState = () => {
    this.setState({ address: "" });
    this.clearState();
  };

  handleFocus = (data) => {
    setTimeout(() => {
      this.setState({
        isFocus: !this.state.isFocus
      })
    }, data)
  }

  render() {
    const { locale, inputStyle, isHomePageUniq } = this.props;
    const { isFocus, insideBlockClick } = this.state;

    const showCurrentLocBar = isFocus || this.state.address || insideBlockClick

    const tabs = [
      { label: locale?.Delivery },
      { label: locale?.Pickup },
    ]
   
    return (
      <Wrapper>
        {isHomePageUniq ? (
          <PlacesAutocomplete
            value={this.state.address}
            onChange={this.handleChange}
            onSelect={this.handleSelect}
            debounce={750}
            searchOptions={searchOptions}
          >
          {({ getInputProps, suggestions, getSuggestionItemProps }) => (
            <Wrapper>
              <div
                className={
                  this.props.sellerProfile
                    ? "position-relative sellerlocationSearchBox"
                    : "position-relative locationSearchBox "
                }
              >
                <input
                  {...getInputProps({
                    disabled: this.props.disabled,
                    placeholder:
                      this.props.placeHolder || locale
                        ? locale.locationSel.locPlaceholder
                        : locale.SearchForArea,
                    className: "location-input-box",
                    maxlength: "30",
                    style: inputStyle ? { ...inputStyle } : {},
                    id: this.props.id,
                  })}
                  id="locationInput"
                  onFocus={() => this.handleFocus(0)}
                  onBlur={() => this.handleFocus(200)}
                />
                {this.props.profileAddress && (
                  <spna
                    className="areaLabel"
                    onClick={this.props.handleLocationDrawer}
                  >
                    {locale?.FindArea}
                  </spna>
                )}
              {showCurrentLocBar && (
                <div 
                  className="BongMeDropdownContainer suggestionBox p-1 mt-1 bg-white"
                  ref={node => this.node = node}
                >
                  <NormalTabs 
                    activeTabCss={true}
                    // Tabs Name
                    tabs={tabs}
                    //Tabs Component
                    tabContent={[
                      { content: 
                        <SearchUi
                          suggestions={suggestions} 
                          getSuggestionItemProps={getSuggestionItemProps} 
                          showCurrentLocBar={showCurrentLocBar}
                          handleLocation={this.props.handleLocation}
                          serachBarLength={this.props.serachBarLength}
                          address={this.state.address}
                        /> 
                      }, 
                      { content: 
                        <SearchUi 
                          suggestions={suggestions} 
                          getSuggestionItemProps={getSuggestionItemProps} 
                          showCurrentLocBar={showCurrentLocBar}
                          handleLocation={this.props.handleLocation}
                          serachBarLength={this.props.serachBarLength}
                          address={this.state.address}
                        /> 
                      },  
                    ]}
                    // Tab Css
                    stylee={{
                      width: "auto!important",
                      color: BLACK_COLOR,
                      fontWeight: "600",
                      fontSize: "15px",
                    }}
                  />
                </div>
              )}
              </div>
            </Wrapper>
          )}
        </PlacesAutocomplete>
        ) : (
          <PlacesAutocomplete
            value={this.state.address}
            onChange={this.handleChange}
            onSelect={this.handleSelect}
            debounce={750}
            searchOptions={searchOptions}
          >
            {({ getInputProps, suggestions, getSuggestionItemProps }) => (
              <Wrapper>
                <div
                  className={
                    this.props.sellerProfile
                      ? "position-relative sellerlocationSearchBox"
                      : "position-relative locationSearchBox "
                  }
                >
                  <input
                    {...getInputProps({
                      disabled: this.props.disabled,
                      placeholder:
                        this.props.placeHolder || locale
                          ? locale?.locationSel?.locPlaceholder
                          : locale.SearchForArea,
                      className: "location-input-box",
                      maxlength: "30",
                      style: inputStyle ? { ...inputStyle } : {},
                      id: this.props.id,
                    })}
                    id="locationInput"
                    onFocus={() => this.handleFocus(0)}
                    onBlur={() => this.handleFocus(200)}
                  />
                  {this.props.profileAddress && (
                    <spna
                      className="areaLabel"
                      onClick={this.props.handleLocationDrawer}
                    >
                      {locale?.FindArea}
                    </spna>
                  )}
                  {this.state.address !== "" && (
                  <img
                    src={CROSS}
                    className="cross-img "
                    alt="location"
                    onClick={() => {
                      this.handlesetState();
                    }}
                  />
                )}
                  {suggestions && suggestions.length > 0 ? (
                    <div className="autocomplete-dropdown-container mt-1">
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
                          >
                            <span className="sugText">
                              {/* {suggestion.description} */}
                              {funcToMakeStringBold(suggestion.description,this.state.address)}
                            </span>
                          </div>
                        );
                      })}
                      <div className="col-12 d-flex justify-content-end">
                        <img src={Google_Icon} alt=""/>
                      </div>
                    </div>
                  ) : (
                    ""
                  )}
                </div>
              </Wrapper>
            )}
          </PlacesAutocomplete>
        
        )}
        <style jsx>
          {`
            .areaLabel {
              width: 74px;
              font-size: 13px;
              color: #541871;
              //font-weight: 600;
            }
            
            .sugText {
              font-size: 14px;
              color: rgb(57, 61, 64);
            }
            .suggestionBox {
              border-radius:14px!important;
            }
            .location-input-box {
              font-size: 30px;
              width: 200px;
              height: 30px;
              padding: 0 10px;
              white-space: nowrap;
              overflow: hidden;
              text-overflow: ellipsis;
              // font-weight: 500;
            }

            .autocomplete-dropdown-container {
              border-radius: 3px;
              padding: 3px;
              box-shadow: 1px 1px 10px -2px rgba(0, 0, 0, 0.3);
              position: absolute;
              z-index: 999;
              background: #fff;
              width: ${this.props.serachBarLength ? "95% !important" : "100%"};
            }
            .BongMeDropdownContainer {
              border-radius: 3px;
              box-shadow: ${showCurrentLocBar? "1px 1px 10px -2px rgba(0, 0, 0, 0.3)": ""};
              position: absolute;
              z-index: 999;
              width: ${this.props.serachBarLength ? "95% !important" : "100%"};
            }
            :globle(.BongMeDropdownContainer .tabBar) {
              position: unset!important; 
              top: "";
              padding: 8px 15px 0 15px !important;
            }
            :globle(.BongMeDropdownContainer .tabBar .MuiTab-textColorInherit.Mui-selected) {
              opacity: 1;
              color: ${THEME_COLOR} !important;
            }
            :globle(.BongMeDropdownContainer .tabBar button) {
              opacity: 1;
              
            }
            :globle(.NormalTabs-tabLabel-54:focus, .NormalTabs-tabLabel-54:active){
              color :${THEME_COLOR}
            }
            .cross-img {
              position: absolute;
              width: 10px;
              height: 15px;
              right: 14px;
              top: 19px;
              cursor: pointer;
            }

            .locationSearchBox :global(input) {
              width: ${this.props.serachBarLength
                ? "95% !important"
                : `${this.props.profileAddress ? "95%" : "100%"}`};
              border-width: 1px;
              border-style: solid;
              padding: 5px 38px 5px 8px;
              border-color: rgb(212, 213, 217);
              border-radius: 1px;
              height: ${this.props.cannabis
                ? "78px !important"
                : "52px !important"};
              font-size: 16px;
              // font-weight: 500;
              box-shadow: ${this.props.isDrizly
                ? "none"
                : "0px 3px 6px #00000029"};
              text-overflow: ellipsis !important;
              white-space: nowrap !important;
              overflow: hidden !important;
            }

            .locationSearchBox :global(input:focus) {
              outline: none !important;
            }

            .sellerlocationSearchBox :global(input) {
              display: block;
              width: 100%;
              height: 2.489vw;
              padding: 0.375rem 0.75rem;
              line-height: 1.5;
              background-color: ${WHITE_COLOR};
              background-clip: padding-box;
              border: 0.021vw solid #a2a2a2;
              border-radius: 24px;
              transition: border-color 0.15s ease-in-out,
                box-shadow 0.15s ease-in-out;
              margin: 0.366vw 0;
              font-size: 0.878vw;
              color: ${BLACK_COLOR};
            }
            .locationSearchBox :global(input)::placeholder {
              color: black;
              font-weight: 400;
            }
            .sellerlocationSearchBox :global(input):focus {
              background-color: ${WHITE_COLOR};
              border-color: ${THEME_COLOR};
              outline: 0;
              box-shadow: 0 0 0 0.2rem ${THEME_COLOR_OPACITY};
            }

            .sellerlocationSearchBox :global(input):disabled {
              color: ${BLACK_COLOR};
              opacity: 0.5;
            }
            .sellerlocationSearchBox :global(input)::placeholder {
              color: #bfbfbf;
              font-weight: lighter;
            }
          `}
        </style>
      </Wrapper>
    );
  }
}

// width: ${this.props.serachBarLength ? '95% !important' : '100%' };
