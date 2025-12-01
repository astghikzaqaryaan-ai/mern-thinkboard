import { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import {api} from '../../lib/axios'

const Verify = () => {
    const navigate = useNavigate()
    const { token } = useParams()
    const [status, setStatus] = useState("Verifying...")

    useEffect(() => {
        const VerifyEmail = async () => {
            try {
                const res = await api.post("/auth/verify", {}, {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                })

                if (res.data.success) {
                    setStatus("✅ Email Verified Successfully")
                    setTimeout(() => {
                        navigate('/login')
                    }, 2000)
                } else {
                    setStatus("❌ Invalid or Expired Token")
                }
            } catch (error) {
                console.log(error)
                setStatus("❌ Verification Failed...Try again")
            }
        }

        VerifyEmail()
    }, [token, navigate])

    return (
        <div className="auth-body">
            <div className="wrapper register-active" style={{ height: "100px", padding: "0" }}>
                    <h2>{status}</h2>
            </div>
        </div>
    )
}

export default Verify
