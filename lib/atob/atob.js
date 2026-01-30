export const ImageEncodeDecode = (url) => {
    if (url) {
        let BaseUrl = "https://d7dg7bvw8m8bi.cloudfront.net/"
        let data = url || "https://d7dg7bvw8m8bi.cloudfront.net/eyJidWNrZXQiOiAibWVvbGFhIiwgImtleSI6ICJzdG9yZUxvZ28vMC8wL2xhcmdlL0NBVEVHT1JJRVMtMDFfMTY1MDQzODE4OC5qcGVnIiwgImVkaXRzIjogeyJyZXNpemUiOiB7IndpZHRoIjogMjI1MCwgImhlaWdodCI6IDIyNTAsICJmaXQiOiAiY29udGFpbiJ9LCAianBlZyI6IHsicXVhbGl0eSI6IDEwMH19fQ=="
        let baseCut = data?.replace("https://d7dg7bvw8m8bi.cloudfront.net/", "")
        let EncodeData;
        let KeyImage;
        try {
            EncodeData = atob(baseCut)
            let convertString = JSON.parse(EncodeData)
            KeyImage = convertString.key
        } catch {
          
            KeyImage = baseCut
        }
        // let EncodeData = atob(JSON.stringify(baseCut))

        let NewData = {
            bucket: "meolaa",
            edits: {
                jpeg: {
                    quality: 80
                },
                resize: {
                    fit: "contain",
                    height: 459,
                    width: 459
                }
            },
            key: KeyImage
        }
        let DecodeData = btoa(JSON.stringify(NewData))
        let FinalData = BaseUrl.concat(DecodeData)
        return FinalData;
    } else {
        return ""
    }

}


export const BannerImageEncodeDecode = (url) => {
    if (url) {
        let BaseUrl = "https://d7dg7bvw8m8bi.cloudfront.net/"
        let data = url || "https://d7dg7bvw8m8bi.cloudfront.net/eyJidWNrZXQiOiAibWVvbGFhIiwgImtleSI6ICJzdG9yZUxvZ28vMC8wL2xhcmdlL0NBVEVHT1JJRVMtMDFfMTY1MDQzODE4OC5qcGVnIiwgImVkaXRzIjogeyJyZXNpemUiOiB7IndpZHRoIjogMjI1MCwgImhlaWdodCI6IDIyNTAsICJmaXQiOiAiY29udGFpbiJ9LCAianBlZyI6IHsicXVhbGl0eSI6IDEwMH19fQ=="
        let baseCut = data?.replace("https://d7dg7bvw8m8bi.cloudfront.net/", "")
        let EncodeData;
        let KeyImage;
        try {
            EncodeData = atob(baseCut)
            let convertString = JSON.parse(EncodeData)
            KeyImage = convertString.key
        } catch {
          
            KeyImage = baseCut
        }
        // let EncodeData = atob(JSON.stringify(baseCut))

        let NewData = {
            bucket: "meolaa",
            edits: {
                jpeg: {
                    quality: 80
                },
                resize: {
                    fit: "contain",
                    height: 442,
                    width: 1530
                }
            },
            key: KeyImage
        }
        let DecodeData = btoa(JSON.stringify(NewData))
        let FinalData = BaseUrl.concat(DecodeData)
        return FinalData;
    } else {
        return ""
    }

}


export const ProductImageEncodeDecode = (url) => {
    if (url) {
        let BaseUrl = "https://d7dg7bvw8m8bi.cloudfront.net/"
        let data = url || "https://d7dg7bvw8m8bi.cloudfront.net/eyJidWNrZXQiOiAibWVvbGFhIiwgImtleSI6ICJzdG9yZUxvZ28vMC8wL2xhcmdlL0NBVEVHT1JJRVMtMDFfMTY1MDQzODE4OC5qcGVnIiwgImVkaXRzIjogeyJyZXNpemUiOiB7IndpZHRoIjogMjI1MCwgImhlaWdodCI6IDIyNTAsICJmaXQiOiAiY29udGFpbiJ9LCAianBlZyI6IHsicXVhbGl0eSI6IDEwMH19fQ=="
        let baseCut = data?.replace("https://d7dg7bvw8m8bi.cloudfront.net/", "")
        let EncodeData;
        let KeyImage;
        try {
            EncodeData = atob(baseCut)
            let convertString = JSON.parse(EncodeData)
            KeyImage = convertString.key
        } catch {
          
            KeyImage = baseCut
        }
        // let EncodeData = atob(JSON.stringify(baseCut))

        let NewData = {
            bucket: "meolaa",
            edits: {
                jpeg: {
                    quality: 80
                },
                resize: {
                    fit: "contain",
                    height: 333,
                    width: 258
                }
            },
            key: KeyImage
        }
        let DecodeData = btoa(JSON.stringify(NewData))
        let FinalData = BaseUrl.concat(DecodeData)
        return FinalData;
    } else {
        return ""
    }

}