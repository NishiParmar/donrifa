import React from 'react';
import Wrapper from '../../hoc/wrapper'
import Image from "next/image";
import { FONT_FAMILY, vlog1, vlog2, vlog3 } from '../../lib/config';
import { blurDataURLCreator } from '../../lib/cloudfrontImage';

const VlogContent = (props) => {
    const{} =props;

    const DemoData =[{
        images:vlog1,
        name:"DON RIFA -VLOF 4",
        Date:"December 18 , 2021",
    },{
        images:vlog2,
        name:"DON RIFA -VLOF 5",
        Date:"November 21 , 2021",
    },{
        images:vlog3,
        name:"DON RIFA -VLOF 6",
        Date:"Octomber 25 , 2021",
    }]
  return (
    <Wrapper>
        <div className="col-12 sale_title_container">
            <div className='vlog_title text-center'>
                <h1>VLOG POSTS</h1>
                <p className='vlog_subheader'>See everytings</p>
            </div>
            <div className="sale_items">
                <div className="container d-flex">
                    {DemoData.length > 0 &&
                    DemoData.map((items,index) =>
                    <Wrapper>
                        <div className='col-4 text-center' key={index}>
                            <div className='vlog_img'>
                            <Image
                                unoptimized
                                src={
                                    items.images
                                    // ? 
                                    // cellType === 2 ?
                                    //   fetchKeyAndGenLink({
                                    //     URL: data.images[0].extraLarge ||
                                    //       data.images[0].large, width: 469, height: 469
                                    //   })
                                    //   : cellType === 3 ?
                                    //   fetchKeyAndGenLink({
                                    //     URL: data.images[0].extraLarge ||
                                    //       data.images[0].large, width: 469, height: 469
                                    //   }) : fetchKeyAndGenLink({
                                    //     URL: data.images[0].extraLarge ||
                                    //       data.images[0].large, width: 469, height: 469
                                    //   })
                                    // : ""
                                }
                                // quality="100"
                                width={300}
                                height={200}
                                placeholder="blur"
                                blurDataURL={blurDataURLCreator({ width: 300, height: 200 })}
                                // blurDataURL={
                                //   cellType === 2 ? 
                                //     blurDataURLCreator({ width: 469, height: 469 })
                                //     : cellType === 3 ? 
                                //     blurDataURLCreator({ width: 469, height: 469 })
                                //     : blurDataURLCreator({ width: 469, height: 469 })
                                // }
                                // onClick={() => handleEcomClick(data)}
                                // alt={data.value}
                                // className={`cursorPoiter
                                //     ${cellType === 1
                                //     ? "border_radius img-fluid"
                                //     : cellType === 2 ? "img-fluid" 
                                //         : cellType === 3 ? "rectengleImage " : "NocellType"
                                //     }
                                // `}
                                priority
                            />
                            </div>
                            <h4 className="vlog_name">{items.name}</h4>
                            <h6 className="vlog_date">{items.Date}</h6>
                        </div>

                    </Wrapper>
                    )}
                </div>
            </div>
        </div>
    <style jsx>{`
        .vlog_title {
            // font-style:italic;
            font-family: ${FONT_FAMILY};
            font-size:30px;
            color:grey;
        }
        .vlog_subheader {
            color:grey;
            font-size:15px;
            text-decoration:underline;
        }
        .vlog_name {
            // font-style:italic;
            font-family: ${FONT_FAMILY};

            color:grey;
        }
        .vlog_date {
            color:grey;  
        }
    `}
    </style>
    </Wrapper>
  )
}

export default VlogContent