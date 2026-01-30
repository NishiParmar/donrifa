import { useState, useEffect, useRef } from "react";
import { useDispatch, useSelector } from "react-redux";
import _JSXStyle from "styled-jsx/style";
import {
  PROD_LIST_PAGE,
  CAT_URL,
  OFFERS_URL,
  BRAND_URL,
  STORE_URL,
} from "../../fixtures/path/path";
import Wrapper from "../../hoc/wrapper";
import {
  BLACK_COLOR,
  THEME_BG_COLOR,
  THEME_COLOR,
  WHITE_COLOR,
} from "../../lib/config";
import { getCookie, setCookie, setLocalStorage } from "../../lib/session";
import { SET_BRANDS_MENU_DATA, STORESDATA } from "../../redux/actions/actionTypes";
import { setMenuCategories } from "../../redux/actions/categories/categories";
import Link from "next/link";
import useLang from "../../hoc/Languages"
import { FONT_FAMILY_IM } from "../../lib/config";

import { useRouter } from "next/router";
// Main Path

const NewMegaMenuComp = (props) => {
  const myStoreRefee = useRef(null);
  const myBrandRefee = useRef(null);

  const router = useRouter();

  // Safe prefetch helper
  const prefetchRoute = (path) => {
    if (typeof window === "undefined") return;

    const conn = navigator.connection || navigator.mozConnection || navigator.webkitConnection;

    // Avoid prefetch on slow networks
    if (conn && (conn.saveData || conn.effectiveType === "2g")) return;

    router.prefetch(path);
  };


  const { menu } = props;
  const [brands, setBrands] = useState([]);
  const [brandstore, setBrandstore] = useState([]);
  const [brandname, setBrandname] = useState([]);
  const [brandnameStore, setBrandnameStore] = useState([]);
  const [brandnameStore2, setBrandnameStore2] = useState([]);
  const [selectedBrandChar, setSelectedBrandChar] = useState(0);
  const [selectedStoreChar, setSelectedStoreChar] = useState(0);
  const [brandname2, setBrandname2] = useState([]);
  const [charcterData, setCharcterData] = useState([]);
  const [charcterDataStore, setCharcterDataStore] = useState([]);
  const [activeBrand, setActiveBrand] = useState(0);
  const [activeBrandStore, setActiveBrandStore] = useState(0);
  const [show, setShow] = useState(true);
  const [showStore, setShowStore] = useState(true);
  const [categories, setCategories] = useState([]);
  const [newbrand, setNewbrand] = useState([]);
  const [newbrandStore, setNewbrandStore] = useState([]);
  const [clearInput, setClearInput] = useState(false);
  const [clearInputStore, setClearInputStore] = useState(false);
  const [from, setFrom] = useState(0);
  const [signUpHeader, setSignUpHeader] = useState(null);
  const [to, setTo] = useState(20);
  const [activeid, setActiveid] = useState("");
  const [lang] = useLang();
  const [demo, setDemo] = useState(true);
  const [path, setPath] = useState("");


  useEffect(() => {
    if (brandname.length <= 0) {
      handleBrands(from, to); // Get Brands API Call
      handleStores(from, to);
    }
    setSignUpHeader(localStorage.getItem("header"));
  }, [brandname]);

  useEffect(() => {
    GetCurrentLocation()
    getCategories()
  }, [])


  useEffect(() => {
  if (window.innerWidth > 768) {
    prefetchRoute("/raffles");
    prefetchRoute("/merchandise");
    prefetchRoute("/winners");
    prefetchRoute("/Raffles-Rules");
    prefetchRoute("/contact");
  }
}, []);



  const GetCurrentLocation = () => {
    let path = window.location.pathname;
    setPath(path);
  }
  const dispatch = useDispatch();
  const dataForMenu = useSelector(state => state.menuCategories);
  const storesMenuData = useSelector(state => state.storesData);
  const brandMenuData = useSelector(state => state.brandsMenu);
  const MainPath = (CategoryItem) => {
    // setLocalStorage("query", JSON.stringify([]));
    switch (CategoryItem.linkedWith) {
      case 1:
        return `${PROD_LIST_PAGE}/${BRAND_URL}/${CategoryItem.entity &&
          CategoryItem.entity[0] &&
          CategoryItem.entity[0].name &&
          CategoryItem.entity[0].name.en.replace(/ /g, "-")
          }`;

      case 2:
        return `${PROD_LIST_PAGE}/${CAT_URL}/${CategoryItem.entity[0].name.en.replace(/ /g, "-")}/id/${CategoryItem.entity &&
          CategoryItem.entity[0] &&
          CategoryItem.entity[0].id
          // CategoryItem.entity[0].name.en.replace(/ /g, "-")
          }`;

      case 3:
        return `${PROD_LIST_PAGE}/${OFFERS_URL}/${CategoryItem.title
          .replace(/%/g, "-percentage")
          .replace(/ /g, "-")
          }}?o_id=${CategoryItem.entity &&
          CategoryItem.entity[0] &&
          CategoryItem.entity[0].id
          }`;
    }
  };

  const getCategories = async () => {
    if (dataForMenu && Object.keys(dataForMenu).length > 0) {
      setCategories(
        dataForMenu
      );
    } else {
      const CategoriesService = await import("../../services/categories");
      CategoriesService.getMenuCategories()
        .then((data) => {
          setCategories(
            data && data.data && data.data.data ? data.data.data : []
          );
          dispatch(setMenuCategories(data.data.data))
        })
        .catch((err) => {
          setCategories([]);
        });
    }
  };

  // Brand Path
  const BrandPath = (data) => {
    setLocalStorage("query", JSON.stringify([]));
    return `${PROD_LIST_PAGE}/${BRAND_URL}/${data.name
      .replace(/ /g, "-")
      }/id/${data.id
        .replace(/ /g, "-")
      }`;
  };

  const setStoreData = (data) => {
    setLocalStorage("query", JSON.stringify([]))
    setCookie("storeId", data.id);
    setCookie("storeName", data.name)
  }

  const StorePath = (data) => `/${STORE_URL}/${data.name.replace(/ /g, "-")}/${data.id}`;

  const handleStores = async (from, to) => {
    if (storesMenuData && Object.keys(storesMenuData).length > 0) {
      setBrandstore(storesMenuData.data?.data);
      setBrandnameStore(storesMenuData.data?.brandData?.data);
      setCharcterDataStore(storesMenuData.data?.brandData?.charcterData);
    } else {
      const storeMenuService = await import("../../services/menu");
      storeMenuService.getStoreMenu(from, to)
        .then((data) => {
          let responce = data && data.data && data.data.data;
          let brandresponce = data && data.data && data.data.brandData.data;
          let charcterData =
            data && data.data && data.data.brandData.charcterData;
          dispatch({ type: STORESDATA, data: data });
          setBrandstore(responce);
          setBrandnameStore(brandresponce);
          setCharcterDataStore(charcterData);
        })
        .catch((err) => {
          setBrands([]);
        });
    }
  };
  // Manage the Class based on Index
  const handleClass = (array, index) => {
    if (array.length % 2 == 0) {
      return "col-6 pb-4";
    } else {
      if (array.length == index + 1) {
        return "col-12";
      } else {
        return "col-6 pb-4";
      }
    }
  };

  // Get Brands API Call
  const handleBrands = async (from, to) => {
    if (brandMenuData && Object.keys(brandMenuData).length > 0) {
      setBrands(brandMenuData?.data?.data);
      setBrandname(brandMenuData?.data?.brandData?.data);
      setCharcterData(brandMenuData?.data?.brandData?.charcterData);
    } else {
      const brandMenuService = await import("../../services/menu");
      brandMenuService.getBrandsMenu(from, to)
        .then((data) => {
          let responce = data && data.data && data.data.data;
          let brandresponce = data && data.data && data.data.brandData.data;
          let charcterData =
            data && data.data && data.data.brandData.charcterData;

          dispatch({ type: SET_BRANDS_MENU_DATA, data: data });
          setBrands(responce);
          setBrandname(brandresponce);
          setCharcterData(charcterData);
        })
        .catch((err) => {
          setBrands([]);
        });
    }
  };



  // const handleSubCategory = (subCategory, selectedCat) => {
  //   const catName = selectedCat.catName
  //   const subCatName = subCategory.subCategoryName
  //   const catId = selectedCat.id
  //   const SubcatId = subCategory.id
  //   return `${PROD_LIST_PAGE}/${CAT_URL}/${catName.replace(/ \/ /g, "-").replace(/ /g, "-")}/${subCatName.replace(/ \/ /g, "-").replace(/ /g, "-")}/id/${catId}/${SubcatId}`;
  // }

  // const handleSubSubCategory = (subCategory, subSubCategory, selectedCat) => {
  //   const catName = selectedCat.catName
  //   const subCatName = subCategory.subCategoryName
  //   const subSubCatName = subSubCategory.subSubCategoryName
  //   const catId = selectedCat.id
  //   const SubcatId = subCategory.id
  //   const subSubId = subSubCategory.id

  //   return `${PROD_LIST_PAGE}/${CAT_URL}/${catName.replace(/ \/ /g, "-").replace(/ /g, "-")}/${subCatName.replace(/ \/ /g, "-").replace(/ /g, "-")}/${subSubCatName.replace(/ \/ /g, "-").replace(/ /g, "-")}/id/${catId}/${SubcatId}/${subSubId}`;
  // }

  // const handlecategory = (selectedCat) => {
  //   const catName = selectedCat.catName
  //   const catId = selectedCat.id
  //   return `${PROD_LIST_PAGE}/${CAT_URL}/${catName.replace(/ \/ /g, "-").replace(/ /g, "-")}/id/${catId}`;

  // }

  // // Active Brands Module
  // const handleBrand = async (data, index) => {
  //   setActiveBrand(index);
  //   const brandService = await import("../../services/menu");
  //   brandService.getBrandsDetails(data.id)
  //     .then((data) => {
  //       let responce = data && data.data && data.data.data;
  //       setNewbrand(responce);
  //     })
  //     .catch((err) => {
  //       setNewbrand([]);
  //     });
  //   setShow(false);
  // };

  // const handleStoreBrand = async (data, index) => {
  //   setActiveBrandStore(index);
  //   const getStoreService = await import("../../services/menu");
  //   getStoreService.getStoreDetails(data.id)
  //     .then((data) => {
  //       let responce = data && data.data && data.data.data;
  //       setNewbrandStore(responce);
  //     })
  //     .catch((err) => {
  //       setNewbrandStore([]);
  //     });
  //   setShowStore(false);
  // };

  // const handlePrevent = (e, index) => {
  //   e.stopPropagation();
  //   setSelectedBrandChar(index);
  //   var filter = charcterData[index]?.name;
  //   var filteredArray = brandname?.filter(
  //     (s) => s.name.toLowerCase().charAt(0) === filter
  //   );
  //   setBrandname2(filteredArray);
  //   executeScroll2();
  // };

  // const handlePreventStore = (e, index) => {
  //   e.stopPropagation();
  //   setSelectedStoreChar(index);
  //   var filter = charcterDataStore[index]?.name;
  //   var filteredArray = brandnameStore?.filter(
  //     (s) => s.name.toLowerCase().charAt(0) === filter
  //   );
  //   setBrandnameStore2(filteredArray);
  //   executeScroll();
  // };
  const executeScroll = () => myStoreRefee.current.scrollIntoView();
  const executeScroll2 = () => myBrandRefee.current.scrollIntoView();

  const handleToggleMegamenu = (e) => {
    const target = e.currentTarget;
    target.classList.add("hideMenu");
    setTimeout(() => {
      target.classList.remove("hideMenu");
    }, 100);
  }

  const handleToggleAllCatMenu = (e) => {
    const currtarget = e.currentTarget;
    const target = e.target;
    e.stopPropagation();
    !target.classList.contains("sideCategoryNameCss") && currtarget.classList.add("hideMenu");
    setTimeout(() => {
      currtarget.classList.remove("hideMenu");
    }, 100);
  }
  return (

    <Wrapper>
      {/* {menu && menu.length > 0 ? ( */}
      {demo? (
        <div
          className="ecom_wrapper bg-white"
          style={{ display: "flex", justifyContent: "center" }}
        >
          <nav className={`MegaDropMenu `}>
            <div className="col-9">
              <ul className="menu">

                  {/* <Link href="/raffles" passHref legacyBehavior>
                    <li className={`pl-4 ${path === "/raffles" ? "Active" : ""}`}>
                        <a>{lang?.RAFFLES || "RAFFLES"}</a>
                    </li>
                  </Link>

                   <Link href="/merchandise" passHref legacyBehavior>
                    <li className={path === "/merchandise" ? "Active" : ""}>
                        <a>{lang?.MERCHANDISE || "MERCHANDISE"}</a>
                    </li>
                  </Link>

                   <Link href="/winners" passHref legacyBehavior>
                    <li className={path === "/winners" ? "Active" : ""}>
                        <a>{lang?.WINNERS || "WINNERS"}</a>
                    </li>
                  </Link>

                  <Link href="/Raffles-Rules" passHref legacyBehavior>
                    <li className={path === "/Raffles-Rules" ? "Active" : ""}>
                        <a>{lang?.RULES || "RULES"}</a>
                    </li>
                  </Link>

                  <Link href="/contact" passHref legacyBehavior>
                    <li className={path === "/contact" ? "Active" : ""}>
                        <a>{lang?.CONTACTUS || "CONTACT US"}</a>
                    </li>
                  </Link> */}

                    <li
                    className={path === "/raffles" ? "Active" : ""}
                    onMouseEnter={() => prefetchRoute("/raffles")}
                    onTouchStart={() => prefetchRoute("/raffles")}
                  >
                    <Link href="/raffles" passHref legacyBehavior>
                     <a>{lang?.RAFFLES || "RAFFLES"}</a>
                    </Link>
                  </li>

                  <li
                    className={path === "/merchandise" ? "Active" : ""}
                    onMouseEnter={() => prefetchRoute("/merchandise")}
                    onTouchStart={() => prefetchRoute("/merchandise")}
                  >
                    <Link href="/merchandise" passHref legacyBehavior>
                      <a>{lang?.MERCHANDISE || "MERCHANDISE"}</a>
                    </Link>
                  </li>

                   <li
                    className={path === "/winners" ? "Active" : ""}
                    onMouseEnter={() => prefetchRoute("/winners")}
                    onTouchStart={() => prefetchRoute("/winners")}
                  >
                    <Link href="/winners" passHref legacyBehavior>
                     <a>{lang?.WINNERS || "WINNERS"}</a>
                    </Link>
                  </li>

                  <li
                    className={path === "/Raffles-Rules" ? "Active" : ""}
                    onMouseEnter={() => prefetchRoute("/Raffles-Rules")}
                    onTouchStart={() => prefetchRoute("/Raffles-Rules")}
                  >
                    <Link href="/Raffles-Rules" passHref legacyBehavior>
                    <a>{lang?.RULES || "RULES"}</a>
                    </Link>
                  </li>

                   <li
                    className={path === "/contact" ? "Active" : ""}
                    onMouseEnter={() => prefetchRoute("/contact")}
                    onTouchStart={() => prefetchRoute("/contact")}
                  >
                    <Link href="/contact" passHref legacyBehavior>
                     <a>{lang?.CONTACTUS || "CONTACT US"}</a>
                    </Link>
                  </li>
              </ul>
            </div>

            {/* <ul className="menu"> */}
            {/* All Categories Module */}
            {/* <li onClick={handleToggleAllCatMenu}
                  className="position-relative-menu py-2 allCategories pr-3 megaMenuContainer"
                  // onMouseOver={() => {
                  //   setCount(true);
                  //   setIsMenu(true);
                  // }}
                  // onMouseLeave={() => setCount(false)}
                >
                  <a className="hasDropdown">
                    All Categories
                    <i className="fa fa-angle-down" />
                  </a>
                  <ul className="row AllCategorycontainerCustom has-multi justify-content-start py-0 AllCategoriesSection px-0" style={{ maxWidth: '65vw', left: '0%' }}>
                    <div className="col-12 col-sm-11 col-md-11 col-lg-12 col-xl-12 p-0 ">
                        {categories?.length > 0 && categories.map((categori, catIndex) => (
                          <Wrapper>
                            <div className="m-0 sidebarOptions row pr-0">
                              <div className="col-3 border-right pr-0">
                              <CustomLink href={handlecategory(categori)}>
                                <div className={`sideCategoryNameCss pr-4`}>
                                  {categori.catName}
                                </div>
                              </CustomLink>
                              </div>
                            <div className="col-9 AllCategoriesRightSection overFlowCss megaMenusidebarSection pl-0 pt-3">
                              <div className="pl-3">
                              <CustomLink href={handlecategory(categori)}>
                                <div className="activeCategories pb-1">{categori?.catName}</div>
                              </CustomLink>
                              </div>
                              <div className="row m-0 flex-column cateResultCss">
                                {categori?.subCategory?.length > 0 &&
                                  categori?.subCategory.map((subCat, subCatIndex) => (
                                      <div key={subCatIndex} className="w-2522 px-3 pt-1">
                                        <CustomLink href={handleSubCategory(subCat, categori)}>
                                          <p
                                            className={`${subCat.subSubCategory?.length > 0 ? `border-bottom mb-0 pb-2 categoryNameCss categoryNameColored` : `categoryNameCss categoryNameColorbase mb-0`}`}
                                          >{subCat.subCategoryName}</p>
                                        </CustomLink>
                                        {subCat.subSubCategory?.length > 0 && subCat.subSubCategory.map((subsubCate, subsubIndex) => (
                                          <div className="py-2">
                                            <CustomLink href={handleSubSubCategory(subCat, subsubCate, categori)}>
                                              <p
                                                className="subsubCateNameCss mb-0"
                                              >{subsubCate.subSubCategoryName}</p>
                                            </CustomLink>
                                          </div>
                                        ))}
                                      </div>
                                  ))}
                              </div>
                            </div>
                      </div>
                          </Wrapper>
                      ))}

                    </div>
                  </ul>
                </li> */}
            {/* <div className="MegamenuBackLayer"></div> */}

            {/* Brands Module */}
            {/* <li onClick={handleToggleMegamenu}
                  className="position-relative-menu py-2 megaMenuContainer"
                  // onMouseOver={() => {
                  //   setCount(true);
                  //   setIsMenu(true);
                  // }}
                  // onMouseLeave={() => setCount(false)}
                >
                  <a onMouseOver={() => {setClearInput(true)}} className="hasDropdown">
                    Brands
                    <i className="fa fa-angle-down" />
                  </a>
                  <ul className="row containerCustom has-multi justify-content-center px-0 pt-4">
                    <div className="col-12 col-sm-12 col-md-12 col-lg-12 col-xl-12">
                      <div className="row">
                        <BrandsList
                          SEARCH={SEARCH}
                          setClearInput={setClearInput}
                          clearInput={clearInput}
                          myBrandRefee={myBrandRefee}
                          selectedBrandChar={selectedBrandChar}
                          brandname2={brandname2}
                          brandname={brandname}
                          BrandPath={BrandPath}
                          charcterData={charcterData}
                          handlePrevent={handlePrevent}
                        />

                        <div className="col-9">
                          <div className="row m-0">
                            {brands &&
                              brands.map((brand, brandIndex) => (
                                <div
                                  className="col-3 text-center"
                                  key={brandIndex}
                                  onClick={(e) => {
                                    e.stopPropagation()
                                    handleBrand(brand, brandIndex)
                                  }}
                                >
                                  <p
                                    className={
                                      activeBrand == brandIndex
                                        ? "m-0 active_brand"
                                        : "m-0 Inactive_brand"
                                    }
                                  >
                                    {brand.keyName}
                                  </p>
                                </div>
                              ))}

                            {show ? (
                              <div className="py-1 my-4 border-bottom border-top w-100">
                                <div className="row w-100 m-0 ">
                                  {brands &&
                                    brands.map((brand, brandIndex) =>
                                      brand && brand.data
                                        ? brand.data.map((data, index) => (
                                          <div
                                            className="col-2 py-2 brand_logo"
                                            key={index}
                                          >
                                            <a onClick={() => {
                                              Router.push(BrandPath(data))
                                              // handleMenu()
                                            }}>
                                              <Image
                                                alt="logoImage"
                                                className="blackwhite"
                                                src={data.logoImage}
                                                width="100%"
                                                height="auto"
                                              />
                                            </a>
                                          </div>
                                        ))
                                        : ""
                                    )}
                                </div>
                              </div>
                            ) : (
                              <div className="py-1 my-4 border-bottom border-top w-100">
                                <div className="row w-100 m-0 ">
                                  {newbrand &&
                                    newbrand.map((brand, brandIndex) =>
                                      brand && brand.data
                                        ? brand.data.map((data, index) => (
                                          <div
                                            className="col-2 py-2 text-center brand_logo"
                                            key={index}
                                          >
                                            <a onClick={() => {
                                              Router.push(BrandPath(data))
                                              // handleMenu()
                                            }}>
                                              <Image
                                                alt="logoImage-icon"
                                                className="blackwhite"
                                                src={data.logoImage}
                                                width="100%"
                                                height="auto"
                                                loading="lazy"
                                              />
                                            </a>
                                          </div>
                                        ))
                                        : ""
                                    )}
                                </div>
                              </div>
                            )}
                          </div>
                        </div>
                      </div>
                    </div>
                  </ul>
                </li> */}
            {/* <div className="MegamenuBackLayer"></div> */}

            {/* store list */}
            {/* <li onClick={handleToggleMegamenu}
                  className="position-relative-menu py-2 megaMenuContainer"
                  // onMouseOver={() => {
                  //   setCount(true);
                  //   setIsMenu(true);
                  // }}
                  // onMouseLeave={() => setCount(false)}
                >
                  <a onMouseOver={() => {setClearInputStore(true)}} className="hasDropdown">
                    Shops
                    <i className="fa fa-angle-down" />
                  </a>
                  <ul className="row containerCustom has-multi justify-content-left pt-4 pb-1">
                    <div className="col-12 col-sm-11 col-md-11 col-lg-12 col-xl-12 p-0">
                      <div className="row">
                        <StoresList
                          SEARCH={SEARCH}
                          clearInputStore={clearInputStore}
                          setClearInputStore={setClearInputStore}
                          myStoreRefee={myStoreRefee}
                          selectedStoreChar={selectedStoreChar}
                          brandnameStore={brandnameStore}
                          brandnameStore2={brandnameStore2}
                          StorePath={StorePath}
                          setStoreData={setStoreData}
                          charcterDataStore={charcterDataStore}
                          handlePreventStore={handlePreventStore}
                          // handleMenu={handleMenu}
                        />

                        <div className="col-9">
                          <div className="row m-0">
                            {brandstore &&
                              brandstore.map((brand, brandIndex) =>
                                brandIndex < 4 ? (
                                  <div
                                    className="col-3 text-center"
                                    key={brandIndex}
                                    onClick={(e) => {
                                        e.stopPropagation()
                                        handleStoreBrand(brand, brandIndex)
                                      }
                                    }
                                  >
                                    <p
                                      className={
                                        activeBrandStore == brandIndex
                                          ? "m-0 active_brand"
                                          : "m-0 Inactive_brand"
                                      }
                                    >
                                      {brand.keyName}
                                    </p>
                                  </div>
                                ) : (
                                  ""
                                )
                              )}

                            {showStore ? (
                              <div
                                className="py-1 my-4 border-bottom border-top w-100"
                                style={{ height: "60vh", overflow: "auto" }}
                              >
                                <div className="row w-100 m-0 justify-content-start">
                                  {brandstore &&
                                    brandstore.map((brand, brandIndex) =>
                                      brand && brand.data && activeBrandStore == brandIndex
                                        ? brand.data.map((data, index) => (
                                          <div
                                            className="col-2 py-2 text-center  brand_logo"
                                            key={index}
                                          >
                                            <a onClick={() => {
                                              Router.push(StorePath(data))
                                              // handleMenu()
                                              setStoreData(data)
                                            }}>
                                              <Image
                                                src={data.logoImage}
                                                width="100%"
                                                height="auto"
                                                alt="Brand-Icon"
                                                className="blackwhite"
                                                loading="lazy"
                                              />
                                            </a>
                                          </div>
                                        ))
                                        : ""
                                    )}
                                </div>
                              </div>
                            ) : (
                              <div
                                className="py-1 my-4 border-bottom border-top w-100"
                                style={{ height: "60vh", overflow: "auto" }}
                              >
                                <div className="row w-100 m-0 justify-content-start">
                                  {newbrandStore &&
                                    newbrandStore.map((brand, brandIndex) =>
                                      brand && brand.data && activeBrandStore == brandIndex
                                        ? brand.data.map((data, index) => (
                                          <div
                                            className="col-2 py-2 text-center brand_logo"
                                            key={index}
                                          >
                                            <a onClick={() => {
                                              Router.push(StorePath(data))
                                              // handleMenu()
                                            }}>
                                              <Image
                                                src={data.logoImage}
                                                width="100%"
                                                height="auto"
                                                alt="Brand-Icon"
                                                className="blackwhite"
                                                loading="lazy"
                                              />
                                            </a>
                                          </div>
                                        ))
                                        : ""
                                    )}
                                </div>
                              </div>
                            )}
                          </div>
                        </div>
                      </div>
                    </div>
                  </ul>
                </li> */}
            {/* <div className="MegamenuBackLayer"></div> */}

            {/* Category Module */}
            {/* {menu.map((item, index) => (
                  <Wrapper>
                    <li
                      onClick={handleToggleMegamenu}
                      className="position-relative-menu py-2 storeMenus megaMenuContainer"
                      key={"mega-menu-" + index}
                    >
                      <a href={`${MainPath(item)}`} target="_self">
                        <span className="hasDropdown" onClick={clearQuery}>
                          <span>{item.title}</span>
                          <i className="fa fa-angle-down" />
                        </span>
                      </a>
                      <Wrapper>
                        <ul
                          className={`row containerCustom has-multi justify-content-center p-0`}
                          style={{ zIndex: "99 !important" }}
                          key={index}
                        >
                          <div className="col-12 col-sm-12 col-md-12 col-lg-12 col-xl-11 ">
                            <div className="row m-0">
                              {item.column &&
                                item.column.map((subCat, subCatIndex) => (
                                  <div
                                    key={"sub-cat" + subCatIndex}
                                    style={{ width: `${subCat.width}%` }}
                                    className={`${subCat.rowsData.length > 0 && `py-4`} subCatIndex ${subCat.rowsData.some((even) => even.dataType === 1) && `categorySection`}`}
                                  >
                                    {subCat.rowsData &&
                                      subCat.rowsData.map((rowCat, rowCatIndex) => (
                                        <div key={"row-cat" + rowCatIndex}>
                                          {rowCat.dataType == 1 ? (
                                            <CustomLink
                                              href={ProductListPath(rowCat)}
                                            >
                                              <div className="menu_header" onClick={() => setLocalStorage("query", JSON.stringify([]))}>
                                                <p
                                                  className={
                                                    rowCat.textType == 1
                                                      ? `${rowCat.dataType == 1
                                                        ? "main_category_menu border-bottom"
                                                        : "main_category_menu"
                                                      }`
                                                      : ""
                                                  }
                                                >
                                                  {rowCat.text}
                                                </p>
                                              </div>
                                            </CustomLink>
                                          ) : rowCat.dataType == 3 ? (
                                            <CustomLink
                                              href={ProductListPath(rowCat)}
                                            >
                                              <div
                                                className="row justify-content-center m-0"
                                                style={{ cursor: "pointer", background: '#fff' }}
                                                onClick={() => setLocalStorage("query", JSON.stringify([]))}
                                              >
                                                {rowCat.webImages.map(
                                                  (data, index) => (
                                                    <div
                                                      className={handleClass(
                                                        rowCat.webImages,
                                                        index
                                                      )}
                                                    >
                                                      <Image
                                                        alt="icon-image"
                                                        src={
                                                          data.large || data.large
                                                        }
                                                        width="100%"
                                                        height={100 + "%"}
                                                        style={{
                                                          borderRadius: "20px",
                                                        }}
                                                        loading="lazy"
                                                      />
                                                    </div>
                                                  )
                                                )}
                                              </div>
                                            </CustomLink>
                                          ) : (
                                            <CustomLink
                                              href={ProductListPath(rowCat)}
                                            >
                                              <div className="menu_img text-center" onClick={() => setLocalStorage("query", JSON.stringify([]))}>
                                                <Image
                                                  alt="menu_img"
                                                  src={
                                                    rowCat.webImages &&
                                                      rowCat.webImages[0]
                                                      ? rowCat.webImages[0].large ||
                                                      rowCat.webImages[0].medium
                                                      : ""
                                                  }
                                                  style={{
                                                    borderRadius: "20px",
                                                    height: `${subCat.rowsData &&
                                                      subCat.rowsData.length > 1
                                                      ? "80px"
                                                      : `${rowCat.height}%`
                                                      }`,
                                                  }}
                                                  width={
                                                    subCat.rowsData &&
                                                      subCat.rowsData.length > 1
                                                      ? "80px"
                                                      : "100%"
                                                  }
                                                  loading="lazy"
                                                />
                                               
                                              </div>
                                            </CustomLink>
                                          )}
                                        </div>
                                      ))}
                                  </div>
                                ))}
                            </div>
                          </div>
                        </ul>
                      </Wrapper>
                    </li>
                    <div className="MegamenuBackLayer"></div>
                  </Wrapper>
                ))} */}

            {/* Sale Module */}
            {/* <li className="position-relative-menu pb-0">
                  <a className="product_sale" href="/offers">
                    SALE!
                  </a>
                </li> */}
            {/* </ul> */}
          </nav>

        </div>
      ) : (
        ""
      )}

      <style jsx>{`
      .menu li {
        color:#2F2F2F;
        padding:7px 0px;
        font-size:17px !important;
        cursor:pointer;
        font-family:${FONT_FAMILY_IM};
      }

      :global(.Active a) {
        color:${THEME_COLOR} !important;
        padding:7px 0px;
        font-size:17px !important;
        cursor:pointer;
        font-family:${FONT_FAMILY_IM};
      }
      .Active {
        border-bottom:4px solid ${THEME_COLOR};
      }
      .megaMenuContainer:hover + .MegamenuBackLayer{
        display: block!important;          
      }

      .AllCategoriesSection::-webkit-scrollbar {
        width: 10px!important;
        scroll-behavior: smooth;
      }
      .AllCategoriesSection::-webkit-scrollbar-thumb{
        border-radius: 10px;
      }

      .AllCategoriesRightSection::-webkit-scrollbar{
        height: 10px!important;
        background-color: red;
      }
      .AllCategoriesRightSection::-webkit-scrollbar-thumb:horizontal{
          border-radius: 10px;
      }


      .MegamenuBackLayer{
        display: none;
        background: rgba(0, 0, 0, 0.4);
        position: fixed;
        height: 100%;
        width: 100%;
        // top: 8.799vw;
        top: 146px;
        left: 0px;
        z-index: 9;
      }

      .categorySection:nth-child(2n){
        background: #fff8f0;
      }

      .allCategories{
        // border-right: 1px solid #dad9d9; 
        padding-left: 32px;
      }

      .allCategories:hover .sidebarOptions:first-child .megaMenusidebarSection{
        display: block !important;
        position: absolute;
        right: 0;
        top: 0;
      }

      .AllCategorycontainerCustom .sidebarOptions:first-child{
        padding-top:12px;
      }

      .allCategories:hover .sidebarOptions:first-child .sideCategoryNameCss{
        // color: #b68150 !important;
        // border-right: 3px solid #b68150;
      }

      .allCategories:hover{
        border-bottom: 3px solid #d5b69a; 
      }

      .storeMenus:nth-last-child(2){
        padding-right: 40px;
      }

      :global(.menu_header p) {
        font-size: 13px;
        padding: 10px 15px;
        // font-weight: 500;
        cursor: pointer;
        margin-bottom: 0;
      }

      .activeCategories{
        font-size: 14px;
        //font-weight: 700;
        border-bottom: 1px solid ${THEME_BG_COLOR};
      }

      .activeTabCss {
        color: ${THEME_COLOR}!important;
        border-right: 3px solid ${THEME_COLOR}
      }

      .cateResultCss {
        height: 68vh;
        grid-auto-flow: column;
      }

      .categoryNameCss {
        font-size: 13px;
        //font-weight: 600;
        padding: 5px 25px 5px 0px;
        cursor: pointer;
        width: fit-content;
      }

      .categoryNameColorbase{
        color: #000000bf;
        font-size: 13px;
        // font-weight: 500;
        cursor: pointer;
      }

      .categoryNameColored{
        color: #000;
        //font-weight: 600;
      }

      .sideCategoryNameCss {
        color: #000;
        font-size: 13px;
        padding: 5px 25px 5px 0px;
        cursor: pointer;
        width: 100%;
      }

      .subsubCateNameCss {
        color: #000000bf;
        font-size: 13px;
        // font-weight: 500;
        padding: 3px 0;
        cursor: pointer;
      }

      .overFlowCss {
        overflow: auto;
        background: #FFF8F0;
      }
      .overFlowCss::-webkit-scrollbar {
        height: 5px;
      }

      :global(.MegaDropMenu) {
        box-shadow: 1px 1px 1px rgba(0, 0, 0, 0.1);
        display: flex;
        justify-content: center;
        align-items: center;
      }

      :global(.main_category_menu) {
        //font-weight: 700 !important;
        font-size: 15px !important;
        width: 65%;
        padding-bottom: 5px !important;
        margin-bottom: 5px;
        font-size: 14px !important;
      }

      :global(.search_brandicon) {
        position: absolute;
        left: 13px;
        top: 14px;
        width: 15px;
      }
      .close_btn_brand {
        position: absolute;
        right: 2%;
        top: 0px;
        cursor: pointer;
      }
      .brand_color {
        text-decoration: none;
        color: ${BLACK_COLOR};
      }

      .brand_search input {
        background: ${WHITE_COLOR};
        border: 1px solid #b6b8ce;
        height: 42px;
        width: 100%;
        padding: 0 10px;
        padding-left: 36px;
        border-radius: 33px;
      }

      .brand_search input ::placeholder  {
        color: #b6b8ce;
      }

      .brand_search:focus {
        outline: none;
      }

      .Inactive_brand {
        text-align: center;
        border: 1px solid #b6b8ce;
        color: #b6b8ce;
        display: flex;
        justify-content: center;
        align-items: center;
        padding: 10px 0;
        cursor: pointer;
        border-radius: 24px;
      }

      .close_btn {
        position: absolute;
        right: 2%;
        cursor: pointer;
        top: 5%;
      }

      .active_brand {
        text-align: center;
        border: 1px solid ${THEME_COLOR} !important;
        display: flex;
        color: ${THEME_COLOR} !important;
        justify-content: center;
        align-items: center;
        padding: 10px 0;
        cursor: pointer;
        border-radius: 24px;
      }

      .brand_title {
        font-size: 13px;
        text-transform: capitalize;
        cursor: pointer;
      }

      .brand_logo {
        cursor: pointer;
      }

      .block_menu .menu li:hover .containerCustom {
        display: none !important;
      }

      :global(.menu_img) {
        margin-right: 20px;
        cursor: pointer;
      }

      :global(.menu_img p) {
        font-size: 15px;
        margin: 15px 0;
        text-align: center;
        // font-weight: 500;
      }

      .no_brand {
        height: 230px;
        align-items: center;
        display: flex;
        justify-content: center;
        font-size: 15px;
      }

      :global(.ecom_wrapper) {
        // box-shadow: 0 1px 1px 0 rgb(0 0 0 / 16%);
        // padding: 8px 0;
        // padding-top: 40px;

        // top:  ${getCookie("catId") || signUpHeader ? `100px` : `60px`};
        top:  ${getCookie("catId") || signUpHeader ? `100px` : `60px`};
        z-index: 15;
        position: sticky;
        box-shadow: 0 4px 12px 0 rgb(0 0 0 / 5%);
        width: 100%;
      }

      :global(.dropbtn) {
        background-color: #4caf50;
        color: white;
        padding: 16px;
        font-size: 16px;
        border: none;
      }

      .wrapper.animated.slideInDownFixed {
        position: fixed;
        background: #fff;
        width: 100%;
        z-index: 99;
        padding: 8px 0;
        top: 68px;
        transition: 0.3s;
      }

      :global(.dropdown) {
        position: relative;
        display: inline-block;
      }

      :global(.dropdown-content) {
        display: none;
        position: absolute;
        background-color: #f1f1f1;
        min-width: 160px;
        box-shadow: 0px 8px 16px 0px rgba(0, 0, 0, 0.2);
        z-index: 1;
      }

      .hasDropdown {
          font-size: 0.856vw!important;
        // font-size: 0.73rem!important;
          //font-weight: 600;
      }

      :global(.dropdown-content a) {
        color: black;
        padding: 12px 16px;
        text-decoration: none;
        display: block;
      }

      :global(.dropdown-content a:hover) {
        background-color: #ddd;
      }

      :global(.dropdown:hover .dropdown-content) {
        display: block;
      }

      :global(.dropdown:hover .dropbtn) {
        background-color: #3e8e41;
      }

      :global(.containerCustom) {
        padding-bottom: 35px;
        flex-direction: row !important;
        height: auto!important;
        width: 95vw;
        left: 2%;
      }

      :global(.AllCategorycontainerCustom) {
        padding-bottom: 35px;
        flex-direction: row !important;
        height: 74vh!important;
        width: 62vw;
        left: 2%;
      }

      :global(.No_catogery) {
        height: auto !important;
      }

      .product_sale {
        font-size: 13px;
        //font-weight: 600;

        position: relative;
        top: 5px;
        animation: blinkingBackground 2s infinite;
      }
      @keyframes blinkingBackground {
        0% {
          color: #5cd9f7;
        }
        25% {
          color: #ff5c7f;
        }
        50% {
          color: #ffd36f;
        }
        75% {
          color: #ff52e4;
        }
        85% {
          color: #2ae2d4;
        }
        100% {
          color: #60fa53;
        }
      }`}</style>
    </Wrapper>
  );
};

export default NewMegaMenuComp