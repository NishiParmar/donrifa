import React from "react";
import _JSXStyle from "styled-jsx/style";
import CustomCheckbox from "../../components/checkbox/checkbox";
import { BLACK_COLOR, THEME_COLOR, THEME_COLOR_OPACITY } from "../../lib/config";
import Router from "next/router";

const AnswersQ = () => {
    const [char, setChar] = React.useState('')
    const handleChange = (e) => {
        setChar(e.target.value)
    }
    const handleFilterSelection = () => {

    }
    return (
        <>
            <div className="main_padding">
                <div className="col-12">
                    <div className="header_module">
                        <h5>Answer a Question</h5>
                    </div>
                    <div className="main_quation mt-3">
                        <div className="">
                            <div className="backgraund_css">
                                <div className="Question  d-flex">
                                    <div className="" style={{ fontSize: "14px", fontWeight: "600" }}>
                                        Q
                                    </div>
                                    <div className="pl-2" style={{ fontSize: "13px", fontWeight: "600" }}>
                                        Lorem ipsum dolor sit amet. Aut recusandae quae non tenetur similique ex doloremque necessitatibus nam dolores ullam sed aliquam recusandae et internos beatae?
                                    </div>

                                </div>
                                <div className="quation_time pl-3 pt-1">
                                    Asked 20 h ago by kthqco
                                </div>
                            </div>
                        </div>
                        <textarea
                            type="text"
                            className="formtextareaBox mt-4"
                            name="companyDesc"
                            placeholder="Enter your Answer"
                            onChange={handleChange}
                            value={char}
                        />
                        <div className="character">
                            {char.length} / 1000 characters
                        </div>
                        <div className="GuideLine mt-4">
                            <p className="m-0 guideline_style"> Question & Answers Guidelines</p>
                        </div>
                        <div className="mt-4 border-bottom">
                            <CustomCheckbox
                                label={"I work at shop"}
                                key={"filter-desk-"}
                                onCBChange={handleFilterSelection}

                            />
                            <CustomCheckbox
                                label={"I received free sample"}
                                key={"filter-desk-"}
                                onCBChange={handleFilterSelection}

                            />
                        </div>
                        <div className="quation_time pt-3">
                            Please note that your answer may take up to 72 hours to be posted.
                        </div>
                        <div className="button_module pt-3">
                            <button className="save_button" >Submit</button>
                            <button className="cancle_button" onClick={()=>Router.back()}>Cancel</button>

                        </div>
                        <div className="quation_time pt-3">
                            Shop is not responsible for answer provided by community Answers, Customers, or other third parties.
                        </div>
                        <div className="quation_time ">
                            Accuracy not guaranteed. <a href="/terms">  <span style={{ color: THEME_COLOR }}>Terms and Conditions.</span> </a>
                        </div>
                    </div>

                </div>
            </div>
            <style jsx>
                {`
                .save_button{
                    border: none;
    background: ${THEME_COLOR};
    font-size: 15px;
    //font-weight: 600;
    color: white;
    padding: 10px 70px;
    border-radius: 25px;
                }
                .cancle_button{
                    border: none;
                    background: none;
                    font-size: 15px;
                    //font-weight: 600;
                    color: ${THEME_COLOR};
                    padding: 10px 70px;
                    
                }
 .character{
    text-align: end;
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
    background-color: #fff;
    border-color: ${THEME_COLOR};
    outline: 0;
    box-shadow: 0 0 0 0.2rem ${THEME_COLOR_OPACITY};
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
          .main_padding{
            padding-top: 10.533vw;
            max-width: 1366px;
            min-width: 1128px;
            margin: 0px auto;
          }
          .main_quation{
            max-width: 1000px;  
          }
          .header_module h5{
            font-size: 1.317vw;
            //font-weight: 600;
          }
          .quation_time{
            color:#999;
            display: flex;
            padding-top: 4px;
        }
        .guideline_style{
            color:${THEME_COLOR};
            font-size: 14px;
    // font-weight: 500;
        }
         `}
            </style>
        </>
    )
}
export default AnswersQ;