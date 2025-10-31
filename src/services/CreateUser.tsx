import { createApi } from '@reduxjs/toolkit/query/react'; // типи (пояснення нижче)
import { fetchBaseQuery } from '@reduxjs/toolkit/query/react';

const createBaseQuery = (path: string) =>
    fetchBaseQuery({
        baseUrl: `https://lohika.itstep.click/api/${path}/`, // ось тут основне посилання
        prepareHeaders: (headers) => {
            const token = localStorage.getItem('token');
            if (token) {
                headers.set('Authorization', `Bearer ${token}`);
            }
            return headers;
        },
    });

interface IRegisterRequest {
    firstName: string;
    secondName: string;
    photo: string;
    phone: string;
    email: string;
    password: string;
    confirmPassword: string;
}

export interface IUser {
    id: number;

    email: string;
    firstName: string;
    secondName: string;
    photo: string;
    phone: string;
}

export const apiAuth = createApi({
    reducerPath: 'apiAuth',
    baseQuery: createBaseQuery('Account'),
    endpoints: (builder) => ({
        registerUser: builder.mutation<IUser, IRegisterRequest>({
            query: (userData) => ({
                url: 'register',   // повна адреса буде /api/auth/register
                method: 'POST',
                body: userData,     // тіло запиту
            }),
        }),
    }),
});

// RTK Query автоматично створить React-хук:
export const { useRegisterUserMutation } = apiAuth;
