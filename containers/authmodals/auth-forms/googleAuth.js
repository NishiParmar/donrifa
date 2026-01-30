import React, { useEffect } from 'react'
import { gapi } from "gapi-script";
import { GOOGLE, GOOGLEICON, GOOGLE_CLIENT_ID, Google_Icon, WHITE_COLOR } from '../../../lib/config';
import Image from '../../../components/image/image';
import { GoogleLogin } from "react-google-login";
import Wrapper from '../../../hoc/wrapper';

const googleAuth = (props) => {
  useEffect(() => {
    function start() {
      gapi.client.init({
        clientId: GOOGLE_CLIENT_ID,
        scope: 'email',
      });
    }

    gapi.load('client:auth2', start);
  }, []);

  return (
        <>
            <GoogleLogin
                clientId={GOOGLE_CLIENT_ID}
                buttonText={
                  props.buttonText
                }
                icon={false}
                onSuccess={props.onSuccess}
                onFailure={props.onSuccess}
                cookiePolicy={"single_host_origin"}
                className={props.isLoginSection ? 'loginWithGoogle' : props.className}
            />
             <style jsx>
                {`
                  :global(.google_Option) {
                    box-shadow: none !important;
                  }
                  :global(.google_Option > span) {
                    padding: 0px !important;
                  }


                 :global(.loginWithGoogle) {
                    background: white !important;
                    border-radius: 43px;
                    justify-content: center;
                    width: 50px;
                    height: 50px;
                    box-shadow: 0px 3px 6px #00000029 !important;
                    border-radius: 35px !important;
                    opacity: 1;
                    display: flex;
                    align-items: center;
                    border: none !important;
                  }

                  .loginWithBtnGoogle :global(.loginWithGoogle span) {
                    color: ${WHITE_COLOR};
                    padding: 7px !important;
                    font-size: 14px !important;
                  }
                `}
              </style>
        </>
  )
}

export default googleAuth

// class loginAuth extends Component {
//     componentDidMount = () => {
//         gapi.load("client:auth2", this.startGoogle());
//     };

//     startGoogle = () => {
//         gapi.client.init({
//             clientId: GOOGLE_CLIENT_ID,
//             scope: "email",
//         });
//     }
    
//   render() {
//     return (
     
//     )
//   }
// }

// export default loginAuth