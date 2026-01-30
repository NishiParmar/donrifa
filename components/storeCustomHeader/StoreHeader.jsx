import { CircularProgress } from '@material-ui/core';
import CloseIcon from "@material-ui/icons/Close";
import React, { useEffect, useState } from 'react';
import StarRatings from 'react-star-ratings';

import { FACEBOOK_ROUND, INSTA_ROUND, LOCATION_ROUND, STORE_PROFILE, THEME_COLOR, TWITTER_ROUND } from '../../lib/config';
import { convertToFloat } from '../../lib/math/convertToFloat';
import { getMyIP } from '../../lib/platform/user-platform-data';
import { foodFavourite, removefoodFavourite } from '../../services/servicecity';
import Button from '../button/button';
import FollowButton from '../FollowButton';
import Image from '../image/image';
import Model from '../model/model';

function StoreHeader(props) {
  const { storeData, state } = props;

  const [open, setopen] = useState(false);
  const [flag, setFlag] = useState(false);
  const [text, setText] = useState("Follow");

  useEffect(() => {
    state.favriteUser ? setText("Following") : setText("Follow");
  }, [state.favriteUser]);

  const dialogOpenHanler = () => {
    setopen(true);
  };

  const dialogCloseHanler = () => {
    setopen(false);
  };

  const handleFavStore = async (data, isFavouritefromApi) => {
    const myIp = await getMyIP();
    const { userProfileData, isMobileViewServer } = props;
    setFlag(true);

    if (userProfileData) {
      if (isFavouritefromApi) {
        const payload = {
          storeid: data._id,
        };
        removefoodFavourite(payload)
          .then((response) => {
            setFlag(false);
            setText(text === "Follow" ? "Following" : "Follow");
            props.getStore();
          })
          .catch((err) => {
            setFlag(false);
            setText(text === "Follow" ? "Following" : "Follow");
           });
      } else {
        let userData = {
          cityid: userProfileData && userProfileData.cityId,
          countryid: (userProfileData && userProfileData.countryid) || "",
          latitude:
            userProfileData &&
            userProfileData.location &&
            userProfileData.location.lat,
          longitude:
            userProfileData &&
            userProfileData.location &&
            userProfileData.location.lon,
          platform:
            userProfileData &&
            userProfileData.deviceInfo &&
            userProfileData.deviceInfo.deviceOs,
          ipaddress: myIp,
          storeid: data._id,
        };

        foodFavourite(userData)
          .then((response) => {
            setFlag(false);
            setText(text === "Follow" ? "Following" : "Follow");
            props.getStore();
          })
          .catch((err) => {
            setFlag(false);
            setText(text === "Follow" ? "Following" : "Follow");
           });
      }
    } else {
      setFlag(false);
      props.handleAuthOpen();
    }
  };

  return (
    <div className="p-4">
      <div className="d-flex">
        <div className="col-auto p-0">
          <div className="storeProfile__Section">
            <Image
              src={
                storeData.logoImages.logoImageweb ||
                STORE_PROFILE
              }
              className="storeProfile"
              priority
            />
          </div>
        </div>
        <div className="col">
          <div className=" d-flex flex-column justify-content-between ">
            <div className="text-uppercase storeTitle">
              {storeData.storeName.en}
            </div>
            {/* Address showing in store page */}
              <div className="d-flex align-items-center pt-2">
                <div className="imageContainer">
                  <Image
                    src={LOCATION_ROUND}
                    className="locationIcon"
                    alt="location-image"
                    priority
                  />
                </div>
                <div className="text-capitalize px-2 cityName">
                  {storeData.businessLocationAddress.address}
                </div>
              </div>


            <div className="d-flex align-items-center pt-2">
              <div>
                <StarRatings
                  rating={storeData?.avgRating || 0}
                  starDimension="15px"
                  starSpacing="3"
                  starRatedColor="#ffcd2f"
                />
              </div>
              <div className="pl-2">
                {convertToFloat(storeData.avgRating, 1) ||
                  "0.0"}{" "}
                |{" "}
                {storeData && storeData.favouriteUsers
                  ? storeData.favouriteUsers.length
                  : 0}{" "}
                followers
              </div>
            </div>
            <div className="d-flex py-2">
              {storeData &&
                storeData.socialLinks &&
                storeData.socialLinks.facebook &&
                storeData.socialLinks.facebook.length > 0 ? (
                <div className="pr-1">
                  <a
                    href={
                      storeData &&
                        storeData.socialLinks &&
                        storeData.socialLinks.facebook &&
                        storeData.socialLinks.facebook.length >
                        0
                        ? storeData.socialLinks.facebook
                        : "#"
                    }
                    target="_blank"
                  >
                    <Image
                      src={FACEBOOK_ROUND}
                      className="socialMediaIcon"
                      priority
                    />
                  </a>
                </div>
              ) : (
                ""
              )}
              {storeData &&
                storeData.socialLinks &&
                storeData.socialLinks.instagram &&
                storeData.socialLinks.instagram.length > 0 ? (
                <div className="px-1">
                  <a
                    href={
                      storeData &&
                        storeData.socialLinks &&
                        storeData.socialLinks.instagram &&
                        storeData.socialLinks.instagram.length >
                        0
                        ? storeData.socialLinks.instagram
                        : "#"
                    }
                    target="_blank"
                  >
                    <Image
                      src={INSTA_ROUND}
                      className="socialMediaIcon"
                      priority
                    />
                  </a>
                </div>
              ) : (
                ""
              )}
              {storeData &&
                storeData.socialLinks &&
                storeData.socialLinks.twitter &&
                storeData.socialLinks.twitter.length > 0 ? (
                <div className="px-1">
                  <a
                    href={
                      storeData &&
                        storeData.socialLinks &&
                        storeData.socialLinks.twitter &&
                        storeData.socialLinks.twitter.length > 0
                        ? storeData.socialLinks.twitter
                        : "#"
                    }
                    target="_blank"
                  >
                    <Image
                      src={TWITTER_ROUND}
                      className="socialMediaIcon"
                      priority
                    />
                  </a>
                </div>
              ) : (
                ""
              )}
            </div>
            {storeData.about ? (
              <div className="d-flex">
                <div className="storeDetails">
                  {storeData?.about}
                </div>
                <span
                  className="moreInfoBtn px-2 cursor"
                  onClick={dialogOpenHanler}
                >
                  More Info
                </span>
              </div>
            ) : (
              ""
            )}
          </div>
        </div>
        <FollowButton
          flag={flag}
          handleFavStore={handleFavStore}
          text={text}
          favriteUser={state.favriteUser}
          storeData={storeData}
          isMobileViewServer={props.isMobileViewServer}
        />
      </div>
      <Model
        open={open}
        onClose={dialogCloseHanler}
      >
        <div className="p-4 storeProfileMainSection">
          <div className="d-flex justify-content-between  align-items-center">
            <div className="text-uppercase dialogTitle col p-0">
              {storeData && storeData.storeName.en}
            </div>
            <div className="pl-3 col-4 pr-0">
              <Button
                variant="contained"
                className="Follow_Btn cursor custom__btn w-100"
                // onClick={props.onClick}
                type="button"
                onClick={() =>
                  handleFavStore(storeData, state.favriteUser)
                }
              >
                {flag ? <CircularProgress size={20} className="buttonProgress" />
                            :text 
                          }
              </Button>
            </div>
            <div
              className="p-0 col-auto cursor"
              onClick={dialogCloseHanler}
            >
              <CloseIcon />
            </div>
          </div>
          <div className="pt-4">
            <div>{storeData && storeData.about}</div>
          </div>
        </div>
      </Model>
      {/* Offer Banner Section */}
      
      {/* <div className="pt-3">
        <CustomSlider settings={productListSettings}>
        <div className="offerSection">
            <div className="position-relative">
              <Image
                src={
                  Boutique_Banner
                }
                className="storeOfferBanner"
                alt="offerBanners"
              />
              <div className="offerContainer col-8">
                <div className="offertitle">Handbages at 60% off</div>
                <div className="offerDisc pb-2">Lorem ipsum, or lipsum as it is sometimes known, is dummy text used in laying out print,</div>
                <div className="offerButton">SHOP MOISTURIZER</div>
              </div>
            </div>
        </div>
        <div className="offerSection">
            <div className="position-relative">
              <Image
                src={
                  Boutique_Banner
                }
                className="storeOfferBanner"
                alt="offerBanners"
              />
              <div className="offerContainer col-8">
                <div className="offertitle">Handbages at 60% off</div>
                <div className="offerDisc pb-2">Lorem ipsum, or lipsum as it is sometimes known, is dummy text used in laying out print,</div>
                <div className="offerButton">SHOP MOISTURIZER</div>
              </div>
            </div>
        </div>
          <div className="offerSection">
              <div className="position-relative">
                <Image
                  src={
                    Boutique_Banner
                  }
                  className="storeOfferBanner"
                  alt="offerBanners"
                />
                <div className="offerContainer col-8">
                  <div className="offertitle">Handbages at 60% off</div>
                  <div className="offerDisc pb-2">Lorem ipsum, or lipsum as it is sometimes known, is dummy text used in laying out print,</div>
                  <div className="offerButton">SHOP MOISTURIZER</div>
                </div>
              </div>
          </div>
        </CustomSlider>
      </div> */}
      <style jsx>{`
      .buttonProgress {
        color: ${THEME_COLOR};
        position: absolute;
        top: 50%;
        left: 50%;
        marginTop: -12;
        marginLeft: -12;
      }
      :global(.custom__btn) {
        padding: 5px 15px;
        border-radius: 30px;
      }
      :global(.Follow_Btn) {
        background: #ffffff;
        color: ${THEME_COLOR};
        border: 2px solid ${THEME_COLOR};
        width: ${props.isMobileViewServer ? "100px" : "150px"}  !important;
      }
      .dialogTitle {
        font-size: 20px;
        //font-weight: 700;
      }
      .storeProfileMainSection {
        width: 600px;
      }
      :global(.locationIcon) {
        width: 20px;
        height: 20px;
      }
        .storeTitle {
          font-size: 18px;
          //font-weight: 700;
        }
        .storeDetails {
          display: -webkit-box;
          -webkit-line-clamp: 1;
          -webkit-box-orient: vertical;
          overflow: hidden;
          text-overflow: ellipsis;
        }
        :global(.socialMediaIcon) {
          width: 30px;
        }
        .moreInfoBtn {
          color: ${THEME_COLOR};
          //font-weight: 700;
          white-space: nowrap;
        }
        :global(.moreInfoBtn) {
          color: #f77a5c;
          //font-weight: 700;
          display: flex;
          align-items: end;
        }
        .cursor {
          cursor: pointer;
        }
        .cityName {
          color: #484848;
        }
      `}</style>
    </div>
  )
}

export default StoreHeader