import './profile_page.css'

function ProfilePage() {
  return (
    <div className="profile-container">
      <div className="profile-card">
        <div className="profile-avatar">
          GB
        </div>

        <h1>Go Business User</h1>

        <p className="profile-email">
          admin@gobusiness.com
        </p>

        <div className="profile-info">
          <div>
            <span>Role</span>
            <p>Administrator</p>
          </div>

          <div>
            <span>Status</span>
            <p>Active</p>
          </div>

          <div>
            <span>Member Since</span>
            <p>2026</p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default ProfilePage