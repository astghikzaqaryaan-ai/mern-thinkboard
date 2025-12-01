import { useState, useEffect, useRef } from "react";
import "../../styles/Auth.css";
import { Link, Navigate, useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import { Eye, Loader2, EyeOff } from 'lucide-react';
import { useDispatch, useSelector } from "react-redux";
import { setCredentials } from './authSlice'
import { useLoginMutation } from './authApiSlice'
import usePersist from '../../hooks/userPersistLogin'
import { useTranslation } from "react-i18next";
import GoogleLogo from '../../assets/google.svg';
import { selectCurrentToken } from "./authSlice";

const Login = () => {
  const emailRef = useRef()
  const errRef = useRef()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [errors, setErrors] = useState([]);
  const [showPassword, setShowPassword] = useState(false)
  const [persist, setPersist] = usePersist()
  const { t } = useTranslation("auth");

  const token = useSelector(selectCurrentToken);
  const navigate = useNavigate()
  const dispatch = useDispatch()

  const [login, { isLoading }] = useLoginMutation()


  useEffect(() => {
    emailRef.current?.focus()
  }, [])

  useEffect(() => {
    setErrors([]);
  }, [email, password])




  const handleSubmit = async (e) => {
    e.preventDefault()
    try {
      const { accessToken, user } = await login({ email, password }).unwrap()

      dispatch(setCredentials({ accessToken, user }))

      setEmail('')
      setPassword('')

      toast.success(`${t("welcome_back")} ${user.name}!`);

      navigate('/dash')
    } catch (err) {
      const data = err?.data || err?.response?.data;

      if (!err.status) {
        setErrors([t("no_server_response")]);
      } else if (err.status === 400) {
        setErrors([t("invalid_credentials")]);
      } else if (err.status === 403) {
        const msgKey = data?.error || "login_failed"; 
        setErrors([t(msgKey)]);
      } else if (err.status === 429) {
        const msgKey = data?.message || "too_many_login_requests";
        setErrors([t(msgKey)]);
      } else {
        const msgKey = data?.message || "login_failed";
        setErrors([t(msgKey)]);
      }
       console.log("Login error", err);
    }
  }

  const handleEmailInput = (e) => setEmail(e.target.value)
  const handlePwdInput = (e) => setPassword(e.target.value)
  const handleToggle = () => setPersist(prev => !prev)

  const goToRegister = () => {
    navigate("/signup");
  };

  if (token) return <Navigate to="/dash" replace />;

  const content = (

    <div className="auth-body">
      <div className="wrapper">
        <div className="form-header">
          <div className="titles">
            <div>{t("login")}</div>
          </div>
        </div>
        <form autoComplete="off" onSubmit={handleSubmit}>
          <div className="input-box">
            <input
              type="text"
              className="input-field"
              id="log-email"
              required
              name="email"
              ref={emailRef}
              onChange={handleEmailInput}
              value={email}
            />
            <label htmlFor="log-email" className="label">{t("email")}</label>
          </div>
          <div className="input-box">
            <input
              type={showPassword ? "text" : "password"}
              className="input-field"
              id="log-pass"
              required
              name="password"
              onChange={handlePwdInput}
              value={password}
            />
            <label htmlFor="log-pass" className="label">{t("password")}</label>
            <button
              type="button"
              className="eye-toggle"
              onClick={() => setShowPassword(prev => !prev)}
              tabIndex={-1}
            >
              {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
            </button>
          </div>
          {errors.length > 0 && (
            <div className="error-box">
              {errors.map((err, index) => (
                <p key={index} className="error-message">
                  {err}
                </p>
              ))}
            </div>
          )}
          <div className="input-box">
            <button type="submit" className="btn-submit" id="signUpBtn" disabled={isLoading}>
              {
                isLoading ? (
                  <>
                    <Loader2 size={22} color="white" className="spin" />
                    {t("logging_in")}
                  </>
                ) : (<>
                  {t("login")}<i className="ri-logout-box-line icon-auth" />
                </>
                )}
            </button>
          </div>
          <label htmlFor="persist" className="form__persist">
            <input
              type="checkbox"
              className="form__checkbox"
              id="persist"
              onChange={handleToggle}
              checked={persist}
            />
            <div className="remember-me">{t("remember_me")}</div>
          </label>
          <div className="btn-google-wrapper">
            <button className="btn-google">
              <img src={GoogleLogo} alt="Google Logo" className="google-icon" />
              {t("google_singup")}</button>
          </div>
          <div className="modal-footer">
            <div className="link">{t("forgot_password")}</div>
            <Link to="/forgot-password" type="button" className="link-login">{t("reset")}</Link>
            <br></br>
            <div className="link"> {t("not_account")} </div>
            <a onClick={goToRegister} type="button" className="link-login">{t("signup")}</a>

          </div>
        </form>
      </div>
    </div>

  )

  return content


}

export default Login


