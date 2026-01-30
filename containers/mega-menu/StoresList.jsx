import {useState, useMemo, useEffect} from 'react';
import Image from '../../components/image/image';
import { BLACK_CROSS_, WHITE_COLOR } from '../../lib/config';

function StoresList(props) {
  const [searchStore, setSearchStore] = useState("");

  const {
    SEARCH,
    myStoreRefee,
    clearInputStore,
    setClearInputStore,
    selectedStoreChar,
    brandnameStore,
    brandnameStore2,
    // handleMenu,
    StorePath,
    setStoreData,
    charcterDataStore,
    handlePreventStore
  } = props;

  const handleStoreFilter = (e) => {
    setSearchStore(e.target.value);
  };
  const handlecorss=(e)=>{
    e.stopPropagation();
    setSearchStore("");
  }

  useEffect(() => {
    clearInputStore === true && setSearchStore("");
  }, [clearInputStore]);

  searchStore === "" && setClearInputStore(false);
  
  const storeSearchdata = useMemo(() => {
    if(brandnameStore2.length > 0 || selectedStoreChar !== 0){
      const storeSearchData = brandnameStore2.filter((item) => item?.name?.toLowerCase()?.startsWith(searchStore.trim().toLowerCase()));
     return storeSearchData
    } else {
      const storeSearchData = brandnameStore.filter((item) => item?.name?.toLowerCase()?.startsWith(searchStore.trim().toLowerCase()));
       return storeSearchData
    }
  }, [brandnameStore2, brandnameStore, searchStore]);
  return (
    <>
      <div className="col-3 pl-4 border-right">
        <div className="brand_search position-relative">
          <Image
            src={SEARCH}
            className="search_brandicon"
            alt="Search"
            loading="lazy"
            priority
          />
          <input
            type="text"
            onClick={(e) => e.stopPropagation()}
            placeholder="Search Shops"
            value={searchStore}
            onChange={(e) => handleStoreFilter(e)}
          />
            {searchStore.length > 0 ? (
              <div onClick={handlecorss} className="crossImg brand_title">
                  <img src={BLACK_CROSS_} style={{width: "100%",}}alt="cross" />
              </div>
            )   
            :" "}
          
        </div>

        {/* Brand List Module */}
        <h6 className="my-3 border-bottom pb-2" style={{ fontWeight: '700' }}>All Shops</h6>
        <div
          className="col-12"
          // onScroll={handleScrollStore}
          style={{
            height: "385px",
            overflowY: "auto",
          }}
        >
          <div ref={myStoreRefee} style={{ visibility: 'hidden', height: '0px' }}>
            this is hide div for scroll in brand char options
          </div>
          {/* {NewStoreData && NewStoreData.length > 0 ? ( */}
            <div className="row">
              <div className="col-10 p-0">
                {storeSearchdata && storeSearchdata.length > 0 ? storeSearchdata.map((data, index) => (

                  <div className="" key={index}>
                    <div className="">
                    <a href={StorePath(data)}>
                      <span
                        onClick={() => {
                          setStoreData(data);
                        }

                        }
                        className="brand_color"
                      >
                        <p className="brand_title ml-2">{data.name}</p>
                      </span>
                      </a>
                    </div>
                  </div>
                )) : <div className="col-12 ml-4 font-weight-bold mt-5 text-center no_brand">
                <p>No Shop Found!</p>
              </div>
              }
              </div>
              {searchStore ? "" :
                <div className="col-2 p-0 text-center">

                  {charcterDataStore && charcterDataStore.map((items, index) => (
                    items.name == "TOP" ? "" :
                      <div
                        className=""
                        onClick={(e) => handlePreventStore(e, index)}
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
              <p>No Shop Found!</p>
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
        .brand_search input {
          background: ${WHITE_COLOR};
          border: 1px solid #b6b8ce;
          height: 42px;
          width: 100%;
          padding: 0 10px;
          padding-right:29px;
          padding-left: 36px;
          border-radius: 33px;
        }

        .brand_search input ::placeholder  {
          color: #b6b8ce;
        }

        .brand_search:focus {
          outline: none;
        }
      `}</style>  
    </>
  )
}

export default StoresList