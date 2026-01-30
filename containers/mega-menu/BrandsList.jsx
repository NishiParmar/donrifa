import Image from "../../components/image/image";
import Router from "next/router";
import { BLACK_CROSS_, WHITE_COLOR } from "../../lib/config";
import { useState,useMemo, useEffect } from "react";

export default function BrandsList(props) {

  const [search, setSearch] = useState("");
  const {
    SEARCH,
    clearInput,
    myBrandRefee,
    setClearInput,
    selectedBrandChar,
    brandname2,
    brandname, 
    BrandPath,
    charcterData, 
    handlePrevent } = props;

  const handleBrandFilter = (e) => {
    setSearch(e.target.value);
  };
  const handlecorss=(e)=>{
    e.stopPropagation();
    setSearch("");
  }
  useEffect(() => {
    clearInput === true && setSearch("");
  }, [clearInput]);

  search === "" && setClearInput(false);
  
  const searchdata = useMemo(() => {
    if(brandname2.length > 0 || selectedBrandChar !== 0){
      const searchData = brandname2.filter((item) => item?.name?.toLowerCase()?.startsWith(search.trim().toLowerCase()));
     return searchData
    } else {
      const searchData = brandname.filter((item) => item?.name?.toLowerCase()?.startsWith(search.trim().toLowerCase()));
       return searchData
    }
  }, [brandname2, brandname, search]);

  return (
    <>
      <div className="col-3 border-right">
        <div className="brand_search position-relative">
          <Image alt="SEARCH" src={SEARCH} className="search_brandicon" priority/>

          <input
            type="text"
            placeholder="Search Brands"
            onClick={(e) => e.stopPropagation()}
            onChange={(e) => handleBrandFilter(e)}
            value={search}
          />
          {search.length > 0 ? (
              <div onClick={handlecorss} className="crossImg brand_title">
                  <img src={BLACK_CROSS_} style={{width: "100%",}}alt="cross" />
              </div>
            ) : ""}
        </div>

        <h6
          className="my-3 border-bottom pb-2"
          style={{ fontWeight: "bold" }}
        >
          All Brands
        </h6>
        <div
          className="col-12 px-0"
          // onScroll={handleScroll}
          style={{
            height: "385px",
            overflowY: "auto",
          }}
        >
          <div ref={myBrandRefee} style={{ visibility: 'hidden', height: '0px' }}>
            this is hide div for scroll in brand char options
          </div>
          {/* {NewBrandData && NewBrandData.length > 0 ? ( */}
            <div className="row m-0">
              <div className="col-10 p-0">
                {searchdata && searchdata.length > 0 ? searchdata.map((data, index) => (

                  <div className="" key={index}>
                    <div className="">
                      <span
                        onClick={() => {
                          // handleMenu()
                          Router.push(BrandPath(data))
                        }

                        }
                        className="brand_color"
                      >
                        <p className="brand_title ml-2">{data.name}</p>
                      </span>
                    </div>
                  </div>
                )) : <div className="col-12 ml-4 font-weight-bold mt-5 text-center no_brand">
                <p>No Brands Found!</p>
              </div>}

              </div>
                {search ? "" :
                  <div className="col-2 p-0 text-center">

                    {charcterData && charcterData.map((items, index) => (
                      items.name == "TOP" ? "" :
                        <div
                          className=""
                          onClick={(e) => handlePrevent(e, index)}
                        >
                          <p className="brand_title">
                            {items?.name}
                          </p>
                        </div>
                    ))}
                  </div>
                }
              </div>
          {/* ) : (
            <div className="col-12 no_brand">
              <p>No Brands Found!</p>
            </div>
          )} */}
        </div>
      </div>
      <style jsx>{`
        .brand_title{
          cursor: pointer;
          text-transform: uppercase;
        }
        .crossImg{
          position: absolute;
          right: 13px;
          top: 12px;
          width: 9px;
        }
        
        input[type="search"]::-webkit-search-decoration,
        input[type="search"]::-webkit-search-cancel-button,
        input[type="search"]::-webkit-search-results-button,
        input[type="search"]::-webkit-search-results-decoration {
          color: green;
          background: green;
        }

        .brand_search input {
          background: ${WHITE_COLOR};
          border: 1px solid #b6b8ce;
          height: 42px;
          width: 100%;
          padding: 0 30px;
          padding-left: 36px;
          border-radius: 33px;
        }

        .brand_search input ::placeholder  {
          color: #b6b8ce;
        }

        .brand_search:focus {
          outline: none;
      `}</style>
    </>
  )
}