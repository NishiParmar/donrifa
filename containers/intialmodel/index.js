import React from "react";
import _JSXStyle from "styled-jsx/style";
import { CDN_IMAGE, HardCodedPassword, THEME_COLOR, website_logo } from "../../lib/config";
import { setCookie } from "../../lib/session";
const IntialModel = (props) => {
    const [password, setPassword] = React.useState()
    const [error, setError] = React.useState()
    const handleChnage = (e) => {
        setPassword(e.target.value)
    }
    const handleConfirm = () => {
        if (password == HardCodedPassword) {
            setCookie("passwordAllow", true)
            window.location.reload();
        } else {
            setError("Please Enter Valid Password")
            setTimeout(() => {
                setError("")
            }, 1500)
        }
    }
    return (
        <div>
            <div className="main_wrapper">
                <div className="inside_wrapper">
                    <div className="model_wrapper">
                        <img src={website_logo} width="130px" alt=""/>
                        <div className="input_module pt-3">
                            <div >
                                <label className="m-0 inputLabel">Enter Password</label>
                            </div>
                            <div className="">
                                <input className="input_cass" type="password" placeholder="Please Enter Password" onChange={handleChnage} />
                            </div>
                            {error ? <p style={{color:"red"}}>{error}</p> : ""}
                            <button className="button_wrapper mt-3" onClick={handleConfirm}>Continue</button>
                        </div>
                    </div>
                </div>
            </div>
            <style jsx>
                {`
                .inputLabel{
                    text-align: left;
                    font: bold 12px / 21px clanpro-medium;
                    letter-spacing: 0.36px;
                    color: rgb(182, 184, 206);
                    opacity: 1;
                }
                .main_wrapper{
                    background: #202427;
                    width: 100%;
                    height: 100vh;
                }
                .inside_wrapper{
                    display: flex;
                    justify-content: center;
                    align-items: center;
                    height: 100vh;
                }
                .model_wrapper{
                    width: ${props.isMobile ? "335px" : "378px"} ;
                    background: white;
                    padding: 30px;
                    border-radius: 20px;                
                    
                }
                .input_cass{
                    height: 40px;
                    width: 100%;
                    border-radius: 24px;
                    border: 1px solid #999;
                    padding: 10px;
                    margin-top: 4px;
                }
                .button_wrapper{
                    width: 100%;
                    border: none;
                    background: ${THEME_COLOR};
                    color: white;
                    height: 40px;
                    border-radius: 24px;
                    text-transform: uppercase;
                    font-size: 14px;
                }
               `}
            </style>
        </div>
    )
}
export default IntialModel;