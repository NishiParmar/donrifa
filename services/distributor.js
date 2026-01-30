import { get, patchWithToken } from "../lib/request";

export const updateDistributorData = async (otherPayloadData) => {
    let payload = {
        userType: 2,
        ...otherPayloadData
    };

    const response = await patchWithToken("/distributor/companyDetails", payload);
    return response;
}