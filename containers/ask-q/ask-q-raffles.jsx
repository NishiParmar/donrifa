import React, { useState } from "react";
import _JSXStyle from "styled-jsx/style";
import { BLACK_COLOR, COLORS_KEY, PRODUCT_PLACE_HOLDER, RIGHTARROW, THEME_COLOR, THEME_COLOR_OPACITY, WHITE_COLOR } from "../../lib/config";
import Router from "next/router";
import { productQuestionPost } from "../../services/q-a";
import { parseStringToHtml } from "../../lib/parsers/html-parser";
import CircularLoaderButton from "../../components/loader/newProgress-loader";
import CloseIcon from "@material-ui/icons/Close";
import Wrapper from "../../hoc/wrapper";

const AskQRaffles = (props) => {
    const {locale} = props;
    const [char, setChar] = React.useState('')
    const [loading, setLoading] = useState(false);
    const handleChange = (e) => {
        if(e.target.value[0] !== " "){
            setChar(e.target.value);
        }
    }

    const handlepostCall = (isDrawer) => {
        let payload = {
            productId: props.ProductData.childProductId,
            question: char,
            raffleId:props.ProductData?.campaignId
        }
        productQuestionPost(payload).then(() => {
            props.handleSuccessModule(isDrawer)
        })
    }
    const handleBackFun = (event) => {
        setLoading(true);
        if(!loading){
            event.preventDefault();
            Router.back();
        }
    }
    const isColorObject = (data) => {
        return data.keyName == COLORS_KEY;
    };
    const getValueOfPrimaryUnit = (variant) => {
        let selectedIndex =
            variant &&
            variant.sizeData &&
            variant.sizeData.findIndex((unit) => unit.isPrimary);
        return selectedIndex >= 0 ? variant.sizeData[selectedIndex].size : "";
    };
    const { ProductData, isMobile, onClose } = props;
    // const { variants } = ProductData;
    console.log('smmsd111111', ProductData);
    return (
        <>
            {isMobile ?
                <div className="main_mobile">
                    <div className="col-12 py-3 sticky_header">
                        <div className="row align-items-center">
                            <div className="col-3 text-left">
                                <a >
                                    <img
                                        src={RIGHTARROW}
                                        width={"18px"}
                                        onClick={() => Router.back()}
                                        alt=""
                                    />
                                </a>
                            </div>
                            <div className="col-6 p-0 text-center">
                                <h6 className="m-0 text-uppercase">{locale?.ASKQ}</h6>
                                {/* <input className="input_fillerd" /> */}
                            </div>
                            <div className="col-3"></div>
                        </div>
                    </div>
                    <div className=" mt-3">
                        {ProductData?.images && <div className="col-12">
                            <div className="row align-items-center">
                                <div className="col-4">
                                    <img src={ProductData &&
                                        ProductData.images &&
                                        ProductData.images[0]
                                        ? (ProductData &&
                                            ProductData.images[0] &&
                                            ProductData.images[0].extraLarge) ||
                                        (ProductData &&
                                            ProductData.images[0] &&
                                            ProductData.images[0].image) ||
                                        "/images/dummy/pdp-main.jpeg"
                                        : ""} width="100%" height={"130px"} alt=""/>
                                </div>
                                <div className="col-8 pl-0">
                                    <h6 className="product_name"> {ProductData && ProductData
                                        ? ProductData.productName
                                        : ""}</h6>
                                    <div className="d-flex">
                                        {ProductData?.variants && ProductData?.variants.length > 0
                                            ? ProductData?.variants.map((variant) =>
                                                !isColorObject(variant) ? (
                                                    <div className="">
                                                        <div className="">
                                                            <p className="pro_qun_ mb-0">
                                                                {variant.keyName}:{" "}
                                                                {getValueOfPrimaryUnit(variant)}
                                                            </p>
                                                        </div>

                                                    </div>
                                                ) : isColorObject(variant) ? (
                                                    <div className="">

                                                        <div className="">
                                                            <div className="">
                                                                <p className="pro_qun_ mb-0">
                                                                    {variant.keyName} : {variant.unitData}
                                                                </p>
                                                            </div>

                                                        </div>
                                                    </div>
                                                ) : (
                                                    ""
                                                )
                                            )
                                            : ""}
                                    </div>
                                    <div className="m-0 TgDots"> {ProductData && ProductData
                                        ? parseStringToHtml(ProductData.detailDesc)
                                        : ""}</div>
                                </div>
                            </div>
                        </div>}
                        <div className="col-12">
                            <textarea
                                type="text"
                                className="formtextareaBox mt-4"
                                name="companyDesc"
                                placeholder={locale?.typeTourQuestion}
                                onChange={handleChange}
                                value={char}
                                maxLength="1000"
                            />
                            <div className="character-mobile">
                                {char.length} / {locale?.CharMsg}
                            </div>
                            <div className="button_module pt-3 col-12">
                                <div className="row center-align">
                                    <div className="col-6">
                                        <CircularLoaderButton
                                            buttonText={locale?.cancelbtn}
                                            btnCss="m-0 cancle_button_mobile"
                                            onClick={(event) => handleBackFun(event)}
                                            loading={loading}
                                        />
                                    </div>
                                    <div className="col-6 pr-0">
                                        <button 
                                            className={char.trim(" ").length >= 10 ? "save_button_mobile" : "Disablesave_button_mobile"} 
                                            onClick={handlepostCall}
                                            disabled={char.trim(" ").length < 10}
                                        >
                                            {locale?.submit}
                                        </button>    
                                    </div>
                                </div>

                            </div>
                            <div className="quation_time pt-3">
                                {locale?.ShopNotres}
                            </div>
                            <div className="quation_time ">
                                {locale?.Accuretanot} <a href="/terms">  <span style={{ color: THEME_COLOR }}>{locale?.TermAndConditon}</span> </a>
                            </div>
                        </div>


                        {/* <div className="GuideLine mt-4">
                            <p className="m-0 guideline_style"> Question & Answers Guidelines</p>
                        </div> */}
                        {/* <div className="mt-4 border-bottom pb-3">
                            <CustomCheckbox
                                label={"Get an email notification when someone answers your question. you will not be notified of responses if you do not check this option."}
                                key={"filter-desk-"}
                                onCBChange={handleFilterSelection}

                            />
                            <InputBox
                                type="text"
                                className="formInputBox "
                                name="lastName"
                                placeholder="Email"

                            />

                            <div className="quation_time pt-1">
                                Shopr will only use this email to notify you of responses to your question.
                            </div>
                        </div> */}
                        {/* <div className="quation_time pt-3">
                            Please note that your answer may take up to 72 hours to be posted.
                        </div> */}

                    </div>
                </div>

                :

                // Web View
              <Wrapper>
                <div className="close_btnproduct">
                    <CloseIcon
                        style={{ color: WHITE_COLOR, fontSize: "30px" }}
                        onClick={onClose}
                    />
                </div>
                <div className="product_container">
                    <div className="col-12">
                        <div>
                            <h5 style={{color: THEME_COLOR}}>{locale?.ASKQ}</h5>
                        </div>
                        <div className="main_quation mt-3">
                            {ProductData?.image && <div className="col-12">
                                <div className="row flex-nowrap">
                                    <div className="prodImage">
                                        <img src={ProductData?.image?.[0]
                                            ? (ProductData?.image?.[0]?.extraLarge) ||
                                              (ProductData?.image?.[0]?.image) ||
                                              PRODUCT_PLACE_HOLDER
                                            : PRODUCT_PLACE_HOLDER} width="100%" height={"100px"} style={{ objectFit: "contain", height: "6.583vw" }} alt=""/>
                                    </div>
                                    <div className="col-10 prodDesc">
                                        <h5 className="product_name"> {ProductData && ProductData
                                            ? ProductData.productName
                                            : ""}</h5>
                                        <div className="d-flex">
                                            {ProductData?.variants && ProductData?.variants.length > 0
                                                ? ProductData?.variants.map((variant) =>
                                                    !isColorObject(variant) ? (
                                                        <div className="">
                                                            <div className="">
                                                                <p className="pro_qun_ mb-0">
                                                                    {variant.keyName}:{" "}
                                                                    {getValueOfPrimaryUnit(variant)}
                                                                </p>
                                                            </div>

                                                        </div>
                                                    ) : isColorObject(variant) ? (
                                                        <div className="">

                                                            <div className="">
                                                                <div className="">
                                                                    <p className="pro_qun_ mb-0">
                                                                        {variant.keyName} : {variant.unitData}
                                                                    </p>
                                                                </div>

                                                            </div>
                                                        </div>
                                                    ) : (
                                                        ""
                                                    )
                                                )
                                                : ""}
                                        </div>
                                        <p className="m-0" style={{ fontSize: "0.79vw" }}> {ProductData && ProductData
                                            ? parseStringToHtml(ProductData.detailDesc)
                                            : ""}</p>
                                    </div>
                                </div>
                            </div>}
                            <textarea
                                type="text"
                                className="formtextareaBox mt-4"
                                name="companyDesc"
                                placeholder={locale?.typeTourQuestion}
                                onChange={handleChange}
                                value={char}
                                maxLength="1000"
                            />
                            <div className="character">
                                {char.length} / {locale?.CharMsg}
                            </div>
                            {/* <div className="GuideLine mt-4">
                            <p className="m-0 guideline_style"> Question & Answers Guidelines</p>
                        </div> */}
                            {/* <div className="mt-4 border-bottom pb-3">
                            <CustomCheckbox
                                label={"Get an email notification when someone answers your question. you will not be notified of responses if you do not check this option."}
                                key={"filter-desk-"}
                                onCBChange={handleFilterSelection}

                            />
                            <InputBox
                                type="text"
                                className="formInputBox "
                                name="lastName"
                                placeholder="Email"

                            />

                            <div className="quation_time pt-1">
                                Shopr will only use this email to notify you of responses to your question.
                            </div>
                        </div> */}
                            {/* <div className="quation_time pt-3">
                            Please note that your answer may take up to 72 hours to be posted.
                        </div> */}
                            <div className="button_module p-0 col-12 d-flex align-items-center">
                                <div>
                                <button 
                                    className={char.trim(" ").length >= 10 ? "save_button" : "Disablesave_button"} 
                                    onClick={() => handlepostCall(true)}
                                    disabled={char.trim(" ").length < 10}
                                >
                                    {locale?.Submit}
                                </button>    
                                </div>
                                {/* <button className="cancle_button" onClick={(event) => handleBackFun(event)}>Cancel</button> */}
                                <div className="pl-3">
                                    <CircularLoaderButton
                                        buttonText={locale?.cancelbtn}
                                        btnCss="m-0 cancle_button"
                                        onClick={onClose}
                                        loading={loading}
                                    />
                                </div>

                            </div>
                            <div className="quation_time pt-3">
                                {locale?.ShopNotres}
                            </div>
                            <div className="quation_time ">
                               {locale?.Accuretanot} <a href="/terms">  <span style={{ color: THEME_COLOR }}>{locale?.TermAndConditon}</span> </a>
                            </div>
                        </div>

                    </div>
                </div>
              </Wrapper>
            }
            <style jsx>
                {`
                .button_module_web{
                    display: flex;
                    justify-content: space-between;
                }
                .product_container {
                    width: 75vw;
                    height: auto;
                    padding: 30px 20px;
                    background: var(--background-color);
                }
                .close_btnproduct {
                    position: absolute;
                    right: -38px;
                    z-index: 9999;
                    cursor: pointer;
                }
                // .prodDesc{
                //     flex: 0 0 80%;
                // }
                .prodImage{
                    flex: 0 0 15%;
                }
                .center-align{
                    align-items: center;
                    justify-content: center;
                }
                :global(.product_name){
                    margin: 0px;
                    padding-bottom: 4px;
                    overflow: hidden;
                    width: 100%;
                    display: -webkit-box;
                    -webkit-line-clamp: 2;
                    -webkit-box-orient: vertical;
                    font-size : ${isMobile ? "18px" : "1.185vw"} ;
                }
                :global(.TgDots p){
                    margin: 0px;
                    padding-bottom: 4px;
                    overflow: hidden;
                    width: 100%;
                    display: -webkit-box;
                    -webkit-line-clamp: 4;
                    -webkit-box-orient: vertical;
                }

                .save_button_mobile{
                    border: none;
                    background: ${THEME_COLOR};
                    font-size: 15px;
                    color:${BLACK_COLOR};
                    padding: 10px 50px;
                    border-radius: 4px;
                 
   
                }
                .Disablesave_button_mobile{
                    border: none;
                    background: ${"#999"};
                    font-size: 15px;
                    //font-weight: 600;
                    color: white;
                    padding: 10px 50px;
                    border-radius: 4px;                    
                }
                :global(.cancle_button_mobile){
                    background: none;
                    font-size: 15px;
                    padding: 7px 45px!important;
                    background-color: #ffffff!important;
                    //font-weight: 600;
                    box-shadow: none;
                    color:${THEME_COLOR}!important;
                    padding: 0.658vw 4.608vw;
                    border: 1px solid${THEME_COLOR};  
                   
                }
                .pro_qun_{
                    font-size: ${isMobile ? "14px" : "0.856vw"} ;
                    // font-weight: 500;
                    text-transform: capitalize;
                    color: #999;
                    padding-right:10px;
                   }
                .save_button{
                    border: none;
                    background: ${THEME_COLOR};
                    font-size: 0.987vw;
                    //font-weight: 600;
                    color: ${BLACK_COLOR};
                    padding: 0.658vw 4.608vw;
                    border-radius: 4px;
                }
                .Disablesave_button{
                    border: none;
                    background: ${"#999"};
                    font-size: 0.987vw;
                    //font-weight: 600;
                    color: white;
                    padding: 0.658vw 4.608vw;
                    border-radius: 4px; 
                }
                :global(.cancle_button){
                    border: none;
                    background: none;
                    font-size: .987vw;
                    padding: 0.458vw 4.608vw!important;
                    background-color: #ffffff!important;
                    //font-weight: 600;
                    box-shadow: none;
                    color:${THEME_COLOR}!important;
                    padding: 0.658vw 4.608vw;
                    border: 1px solid${THEME_COLOR};                   
                }

                .character-mobile{
                    text-align: end;
                    font-size : 2.79vw;
                }
                    .character{
                        text-align: end;
                        font-size : 0.79vw;
                    }
                :global(.formtextareaBox) {
                    display: block;
                    width: 100%;
                    height: 5.784vw;
                    padding: 0.375rem 0.75rem;
                    line-height: 1.5;
                    background-color: #fff;
                    background-clip: padding-box;
                    border: 0.021vw solid #a2a2a2;
                    border-radius: 0.25rem;
                    transition: border-color 0.15s ease-in-out,
                    box-shadow 0.15s ease-in-out;
                    margin: 0.366vw 0;
                    font-size: 0.878vw;
                    color: ${BLACK_COLOR};
                    font-weight: normal;
                }

                :global(.formInputBox:focus),
                :global(.formtextareaBox:focus) {
                    // background-color: #fff;
                    // border-color: ${THEME_COLOR};
                    // outline: 0;
                    // box-shadow: 0 0 0 0.2rem ${THEME_COLOR_OPACITY};
                }

                :global(.formInputBox::placeholder),
                :global(.formtextareaBox::placeholder) {
                    color: #bfbfbf;
                    font-weight: lighter;
                }
                .backgraund_css{
                    background: #fafafa;
                    padding: 10px;
                    border-radius: 6px;
                }

          :global(.formInputBox) {
            display: block;
            width: 100%;
            height: 2.489vw;
            padding: 0.375rem 0.75rem;
            line-height: 1.5;
            background-color: #fff;
            background-clip: padding-box;
            border: 0.021vw solid #a2a2a2;
            border-radius: 0.25rem;
            transition: border-color 0.15s ease-in-out,
              box-shadow 0.15s ease-in-out;
            margin: 0.366vw 0;
            font-size: 0.878vw;
            color: ${BLACK_COLOR};
          }

          :global(.formInputBox:focus) {
            background-color: #fff;
            border-color: ${THEME_COLOR};
            outline: 0;
            box-shadow: 0 0 0 0.2rem ${THEME_COLOR_OPACITY};
          }

          :global(.formInputBox::placeholder) {
            color: #bfbfbf;
            font-weight: lighter;
          }

          :global(.formInputBox:disabled) {
            background-color: hsl(0, 0%, 95%);
          }
          .main_quation{
            max-width: 1143px;
          }
          .header_module h5{
            font-size: 1.317vw;
            //font-weight: 600;
          }
          .quation_time{
            color:#999;
            display: flex;
            padding-top: 4px;
            font-size : ${isMobile ? "12px" : "0.79vw"} ;
        }
        .guideline_style{
            color:${THEME_COLOR};
            font-size: 14px;
    // font-weight: 500;
        }
        @media only screen and (max-width: 500px) {
            :global(.formtextareaBox) {
                display: block;
                width: 100%;
                height: 88px;
                padding: 0.375rem 0.75rem;
                line-height: 1.5;
                background-color: #fff;
                background-clip: padding-box;
                border: 1px solid #a2a2a2;
                border-radius: 0.25rem;
                margin: 0.366vw 0;
                font-size: 12px;
                color: #000000;
                font-weight: normal;
              }
            
              :global(.formInputBox:focus),
              :global(.formtextareaBox:focus) {
                // background-color: #fff;
                // border-color: ${THEME_COLOR};
                // outline: 0;
                // box-shadow: 0 0 0 0.2rem ${THEME_COLOR_OPACITY};
              }
            
              :global(.formInputBox::placeholder),
              :global(.formtextareaBox::placeholder) {
                color: #bfbfbf;
                font-weight: lighter;
              }
            .backgraund_css{
                background: #fafafa;
                padding: 10px;
                border-radius: 6px;
                            }
          }

         `}
            </style>
        </>
    )
}
export default AskQRaffles;
