import React from 'react'
import FormatListBulletedIcon from '@material-ui/icons/FormatListBulleted';
import _JSXStyle from "styled-jsx/style";
import Wrapper from '../../../hoc/wrapper'
import Image from '../../../components/image/image';
import { BAG_ICON, MAIN_BANNER, NOTES_ICON, SIDE_BANNER1, SIDE_BANNER2, STAR_ICON, THEME_COLOR } from '../../../lib/config';
import Button from '../../../components/button/button';

const productShopTheLook = () => {
    return (
        <Wrapper>
            <div className="d-flex pb-2">
                <div className="pr-2">
                    <Image src={NOTES_ICON} height="15px" className="" priority/>
                </div>
                <h5 className="shoplookHeader">Shop The Look</h5>
            </div>
            <div className="d-flex">
                <div className="col-5 pl-0">
                    <Image src={MAIN_BANNER} width="100%" className="" priority/>
                </div>
                <div className="col">
                    <div className='subHeader'>3 styles in this outfit</div>
                    <div className='headerDetails'>Lorem Ipsum is simply dummy text of the printing and typesetting industry.</div>
                    <div className='d-flex pb-4 pt-2'>
                        <div className='col pl-0 pr-2'>
                            <Image src={SIDE_BANNER2} width="100%" className="banners__sections" priority/>
                        </div>
                        <div className='col px-2'>
                            <Image src={SIDE_BANNER1} width="100%" className="banners__sections" priority/>
                        </div>
                        <div className='col pl-2 pr-0'>
                            <Image src={SIDE_BANNER2} width="100%" className="banners__sections" priority/>
                        </div>
                    </div>
                    <div className='d-flex billmain_section pl-2 py-3'>
                        <div className='col-6 pl-0 px-2'>
                            <div className='orderBill__section py-2'>
                                <div className='d-flex py-1'>
                                    <div className='col pl-0'>Original Price (4 products)</div>
                                    <div className='col-auto pr-0'>INR 280.00</div>
                                </div>
                                <div className='d-flex py-1'>
                                    <div className='col pl-0'>Outfit discount 10%</div>
                                    <div className='col-auto pr-0'>-INR 28.00</div>
                                </div>
                            </div>
                            <div className='d-flex product__SubTotel py-2'>
                                <div className='col pl-0'>4 Items Subtotal</div>
                                <div className='col-auto pr-0'>INR 252.00</div>
                            </div>
                            <div className='w-100 pt-3'>
                                <Button className="btn checkout__btn d-flex align-items-center justify-content-center">
                                    <Image src={BAG_ICON} width="16px" className="pb-2" priority/>
                                    <div className='pl-2'>ADD ALL</div>
                                </Button>
                            </div>
                        </div>
                        <div className='col-6 pr-0 border-left'>
                            <div className='subHeader'>3 styles in this outfit</div>
                            <div className='pt-2 outfit__section d-flex justify-content-around flex-column'>
                                <div className='d-flex'>
                                    <div>
                                        <Image src={STAR_ICON} width="15px" className="" priority/>
                                    </div>
                                    <div className='pl-2'>Free shipping to India in 3-5 days</div>
                                </div>
                                <div className='d-flex'>
                                    <div>
                                        <Image src={STAR_ICON} width="15px" className="" priority/>
                                    </div>
                                    <div className='pl-2'>Free climate compensated shipping</div>
                                </div>
                                <div className='d-flex'>
                                    <div>
                                        <Image src={STAR_ICON} width="15px" className="" priority/>
                                    </div>
                                    <div className='pl-2'>Free returns within 90 days</div>
                                </div>
                                <div className='d-flex'>
                                    <div>
                                        <Image src={STAR_ICON} width="15px" className="" priority/>
                                    </div>
                                    <div className='pl-2'>Free returns within 90 days</div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <style jsx>
                {`
                :global(.checkout__btn, .checkout__btn:hover){
                    width: 100%;
                    background: ${THEME_COLOR};
                    border-radius: 41px;
                    height: 41px;
                    color: #fff;
                }
                .outfit__section{
                    height: calc(100% - 19px);
                }
                .billmain_section{
                    background: ${THEME_COLOR}12;
                    border-radius: 11px;   
                }
                .banners__sections{
                    border-radius: 6px;
                }
                .product__SubTotel{
                    //font-weight: 600;
                }
                .shoplookHeader{
                    font-size: 17px;
                    //font-weight: 700;
                }
                .orderBill__section{
                    border-bottom: 1px solid #D9D9D9;
                }
                .subHeader{
                    font-size: 13px;
                    //font-weight: 600;                    
                }
                .headerDetails{
                    font-size: 13px;
                    font-weight: 400;  
                    color: #d2d5dd;                  
                }
                `}
            </style>
        </Wrapper>
    )
}

export default productShopTheLook
