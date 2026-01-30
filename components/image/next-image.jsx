import React from 'react';
import Image from "next/image";
import { PLACE_HOLDER2 } from '../../lib/config';

const NextImage = ({ src = "", width, height, layout = "fill", onClick, alt = "Meolaa", className = "", style = { borderRadius: "13px" }, ...other }) => {
    const [imgSrc, setImgSrc] = React.useState(src || PLACE_HOLDER2);

    return (
        <Image
            src={imgSrc}
            width={width}
            height={height}
            onClick={onClick}
            alt={alt}
            unoptimized
            className={className}
            style={style}
            layout={layout}
            onError={() => setImgSrc(PLACE_HOLDER2)}
            {...other}
            priority   
        />
    );
}

export default React.memo(NextImage);