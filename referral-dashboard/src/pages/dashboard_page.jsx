import { useEffect , useState } from 'react'
import Cookies from 'js-cookie'
import { Link } from 'react-router-dom'
import './dashboard_page.css'
import { FaUsers } from "react-icons/fa"
import { FaDollarSign } from "react-icons/fa"
import { FaChartLine } from "react-icons/fa"
import { FaUniversity } from "react-icons/fa"
import { useNavigate } from 'react-router-dom'

function Dashboard() {
  // state used to store dashboard data
  const [metrics,setMetrics] = useState([])

  // state used to store all referrals from API
  const [referrals,setReferrals] = useState([])

  // State used to search input value.
  const [searchInput, setSearchInput] = useState('')

  // state used to know current page
  const [currentPage, setCurrentPage] = useState(1)

  // state to store summary information
  const [serviceSummary, setServiceSummary] = useState({})
  // used to navigate
  const navigate = useNavigate()

  // to redirect to login page and jwt token removed
  const onLogout = () => {
  Cookies.remove('jwt_token')
  navigate('/login')
}

// Fetch referrals and metrics from API.
  useEffect(() => {
    const getReferrals = async () => {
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

      setMetrics(data.data.metrics)
      setReferrals(data.data.referrals)
      setServiceSummary(data.data.serviceSummary)

    // output of metrics from API 
      console.log('Metrics:', data.data.metrics)

      // output of referrals from API
      console.log('First Referral:', data.data.referrals[0])

      // output of summary data
      console.log(data.data.serviceSummary)

    }

    getReferrals()
  }, [])
  
  // used to filter names after searching
  const filteredReferrals = referrals.filter(referral => referral.name.toLowerCase().includes(searchInput.toLowerCase())
)

// setting 10 referrals per page
const referralsPerPage = 10
const startIndex = (currentPage - 1) * referralsPerPage
const endIndex = startIndex + referralsPerPage
const currentReferrals = filteredReferrals.slice(startIndex,endIndex)

// further if 100 pages are used then it will be calculated easily to get 10 for each
const totalPages = Math.ceil(
  filteredReferrals.length / referralsPerPage
)

const pageNumbers = []
for (let i = 1; i <= totalPages; i++){
  pageNumbers.push(i)
}

  return ( 
    <div className="dashboard-layout">

    <div className="sidebar">
      <div className="sidebar-logo">
        GB
      </div>

      <ul className="sidebar-menu">
      <li className="active">📊 Dashboard</li>
      
      
      <li>
        <Link to="/" className="sidebar-link">
          👥 Referrals
        </Link>
      </li>

      <li>
        <Link to="/profile" className="sidebar-link">
          👤 Profile
        </Link>
      </li>
      

      <li onClick={onLogout}>
        🚪 Logout
      </li>
      </ul>
      <div className="sidebar-footer">
      <p>Welcome Back</p>
      <h4>Admin</h4>
  </div>
  </div>
     

  <div className = "dashboard-container">
    <h1 className="dashboard-heading">Referral Dashboard</h1>
    <p className="dashboard-subheading">
    Track referrals, earnings and business performance
    </p>

     

  <div className='metrics-container'>
    {metrics.map(metric => (
    <div className="metric-card"key={metric.id}>
    <h3 className='metric-label'>{metric.label}</h3>
    <p className='metric-value'>{metric.value}</p>
  </div>//Showing metric values in dashboard
        
  ))}
      
  </div>
      
  <div className="service-summary">
    <h2>Service Summary</h2>

  <div className="summary-grid">
  <div className="summary-card">
    <h4>Service</h4>
    <p>{serviceSummary.service}</p>
  </div>

  <div className="summary-card">
    <h4>Your Referrals</h4>
    <p>{serviceSummary.yourReferrals}</p>
  </div>

  <div className="summary-card">
    <h4>Active Referrals</h4>
    <p>{serviceSummary.activeReferrals}</p>
  </div>

  <div className="summary-card">
    <h4>Total Ref. Earnings</h4>
    <p>{serviceSummary.totalRefEarnings}</p>
    </div>
  </div>
  </div>


  <div className='referrals-header'>
    <h2>Referrals</h2>
    <input className='searchbox'
        type = "text"
        placeholder="Search Referral"
        value = {searchInput}
        onChange={(e) => setSearchInput(e.target.value)}/>
  </div>
  
  <div className='tablebox'>
    <table>
      <thead>
        <tr>
          <th>Name</th>
          <th>Service</th>
          <th>Date</th>
          <th>Profit</th>
        </tr>
      </thead>

      <tbody>
        {currentReferrals.map(referral => (
          <tr key = {referral.id}>
            <td>
  <div className="user-info">

  <div className="avatar" style={{
          background:
          referral.id % 4 === 0
            ? '#ef4444'
            : referral.id % 4 === 1
            ? '#3b82f6'
            : referral.id % 4 === 2
            ? '#22c55e'
            : '#f59e0b',
  }}>
            {referral.name.charAt(0)}
  </div>

            <Link to={`/referral/${referral.id}`}>
              {referral.name}
            </Link>

  </div>
            </td>
            <td>
            <span
            className={`service-badge ${referral.serviceName.toLowerCase()}`}>
              {referral.serviceName}
             </span>
            </td>
            <td>{referral.date}</td>
            <td className='profit'>{referral.profit}</td>
            </tr>
  ))}
      </tbody>

    </table>
  </div>
      
  <div className='pagination '>
      <button
      className="page-btn"
      disabled={currentPage === 1}
      onClick={() => setCurrentPage(currentPage - 1)}>
      ←
      </button>
      {pageNumbers.map(page => (
        <button
       className={
        currentPage === page
          ? 'page-btn active-page'
                : 'page-btn'
            }
            key={page}
            onClick={() => setCurrentPage(page)}
          >{page}</button>//setting page numbers
        
        
  ))}
        <button
      className="page-btn"
      disabled={currentPage === totalPages}
      onClick={() => setCurrentPage(currentPage + 1)}
    >
      →
       </button>
  </div>
  </div>
  </div>
  )
}

export default Dashboard