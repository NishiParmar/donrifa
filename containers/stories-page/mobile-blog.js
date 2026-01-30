import React, { Component } from 'react'
import _JSXStyle from "styled-jsx/style";
import Wrapper from '../../hoc/wrapper'
import { 
    BOOKMARK_FILL_CIRCLE,
    BOOKMARK_NOT_FILL,
    BOOKMARK_NOT_FILL_CIRCLE,
    BOOKMARK_FILL,
    BOX_SHADOW_GREY, 
    PLACE_HOLDER_IMAGE,
    FONTGREY_COLOR, 
    RIGHTARROW, 
    WHITE_COLOR 
} from '../../lib/config'
import StaticMobileHeader from '../header/static-mobile-header'
import MainDrawer from "../../components/Drawer/Drawer";
import BlogDetail from '../../components/pharmacy/BlogDetail';
import { AddToBookMark, getBookmarkArticle, removeBookMark } from '../../services/servicecity';
import Authmodals from '../authmodals';

export const ItemCard = (props) => (
    <Wrapper>
        <div className="" style={{margin:"15px"}} key={props.index}>
            <div className="Stories_Card" onClick={() => props.handleEachBlock(props.data)}>
                <figure>
                    {props.data.feature_image ? (
                        <img
                            src={props.data.feature_image}
                            width="100%"
                            height="200px"
                            style={{
                                objectFit: "cover",
                            }}
                            alt=""
                        />
                    ) : (
                        <img
                            src={PLACE_HOLDER_IMAGE}
                            width="100%"
                            height="200px"
                            style={{
                                objectFit: "contain",
                                padding: "40px",
                            }}
                            alt=""
                        />
                    )}
                    <div 
                        onClick={(event) => {
                            event.stopPropagation()
                            props.handlePostAPIBookmark(props.data)
                        }}
                    >
                        {props.isArticleBookmarked && props.isArticleBookmarked(props.data) ? (
                            <img 
                                src={BOOKMARK_FILL_CIRCLE}
                                className="bookmarkIcon"
                                alt=""
                            />
                        ) : (
                            <img 
                                src={BOOKMARK_NOT_FILL_CIRCLE}
                                className="bookmarkIcon"
                                alt=""
                            />

                        )}
                    </div>
                </figure>
                <p className="mt-2 mb-0 blog_title">{props.data.title}</p>
            </div>
        </div>
        <style jsx>{`
        .bookmarkIcon {
            position: absolute;
            right: 24px;
            top: 24px;
            width: 30px;
            cursor: pointer;
        }
        .Stories_Card {
            width: 100%;
            background: ${WHITE_COLOR} !important;
            padding: 15px;
            box-shadow: 0px 0px 6px -1px ${BOX_SHADOW_GREY} !important;
            border-radius: 2px;
            cursor: pointer;
            position: relative;
        }
        .Stories_Card h6 {
            font-size: 14px;
            text-transform: uppercase;
            color: ${FONTGREY_COLOR};
        }
        .Stories_Card p {
            font-size: 13px;
            display: -webkit-box;
            -webkit-line-clamp: 2;
            -webkit-box-orient: vertical;
            overflow: hidden !important;
        }
        .Stories_Card .footer {
            position: absolute;
            bottom: 10px;
            width: 90%;
        }
        .Stories_Card span {
            font-size: 12px;
            color: ${FONTGREY_COLOR};
            text-transform: capitalize;
        }
        .blog_title {
            font-size: 12px;
            //font-weight: 600;
        }
        `}</style>
    </Wrapper>
) 

class MobileBlog extends Component {
    state = {
        isSingleBlock : false,
        isBookmarkOpen: false,
        authLogin: false,
    }
    
    async componentDidMount(){
        await this.getArticle()
    }

    // api for get Bookmark post 
    getArticle = () => {
        const userId = this.props.userProfileData && this.props.userProfileData.userId
        userId && (
            getBookmarkArticle(userId)
            .then((responce) => {
                let bookmarkArticle = responce.data && responce.data.data && responce.data.data.bookmarks;
                this.setState({
                    bookmarkedArticle: bookmarkArticle,
                })
            })
            .catch((err) => {})
        )
    }

