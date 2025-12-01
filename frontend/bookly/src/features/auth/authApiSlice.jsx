
import { apiSlice } from "../../app/api/apiSlice"
import { logOut, setCredentials } from "./authSlice"
import toast from "react-hot-toast"

export const authApiSlice = apiSlice.injectEndpoints({
    endpoints: builder => ({
        signup: builder.mutation({
            query: (newUser) => ({
                url: '/auth/signup',
                method: 'POST',
                body: newUser,
            }),
        }),
        verifyEmail: builder.mutation({
            query: ({ email, token }) => ({
                url: '/auth/verify',
                method: 'POST',
                headers: { Authorization: `Bearer ${token}` },
                body: { email },
            }),
        }),
        forgotPassword: builder.mutation({

        }),
        verifyOtp: builder.mutation({

        }),
        changePassword: builder.mutation({

        }),

        login: builder.mutation({
            query: credentials => ({
                url: '/auth/login',
                method: 'POST',
                body: { ...credentials }
            }),
            async onQueryStarted(arg, { dispatch, queryFulfilled }) {
                try {
                    const { data } = await queryFulfilled
                    const { accessToken, user } = data
                    dispatch(setCredentials({ accessToken, user }))
                } catch (err) {
                    console.log("Login error:", err)
                }
            }
        }),

        sendLogout: builder.mutation({
            query: () => ({
                url: '/auth/logout',
                method: 'POST',
            }),
            async onQueryStarted(arg, { dispatch, queryFulfilled }) {
                try {
                    const { data } = await queryFulfilled
                    console.log(data)
                } catch (err) {
                    console.log(err)
                } finally {
                    dispatch(logOut());
                    dispatch(apiSlice.util.resetApiState());
                }
            }
        }),
        refresh: builder.mutation({
            query: () => ({
                url: '/auth/refresh',
                method: 'GET',
            }),
            async onQueryStarted(arg, { dispatch, queryFulfilled }) {
                try {
                    const { data } = await queryFulfilled;
                    const { accessToken, user } = data;
                    dispatch(setCredentials({ accessToken, user }));
                } catch (err) {
                    if (err.error?.status === 401 || err.error?.status === 403) return;
                    console.error("API error:", err);
                }
            }
        }),

    })
})

export const {
    useSignupMutation,
    useVerifyEmailMutation,
    useForgotPasswordMutation,
    useChangePasswordMutation,
    useVerifyOtpMutation,
    useLoginMutation,
    useSendLogoutMutation,
    useRefreshMutation,
} = authApiSlice 