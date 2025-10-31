import {createApi} from "@reduxjs/toolkit/query/react";
import {fetchBaseQuery} from "@reduxjs/toolkit/query/react";

const createBaseQuery = (endpoint: string) => {
    return fetchBaseQuery({
        baseUrl: `https://lohika.itstep.click/api/${endpoint}`,
        prepareHeaders: (headers)=> {
            const token = localStorage.getItem("token");
            if (token) {
                headers.set("Authorization", "Bearer " + token);
            }
            return headers;
        }
    });
}

interface IUser {
    id: number;

    email: string;
    firstName: string;
    secondName: string;
    photo: string;
    phone: string;
}


export const apiUserProfile = createApi({
    reducerPath: "apiProfile",
    baseQuery: createBaseQuery("Account"),
    endpoints: (builder) => ({
        getCategories: builder.query<IUser[], void>({
            query: () => ({
                url: 'profile',
                method: 'GET'
            })
        })
    }),
});

export const {useGetCategoriesQuery} = apiUserProfile;