    // Remove or Add to Bookmark 
    handlePostAPIBookmark = (data) => {
        const { userProfileData } = this.props
        const isBookmarked = this.isArticleBookmarked(data) 

        if(userProfileData){
            const bodyObj = {
                userId: userProfileData.userId,
                bookmarkId: data.id
            }
            if(isBookmarked) {
                removeBookMark(bodyObj)
                .then((response) => 
                    this.getArticle()
                  )
                  .catch((err) => {
                  });
            } else {
                AddToBookMark(bodyObj)
                .then((response) => {
                    this.getArticle()
                  })
                  .catch((err) => {
                  });
            }
        } else {
            this.handleAuthOpen()
        }
    }

    
    handleEachBlock = (data) => {
        this.setState({
            isSingleBlock : !this.state.isSingleBlock,
            singleBlockData: data,
        })
    }

    hanldeBookMarkPost = () => {
        if(this.props.userProfileData) {
            this.setState({
                isBookmarkOpen: !this.state.isBookmarkOpen
            })
        } else [
            this.handleAuthOpen()           
        ]
    }
    handleDrawer =()=> {
        if(this.state.isBookmarkOpen){
            this.hanldeBookMarkPost()
        } else {
            this.props.handleArticle()
        }
    }
    isArticleBookmarked = (data) => { 
        let isBookmarked = false
        this.state.bookmarkedArticle && this.state.bookmarkedArticle.map((articleID) => {
            if(articleID == data.id) {
                isBookmarked = true 
            } 
        })
        return isBookmarked
    }

    handleAuthOpen = () => {
          this.setState({ 
              authLogin: !this.state.authLogin 
            });
    };
    render() {
        const { StoriesData } = this.props
        const { isBookmarkOpen, singleBlockData, isSingleBlock, bookmarkedArticle } = this.state

        return (
            <Wrapper>
                <div className="drwer_header">
                    <StaticMobileHeader
                        HeaderName={isBookmarkOpen ? "Bookmarks" : "Articles"}
                        onClose={this.handleDrawer}
                        img={RIGHTARROW}
                    > 
                        {!isBookmarkOpen && (
                            <div className="col-2 text-right">
                                <img src={BOOKMARK_NOT_FILL} onClick={this.hanldeBookMarkPost} alt=""/>  
                            </div>
                        )}
                    </StaticMobileHeader>
                    <div className="marginTop pb-2">
                        {!isBookmarkOpen && StoriesData && StoriesData.map((data, index) => (
                            <ItemCard 
                                data={data}
                                handleEachBlock={this.handleEachBlock}
                                index={index}
                                isArticleBookmarked={this.isArticleBookmarked}
                                handlePostAPIBookmark={this.handlePostAPIBookmark}
                            />
                        ))}
                        {isBookmarkOpen && bookmarkedArticle && bookmarkedArticle.length > 0 ? 
                            isBookmarkOpen && StoriesData && StoriesData.map((data, index) => (
                                this.isArticleBookmarked(data) ? (
                                    <ItemCard 
                                        data={data}
                                        handleEachBlock={this.handleEachBlock}
                                        index={index}
                                        isArticleBookmarked={this.isArticleBookmarked}
                                        handlePostAPIBookmark={this.handlePostAPIBookmark}
                                    />
                                ) : ""
                            ))
                            : isBookmarkOpen && (
                                <div className="positionFixed text-center">
                                    <img src={BOOKMARK_NOT_FILL} style={{width: "40px", margin:"14px"}} alt=""/>
                                    <p className="my-3 noBookmark">No Bookmarked Article</p>
                                </div>
                            )
                        }
                    </div>
                </div>
                
                <MainDrawer open={isSingleBlock} onClose={() => this.handleEachBlock("")}>
                    <BlogDetail
                        singleBlockData={singleBlockData}
                        
                        blogId={singleBlockData && singleBlockData.id}
                        handleEachBlock={() => this.handleEachBlock("")}
                    />
                </MainDrawer>
                
                {/* Mobile login Drawer */}
                <MainDrawer
                    open={this.state.authLogin}
                    onClose={this.handleAuthOpen}
                >
                    <Authmodals
                      IsMobile={true}
                      MobileView={true}
                      MobileClose={this.handleAuthOpen}
                    />
                </MainDrawer>

                <style jsx>{`
                .marginTop {
                    margin-top: 70px;
                }
                .positionFixed {
                    position: fixed;
                    top: 50%;
                    left: 50%;
                    transform: translateX(-50%) translateY(-50%);
                }
                .noBookmark {
                    font-size: 14px;
                    // font-weight: 500;
                }
                .drwer_header{
                    width: 100vw;
                    height: 100vh;
                    background: #f8f8f8;
                }
                `}</style>
            </Wrapper>
        )
    }
}

export default MobileBlog
