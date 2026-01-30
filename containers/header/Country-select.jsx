import React, { useEffect, useState } from "react";
import Wrapper from "../../hoc/wrapper";
import {
  INDIA_FLAG,
  AUS_FLAG,
  Empty_Location,
  new_cross,
  new_serach,
  PUERTO_FLAG,
  Right_Mark,
  SEARCH,
  THEME_COLOR,
  vlog1,
  FONT_FAMILY,
  FONT_FAMILY_LIGHT,
  FONT_FAMILY_NEWS,
  FONT_FAMILY3_REGULAR,
  FONT_FAMILY3_BOLD,
  FONT_FAMILY2,
  FONT_FAMILY_IM,
  BLACK_COLOR,
} from "../../lib/config";
import { getCookie, setCookie } from "../../lib/session";
import { getCountryList } from "../../services/order";
import CircularProgressButton from "../../components/loader/progress-loader";
import dynamic from "next/dynamic";
import isEmpty from "lodash/isEmpty";
import ReactCountryFlag from "react-country-flag"
const MobileHeader = dynamic(() => import("../../components/mobile-header/header"));

const Country_select = (props) => {
  const { close, locale, defaultC_id } = props;
  let DEfalutId = isEmpty(defaultC_id) ?  getCookie("C_id") : defaultC_id;
  const [UserValue, setUserValue] = useState("");
  const [selectedCountry, setSelectedCountry] = useState({_id: DEfalutId});
  const [country, setCountry] = useState("");
  const [SuggesionList, setSuggesionList] = useState("");

  useEffect(() => {
    getCountryFromAPi();
  }, []);

  const serchChange = (e) => {
    setUserValue(e.target.value);

    if (e.target.value.trim().length <= 0) {
      setSuggesionList("");
    } else {
      const SerchCountry = country.filter((item) => item.countryName.toLowerCase().includes(UserValue.trim()));
      setSuggesionList(SerchCountry);
    }
  };
  const ClearSearch = () => {
    setUserValue("");
    setSuggesionList("");
  };
  const getCountryFromAPi = () => {
  console.log('get country from here???')
    getCountryList()
      .then((res) => {
        setCountry(res?.data?.data);
      })
      .catch((err) => console.log("eerror", err));
  };

  const handlesetCountry = (item) => {
    setSelectedCountry(item);
  };

  const HandlesetFlag = () => {
    setCookie("C_code", selectedCountry?.countryCode);
    localStorage.setItem("C_code", selectedCountry?.countryCode)
    setCookie("C_name", selectedCountry?.countryName);
    setCookie("C_id", selectedCountry?._id);
    props?.close ? close() : props?.closeMobile("country");
    setTimeout(() => {
      window.location.reload();
    }, 500);
  };



  return (
    <Wrapper>
      {props.isMobile ? (
        <div className="mbl_country_container">
          {props?.closeMobile && (
            <div className="row m-0">
              <MobileHeader
                Headername={"Select Country"}
                icon="fa fa-arrow-left"
                onClose={() => {
                  props.closeMobile("country");
                }}
              />
            </div>
          )}
          <div className="search_box">
            <div className="row m-0">
              <div className="col-12">
              <div className="position-relative">
                <div className="position-relative">
                  <div className="new-searchMobile">
                    <img src={new_serach} className="new-searchMobile" width="100%" alt=""/>
                  </div>
                  <input type="text" placeholder={locale?.Search} className="search_webproduct" id="UserInput" value={UserValue} onChange={serchChange} />
                  {UserValue ? (
                    <div className="clear-searchMobile">
                      <img src={new_cross} className="clear-searchMobile" size="10px" onClick={ClearSearch} alt=""/>
                    </div>
                  ) : (
                    ""
                  )}
                </div>
                <div className="2">
                {SuggesionList && SuggesionList?.length > 0 && (
                  <div className="Suggesion">
                    {SuggesionList &&
                      SuggesionList?.length > 0 &&
                      SuggesionList.map((Data, index) => (
                        <Wrapper>
                          <div className="col-12 py-1 SuggesionListCountry" key={index} onClick={() => handlesetCountry(Data)}>
                            {Data.countryName}
                          </div>
                        </Wrapper>
                      ))}
                  </div>
                )}
              </div>

              </div>
              </div>
            </div>
          </div>
          {SuggesionList && SuggesionList?.length <= 0 && (
            <>
              <div className="row m-0 my-4">
                <div className="col-12">
                  <div className="d-flex align-items-center">
                    <div className="locationIcon">
                      <img
                        src={Empty_Location}
                        // class="new-search"
                        width="100%"
                        alt=""
                      />
                    </div>
                    <div className="ml-3">
                      <h6 className="m-0">
                        <span className="sorry">{locale?.Sorry}, </span>
                        <span className="subsorry_mbl">{locale?.ServiceMsg}</span>
                      </h6>
                    </div>
                  </div>
                </div>
                <div className="diverder" />
              </div>
            </>
          )}
          <div className="row m-0 mt-4">
            <div className="col-12">
              <p className="sub_text_Mbl">{locale?.DealsProductMsg}</p>
            </div>
          </div>
          {/* Falg image map */}
          <div className="flag-img mt-2 px-2">
            {country && country.map((item, index) => (
              <div className="flagSection p-2" key={index} onClick={() => handlesetCountry(item)}>
                <div className={`position-relative mb-3 ${selectedCountry?._id === item._id ? "activeFlag" : ""}`}>
                  {/* <img src={item.flagImage} className="imgFlg img-fluid" /> */}
                     <ReactCountryFlag
                     className="flagImage"
                      countryCode={item.countryCode}
                      svg
                      cdnUrl="https://cdnjs.cloudflare.com/ajax/libs/flag-icon-css/3.4.3/flags/1x1/"
                      cdnSuffix="svg"
                      title={item.countryName}
                      style={{
                          width: '50px',
                          height: '50px'
                        }}
                    />
                </div>
                <div className={`country_name ${selectedCountry?._id === item._id ? "selected_country" : ""}`}>{item.countryName}</div>
              </div>
            ))}
          </div>

          <div className="row m-0 continue_btn">
            <div className="col-12">
              {/* Continue button */}
              {selectedCountry?._id ? <CircularProgressButton buttonText={locale?.CONTINUE} onClick={HandlesetFlag} /> : <CircularProgressButton buttonText={locale?.CONTINUE} onClick={HandlesetFlag} disabled />}
            </div>
          </div>
        </div>
      ) : (
        <div className="Country_container">
          <div className="col-12 pt-3 px-4">
            <div className="position-relative">
              <div className="position-relative">
                <div className="new-search">
                  <img src={new_serach} className="new-search" width="100%" alt=""/>
                </div>
                <input type="text" placeholder={locale?.CountrySearch} className="search_webproduct" id="UserInput" value={UserValue} onChange={serchChange} />
                {UserValue ? (
                  <div className="clear-search">
                    <img src={new_cross} className="clear-search" size="10px" onClick={ClearSearch} alt=""/>
                  </div>
                ) : (
                  ""
                )}
              </div>
              <div className="2">
                {SuggesionList && SuggesionList?.length > 0 && (
                  <div className="Suggesion">
                    {SuggesionList &&
                      SuggesionList?.length > 0 &&
                      SuggesionList.map((Data, index) => (
                        <Wrapper>
                          <div className="col-12 py-1 SuggesionListCountry" key={index}  onClick={() => handlesetCountry(Data)}>
                            {Data.countryName}
                          </div>
                        </Wrapper>
                      ))}
                  </div>
                )}
              </div>
            </div>
          </div>
          <div className="d-flex px-5 pt-3 pb-2 align-items-center justify-content-center">
            {SuggesionList && SuggesionList?.length <= 0 && (
              <Wrapper>
                <div className="locationIcon">
                  <img
                    src={Empty_Location}
                    // class="new-search"
                    width="100%"
                    alt=""
                  />
                </div>
                <div>
                  <h6>
                    <span className="sorry">{locale?.Sorry}, </span>
                    <span className="subsorry">{locale?.ServiceMsg}</span>
                  </h6>
                </div>
              </Wrapper>
            )}
          </div>

          <div className="px-4 py-3 borderclassTop">
            <p className="sub_text m-0">{locale?.DealsProductMsg}</p>
          </div>

          {/* Falg image map */}
          <div className="row m-0 borderclass"></div>
          <div className="flag-img p-4">
            {country && country.map((item, index) => (
                <div className="d-flex justify-content-center">
                  <div className="flagSection cursor-pointer" key={index} onClick={() => handlesetCountry(item)}>

                    <div className="p-0">
                      <div className={`position-relative mb-3 ${selectedCountry?._id === item._id ? "activeFlag" : ""}`}>
                        {/* <img src={item.flagImage} className="imgFlg" /> */}
                         <ReactCountryFlag
                           className="flagImage" 
                            countryCode={item.countryCode}
                            svg
                            cdnUrl="https://cdnjs.cloudflare.com/ajax/libs/flag-icon-css/3.4.3/flags/1x1/"
                            cdnSuffix="svg"
                             title={item.countryName}
                              style={{
                                width: '50px',
                                height: '50px'
                              }}
                        />
                      </div>
                    </div>
                    <div className={`country_name ${selectedCountry?._id === item._id ? "selected_country" : ""}`}>{item.countryName}</div>
                  </div>
              </div>
            ))}
          </div>

          {/* Continue button */}
          {selectedCountry?._id ? (
            <div className="py-4 text-center" onClick={HandlesetFlag}>
              <button className="continuew">{locale?.CONTINUE}</button>
            </div>
          ) : (
            <div className="py-4 text-center">
              <button className="continue">{locale?.CONTINUE}</button>
            </div>
          )}
        </div>
      )}
      <style jsx>{`
        .Flag-img {
          display: grid;
          grid-template-columns: 16.65% 16.65% 16.65% 16.65% 16.65% 16.65%;
        }
        .SuggesionListCountry {
          cursor: pointer;
        }
        .borderclass {
          // border-top:1px solid #F0F0F0;
        }
        .borderclassTop {
          border-top: 7px solid #ebecf8;
          border-bottom: 1px solid#f0f0f0;
        }
        .country_name {
          font-family: ${FONT_FAMILY_IM};
          font-size: 16px;
        }
        .continue {
          background: ${selectedCountry?._id ? THEME_COLOR : "#C9CBDA"};
          border: transparent;
          color: #85868f;
          font-size: 24px;
          font-family: ${FONT_FAMILY3_REGULAR};
          width: 50%;
          height: 40px;
        }
        .continuew {
          background: #f6cd46;
          border: transparent;
          color: ${BLACK_COLOR};
          font-size: 24px;
          font-family: "BebasNeue-bold", "BebasNeue-regular";
          width: 50%;
          height: 40px;
        }
        .selected_country {
          font-family: ${FONT_FAMILY};

          font-size: 16px;
          color: ${THEME_COLOR};
        }
        .diverder {
          height: 5px;
          background: #f7f8ff;
        }
        .activeFlag:after {
          content: "";
          background: #f6cb02c4 url(${Right_Mark}) 25px no-repeat;
          background-position: center;
          opacity: 1;
          background-size: 50% 50%;
          width: 100%;
          height: 100%;
          /* top: 10px; */
          left: 0;
          /* right: 5px; */
          z-index: 99999;
          position: absolute;
          display: inline-block;
        }
        .flagSection {
          display: flex;
          flex-direction: column;
          align-items: center;
        }
        .sorry {
          color: #ef0505;
          font-family: ${FONT_FAMILY3_REGULAR};
          font-size: 24px;
        }
        .imgFlg {
          width: 100px;
        }
        .subsorry {
          font-size: 25px;
          text-transform: uppercase;
          font-family: ${FONT_FAMILY3_REGULAR};
        }
        .subsorry_mbl {
          font-size: 25px;
          text-transform: uppercase;
          font-family: ${FONT_FAMILY2};
        }
        .border-back {
          background: ${THEME_COLOR};
        }
        .locationIcon {
          width: 40px;
        }
        .sub_text {
          font-size: 28px;
          font-family: "BebasNeue-bold", "BebasNeue-regular";
          text-transform: uppercase;
          letter-spacing: 0.16px;
        }
        .sub_text_Mbl {
          font-size: 24px;
          font-family: ${FONT_FAMILY2};
          text-transform: uppercase;
          letter-spacing: -0.84px;
        }
        .Country_container {
          // height: 80vh;
          border-top: 20px solid ${THEME_COLOR};
        }
        .icon-search {
          width: 1.317vw;
          height: 0.987vw;
          left: 23px;
          top: 7px;
          opacity: 0.7;
          position: absolute;
        }
        .search_webproduct {
          height: 2.304vw;
          border: 1px solid #f7f8ff;
          width: 100%;
          color: #2f2f2f;
          background: #f5f5f5;
          font-size: 12px;
          padding: 15px 40px 14px 42px;
          border-radius: 23px;
          font-family: ${FONT_FAMILY_NEWS};
        }
        .search_webprodu placceholder {
          font-family: ${FONT_FAMILY_LIGHT};
        }
        .clear-search {
          position: absolute;
          right: 18px;
          bottom: 8px;
          cursor: pointer;
          size: 10px;
        }
        .new-search {
          position: absolute;
          // bottom: 9px;
          left: 14px;
          width: 23px;
          padding-right: 7px;
          top: 0.56vw;
        }
        .Suggesion {
          position: absolute;
          background: #f5f5f5;
          min-height: 80px;
          width: 100%;
          border-radius: 4px;
          top: 41px;
          transition: 1s;
          z-index: 1;
        }
        .mbl_country_container {
          height: 100vh;
        }
        .mbl_country_container .search_box {
          position: relative;
          width: 100%;
          padding-top: 20px;
        }
        .mbl_country_container .search_box .search_webproduct {
          border-radius: 4px;
          height: auto;
        }
        .mbl_country_container .searcg_box .search_webproduct:placeholder {
          color: #9599b9;
        }
        .mbl_country_container .search_box .new-searchMobile {
          position: absolute;
          bottom: 16px;
          left: 25px;
        }
        .mbl_country_container .search_box {
          box-shadow: 0px 3px 6px lightgray;
          padding-bottom: 15px;
        }
        .mbl_country_container .search_box .new-searchMobile img {
          width: 14px;
          height: 14px;
        }
        .mbl_country_container .search_box .clear-searchMobile {
          position: absolute;
          right: 25px;
          bottom: 17px;
          cursor: pointer;
        }
        .mbl_country_container .search_box .clear-searchMobile img {
          width: 10px;
          height: 10px;
        }
        .mbl_country_container .locationIcon {
          width: 35%;
        }
        .mbl_country_container h6 {
          color: #2f2f2f;
          line-height: 23px;
        }
        .mbl_country_container .flag-img {
          display: grid;
          grid-template-columns: 25% 25% 25% 25%;
        }
        .mbl_country_container .continue_btn {
          position: absolute;
          bottom: 0;
          width: 100%;
        }
        .mbl_country_container .continue_btn :global(button) {
          width: 100%;
        }
        .flag-img {
            grid-template-columns: 14% 14% 14% 14% 14% 14% !important;
            gap: 24px 16px;
            display: grid;
        }

        .flag-img .flagImage {
            width: 40px !important;
            height: 40px !important;
            margin-bottom: 1rem;
        }

        .flagSection .country_name {
            font-size: 13px;
            text-align: center;
        }
      `}</style>
    </Wrapper>
  );
};

export default Country_select;
