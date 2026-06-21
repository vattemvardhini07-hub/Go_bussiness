import { useParams } from 'react-router-dom'
import { useEffect, useState } from 'react'
import Cookies from 'js-cookie'
import { Link } from 'react-router-dom'
import './referral_page.css'

function ReferralDetails(){
  const { id } = useParams()
  const [referral, setReferral] = useState(null)


  useEffect(() => {
  const getReferral = async () => {
    const token = Cookies.get('jwt_token')

    const url =
      'https://v9fes04dwf.execute-api.eu-north-1.amazonaws.com/api/referrals'

    const options = {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    }

    const response = await fetch(url, options)
    const data = await response.json()

    const selectedReferral = data.data.referrals.find(
      eachReferral => eachReferral.id === Number(id)
    )

    setReferral(selectedReferral)
  }

  getReferral()
}, [id])


if (!referral) {
  return <p>Loading...</p>
}




  return (
     <div className="details-page">
  <div className="details-card">

    <div className="details-avatar">
      {referral.name.charAt(0)}
    </div>

    <h1>{referral.name}</h1>

    <div className="details-grid">
      <div className="detail-item">
        <span>ID</span>
        <h3>{referral.id}</h3>
      </div>

      <div className="detail-item">
        <span>Service</span>
        <h3>{referral.serviceName}</h3>
      </div>

      <div className="detail-item">
        <span>Date</span>
        <h3>{referral.date}</h3>
      </div>

      <div className="detail-item">
        <span>Profit</span>
        <h3 className="profit">
          ₹{referral.profit}
        </h3>
      </div>
    </div>

    <Link to="/" className="back-btn">
      ← Back to Dashboard
    </Link>

  </div>
</div>
  )
}

export default ReferralDetails

