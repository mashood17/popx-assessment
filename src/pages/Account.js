import MobileContainer from "../components/MobileContainer";

function Account() {

  return (
    <MobileContainer>

      <h3>Account Settings</h3>

      <img
        src="https://randomuser.me/api/portraits/women/44.jpg"
        width="80"
        alt="profile"
        style={{ borderRadius: "50%" }}
      />

      <h4>Marry Doe</h4>
      <p>marry@example.com</p>

      <p>
        Lorem ipsum dolor sit amet, consectetur adipiscing elit.
        Sed diam nonumy eirmod tempor invidunt ut labore.
      </p>

    </MobileContainer>
  );
}

export default Account;
