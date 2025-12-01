import { useState } from "react";
import "../../styles/Auth.css";
import { Navigate, useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import { Eye, Loader2, EyeOff } from 'lucide-react';
import { useSignupMutation } from "./authApiSlice";
import { useTranslation } from "react-i18next"
import GoogleLogo from '../../assets/google.svg';
import { useSelector } from "react-redux";
import { selectCurrentToken } from "./authSlice";

const Signup = () => {
    const navigate = useNavigate();
    const { t } = useTranslation("auth");
    const [showPassword, setShowPassword] = useState(false)
    const [errors, setErrors] = useState([]);

    const token = useSelector(selectCurrentToken);
    const [signup, { isLoading, error }] = useSignupMutation()

    if (token) return <Navigate to="/dash" replace />;

    const [formData, setFormData] = useState({
        name: "",
        email: "",
        password: ""
    })


    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault()
        setErrors([]);
        try {
            const { name, email, password } = formData;
            const result = await signup({ name, email, password }).unwrap()

            if (result.success) {
                toast.success(t("signup_success"));
                navigate("/verify");
            } else {
                toast.error(t(result.message) || t("signup_failed"));
            }
        } catch (error) {
            const data = error?.data;

            if (error?.status === 429) {
                const msgKey = data?.message || "too_many_signup_requests";
                toast.error(t(msgKey) || t("too_many_requests"));
                return;
            }

            if (data?.errors) {
                const newErrors = Object.values(error.data.errors).map(errCode => t(errCode));
                setErrors(newErrors);
            } else {
                setErrors([t(error?.data?.message) || t("signup_failed")]);
            }
        }

    }
    const goToLogin = () => {
        navigate("/login");
    };


    return (

        <div className="auth-body">
            <div className="wrapper">
                <div className="form-header">
                    <div className="titles">
                        <div>{t("signup")}</div>
                    </div>
                </div>
                <form autoComplete="off" onSubmit={handleSubmit}>

                    <div className="input-box">
                        <input
                            type="text"
                            className="input-field"
                            id="name"
                            required
                            name="name"
                            onChange={handleChange}
                            value={formData.name}
                        />
                        <label htmlFor="reg-email" className="label">{t("name")}</label>
                    </div>

                    <div className="input-box">
                        <input
                            type="text"
                            className="input-field"
                            id="reg-email"
                            required
                            name="email"
                            onChange={handleChange}
                            value={formData.email}
                        />
                        <label htmlFor="reg-email" className="label">{t("email")}</label>
                    </div>
                    <div className="input-box">
                        <input
                            type={showPassword ? "text" : "password"}
                            className="input-field password-input"
                            id="reg-pass"
                            required
                            name="password"
                            onChange={handleChange}
                            value={formData.password}
                        />
                        <label htmlFor="reg-pass" className="label">{t("password")}</label>
                        <button
                            type="button"
                            className="eye-toggle"
                            onClick={() => setShowPassword(prev => !prev)}
                            tabIndex={-1} // prevents tab focus
                        >
                            {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                        </button>
                    </div>
                    {errors.length > 0 && (
                        <div className="error-box">
                            {errors.map((err, index) => (
                                <p key={index} className="error-message">{err}</p>
                            ))}
                        </div>
                    )}
                    <div className="input-box">
                        <button type="submit" className="btn-submit" id="signUpBtn" disabled={isLoading}>
                            {
                                isLoading ? (
                                    <>
                                        <Loader2 size={22} color="white" className="spin" />
                                        {t("creating_account")}
                                    </>
                                ) : (<>
                                    {t("signup")}<i className="ri-logout-box-line icon-auth" />
                                </>
                                )}
                        </button>
                    </div>
                    <div className="btn-google-wrapper">
                        <button className="btn-google">
                            <img src={GoogleLogo} alt="Google Logo" className="google-icon" />
                            {t("google_singup")}</button>
                    </div>
                    <div className="modal-footer">
                        <div className="link">{t("have_account")}</div>

                        <a onClick={goToLogin} type="button" className="link-login">{t("login")}</a>


                    </div>

                </form>
            </div>
        </div>

    )




}

export default Signup


