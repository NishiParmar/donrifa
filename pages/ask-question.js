import React from "react";
import { getLocalStorage } from "../lib/session";
import Header from "../containers/header/header";
import NewMegaMenu  from "../containers/mega-menu/home-megaMenu";
import { getMegaMenu } from "../services/menu";
import { connect } from "react-redux"
import Context from "../context/context";
import AskQ from "../containers/ask-q/ask-q"
import { getProduct } from "../services/products";
import Router from "next/router";
import CustomSnackbars from "../components/snackbar/snackbar";
import CircularUnderLoad from "../components/loader/circular-loader";
import { THEME_COLOR } from "../lib/config";
import { SET_MEGA_MENU_DATA, SHOW_SNACKBAR } from "../redux/actions/actionTypes";
class AskQuation extends React.Component {
    static async getInitialProps(ctx) {
        let isMobileView = (
            ctx.ctx.req ? ctx.ctx.req.headers["user-agent"] : navigator.userAgent
        ).match(
            /Android|BlackBerry|iPhone|iPad|iPod|Opera Mini|IEMobile|WPDesktop/i
        );

        // if (redirectIfNotAuthenticatedOrder(ctx.ctx)) {
        //   return {};
        // }

        return {
            isMobileView: Boolean(isMobileView),
        };
    }
    state = {
        header: '',
        ProductLoad: true
    }
    // Get Mega Menu Details New API Call
    handleMegaMenu = () => {
        if(this.props.megaMenu && this.props.megaMenu.length > 0){
            this.setState({
              menu: this.props.megaMenu,
            });
          } else {
              getMegaMenu()
                  .then((data) => {
                    this.props.dispatch({type: SET_MEGA_MENU_DATA, data: data?.data?.data});
                      this.setState({
                          menu: data && data.data && data.data.data ? data.data.data : [],
                      });
                  })
                  .catch((err) => {
                      this.setState({
                          menu: [],
                      });
                  });
          }
    };
    handleSuccessModule = () => {
        this.props.dispatch({
            type:SHOW_SNACKBAR,
            data:{
                message: "Question added succesfully",
                variant: "success",
              timeout: 3000,
              horizontal: "left",
              vertical: "bottom",
              open:true,
            }
          });
        this.setState(
            () => {
                Router.back();
                setTimeout(() => {
                    window.location.reload()
                }, 500)

            }
        );
    }
    componentDidMount = () => {

        this.setState(
            {
                productid: Router.query.pid,
                cpid: Router.query.cpid,
            }, () => {
                getProduct(this.state.productid, this.state.cpid)
                    .then((data) => {
                        this.setState({
                            ProductData: data &&
                                data.data &&
                                data.data.data &&
                                data.data.data.productData &&
                                data.data.data.productData.data &&
                                data.data.data.productData.data[0]
                                ? data.data.data.productData.data[0]
                                : {},
                            ProductLoad: false
                        })
                    })
                    .catch((err) => {
                        this.setState({ productData: {}, ProductLoad: false })
                    });
            }
        );
        this.handleMegaMenu(); // Get Mega Menu Details New API Call
        this.setState({
            header: JSON.parse(getLocalStorage("header")) || {},
        });
    }
    render() {
        const { header, menu, ProductData, ProductLoad } = this.state;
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
                    <>

                        <Context.Provider value={{ locale: this.props.locale }}>
                            <AskQ ProductData={ProductData} handleSuccessModule={this.handleSuccessModule} isMobile={this.props.isMobileView} locale={this.props.locale} />
                        </Context.Provider>
                    </>
                :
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
                <>
                    <Context.Provider value={{ locale: this.props.locale }}>
                        <Header
                            ecomProduct={true}
                            newEcom={true}
                            ecomheader={header}
                            menu={menu}

                        />
                        <NewMegaMenu menu={menu} newEcom={true} />
                        <AskQ ProductData={ProductData} handleSuccessModule={this.handleSuccessModule} />
                    </Context.Provider>
                </>
        )
    }
}


const mapStateToProps = (state) => {
    return {
        megaMenu: state.megaMenu,
        selectedLang: state.selectedLang,
        locale: state.locale,
        cartProducts: state.cartProducts,
        myCart: state.myCart,
        userProfileData: state.userProfileData,
    };
};

export default connect(mapStateToProps)(AskQuation);