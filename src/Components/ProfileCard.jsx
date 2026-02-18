import "../Styles/ProfileCard.css";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import IconButton from "@mui/material/IconButton";
import { useNavigate } from "react-router-dom";
import CameraAltIcon from "@mui/icons-material/CameraAlt";
export default function ProfileCard() {
  const user = JSON.parse(localStorage.getItem("user"));

  const navigate = useNavigate();


  return (
    
    <div className="profile-box">
      <div className="account-settings-row">
  <h4>Account Settings</h4>

  <IconButton
    onClick={() => navigate("/")}
    size="small"
    className="back-btn"
  >
    <ArrowBackIcon />
  </IconButton>
</div>

      <div className="second-part">
        <div className="profile-header">
         <div className="avatar-wrapper">
      <img
           src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR7VlI8HP3AMtyW3bzmw7AMVhDbkFxtwUAp8W7jfL3EP3-nBu1XlUZTt5c&s"
           alt="Profile"
           className="profile-img"
     />

       <div className="camera-badge">
         <CameraAltIcon className="camera-icon" />
       </div>
     </div>

          <div className="profile-info">
            <p className="profile-name">{user?.fullName}</p>
            <p className="profile-email">{user?.email}</p>
          </div>
        </div>

        <div className="lorem">
          <p className="profile-desc">
            Lorem ipsum dolor sit, amet consectetur adipisicing elit. Quisquam earum eligendi corrupti soluta quis quidem deleniti aspernatur odit, repellat consectetur!
          </p>
          <div className="divider"></div>
        </div>
      </div>
    </div>
  );
}
