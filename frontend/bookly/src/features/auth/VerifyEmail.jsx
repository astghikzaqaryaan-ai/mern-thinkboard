import React from 'react'
import { useNavigate } from 'react-router-dom';

const VerifyEmail = () => {
    const navigate = useNavigate();

    const goToLogin = () => {
        navigate("/login");
    };
    return (
        <div className="auth-body">
            <div className="wrapper register-active">
                <div className="form-header">
                    <div className="titles">
                        <div className="title-register active">Հաստատել էլ․ հասցե</div>
                    </div>
                </div>
                <div style={{ textAlign: "center", padding: "100px 20px 40px" }}>
                    <p style={{ fontSize: "16px", color: "#4b5563", marginBottom: "2rem" }}>
                        Մենք ձեզ ուղարկել ենք հաղորդագրություն ձեր էլ․ հասցեին:
                        Խնդրում ենք բացել այն և սեղմել հաստատման հղումը:
                    </p>
                    <button
                        onClick={goToLogin}
                        className="btn-submit"
                        style={{ width: "200px", margin: "0 auto" }}
                    >
                        Մուտք
                    </button>
                </div>
            </div>
        </div>
    )
}

export default VerifyEmail
