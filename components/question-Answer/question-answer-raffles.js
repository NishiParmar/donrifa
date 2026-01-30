import React from "react";
import { getLocalStorage } from "../../lib/session";
import { getMegaMenu } from "../../services/menu";
import { connect } from "react-redux"
import AskQ from "../../containers/ask-q/ask-q";
import { getProduct } from "../../services/products";
import Router from "next/router";
import CircularUnderLoad from "../loader/circular-loader";
import { THEME_COLOR } from "../../lib/config";
import Wrapper from "../../hoc/wrapper";
import { SHOW_SNACKBAR } from "../../redux/actions/actionTypes";
import { RafflseDetails } from "../../services/raffles";
import AskQRaffles from "../../containers/ask-q/ask-q-raffles";
class QuestionDialogRaffles extends React.Component {
    state = {
        header: '',
        ProductLoad: true
    }
    // Get Mega Menu Details New API Call
    handleMegaMenu = () => {
        getMegaMenu()
            .then((data) => {
                this.setState({
                    menu: data && data.data && data.data.data ? data.data.data : [],
                });
            })
            .catch((err) => {
                this.setState({
                    menu: [],
                });
            });
    };
    handleSuccessModule = (isDrawer) => {
        this.props.dispatch({type: SHOW_SNACKBAR, data : {
            vertical: "bottom",
            horizontal: "left",
            message: "Question added succesfully",
            variant: "success",
            timeout: 2000,
            open: true,
        }});

        if(isDrawer){
            setTimeout(() => {
                window.location.reload()
            }, 500)  
        } else {
            Router.back();
            setTimeout(() => {
                window.location.reload()
            }, 500)
        }
    }
    componentDidMount = () => {
        this.setState(
            {
                productid: Router.query.pid,
                cpid: Router.query.cpid,
            }, () => {
                // RafflseDetails(this.state.productid)
                //     .then((data) => {
                        
                //         this.setState({
                //             ProductData: data?.data?.data,
                //             ProductLoad: false
                //         })
                //     })
                //     .catch((err) => {
                //         this.setState({ productData: {}, ProductLoad: false })
                //     });
            }
        );
        // this.handleMegaMenu(); // Get Mega Menu Details New API Call
        this.setState({
            header: JSON.parse(getLocalStorage("header")) || {},
        });
    }
    render() {
        const { ProductLoad } = this.state;
        const {locale,ProductData} = this.props;
        return (
            this.props.isMobileView ?
                ProductLoad ?
                    <div
                        className="row justify-content-center align-items-center"
                        style={{ height: "100vh" }}
                    >
                        <CircularUnderLoad
                            loaderStyle={{ color: THEME_COLOR }}
                            thickness={3}
                        />
                    </div>
                    :
                    <Wrapper>
                        <AskQ ProductData={ProductData} handleSuccessModule={this.handleSuccessModule} isMobile={this.props.isMobileView} locale={locale}/>
                    </Wrapper>
                :
                <Wrapper>
                    <AskQRaffles ProductData={ProductData} handleSuccessModule={this.handleSuccessModule}  onClose={this.props.onClose} locale={locale}/>
                </Wrapper>
        )
    }
}


const mapStateToProps = (state) => {
    return {
        selectedLang: state.selectedLang,
        locale: state.locale,
        cartProducts: state.cartProducts,
        myCart: state.myCart,
        userProfileData: state.userProfileData,
    };
};

export default connect(mapStateToProps)(QuestionDialogRaffles);