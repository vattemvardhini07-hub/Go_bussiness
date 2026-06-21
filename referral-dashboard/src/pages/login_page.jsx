import { useState } from 'react'
import Cookies from 'js-cookie'
import { useNavigate } from 'react-router-dom'
import './login_page.css'
import { FaEnvelope, FaLock } from "react-icons/fa";

function Login() {
  // state used to store emails
  const [email, setEmail] = useState('')

  // state used to store password
  const [password, setPassword] = useState('')
  const navigate = useNavigate()

  // state to show error message if credintials are wrong
  const [errorMsg , setErrorMsg] = useState('')
  
  const handleSubmit = async () => {
    const userDetails = {
    email,
    password,
  }
  // fetching details

  const url = 'https://v9fes04dwf.execute-api.eu-north-1.amazonaws.com/api/auth/signin'

  const options = {
    method: 'POST',
    headers: {
      'Content-Type' : 'application/json',
    },
    body:JSON.stringify(userDetails),
  }
  const response = await fetch(url,options)
  const data = await response.json()
  console.log('Status:', response.status)
  console.log('Response:', data)
  console.log('Sending:', userDetails)

  if (response.ok) {
    const token = data.data.token 
    Cookies.set('jwt_token',token)
    navigate('/')
  } else {
    setErrorMsg(data.message)
  }
  }

  return (
    //Ui designing
    <div>

      <div className="login-page">
      <div className="login-card">
      <div className="login-logo">
     GB
    </div>
      <h1 className='login-title'>Go Business</h1>
      <p className="login-subtitle">
      Welcome back! Login to continue
    </p>
      <div className="input-group">
     <FaEnvelope />
      <input className="login-input"
        type="email"
        placeholder="Enter Email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />
      </div>


      <div className="input-group">
      <FaLock />

      <input className="login-input"
        type="password"
        placeholder="Enter Password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
      />
      </div>
      

      <button  className="login-btn"
      onClick={handleSubmit}>
        Login
      </button>
      {errorMsg && <p>{errorMsg}</p>}
       </div>
     </div>
     <p className="login-footer">
  © 2026 Go Business Dashboard
</p>
    </div>
  )
}

export default Login