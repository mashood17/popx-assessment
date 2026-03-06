import MobileContainer from "../components/MobileContainer";

function Account() {

  return (
    <MobileContainer>

      <h3 className="account-title">
        Account Settings
      </h3>

      <div className="profile-card">

        <div className="profile-header">

          <div className="profile-image">

            <img
              src="https://randomuser.me/api/portraits/women/44.jpg"
              alt="profile"
            />

            <div className="camera-icon">
              📷
            </div>

          </div>

          <div className="profile-info">
            <h4>Marry Doe</h4>
            <p>Marry@gmail.com</p>
          </div>

        </div>

        <p className="profile-desc">
          Lorem ipsum dolor sit amet, consetetur sadipscing elitr,
          sed diam nonumy eirmod tempor invidunt ut labore et
          dolore magna aliquyam erat, sed diam
        </p>

      </div>

      <div className="divider"></div>

    </MobileContainer>
  );
}

export default Account;