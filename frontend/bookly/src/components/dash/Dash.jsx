import { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import "../../styles/Dashboard.css";
import "../../styles/Tabs.css";
import "../../styles/Skeleton.css";
import useAuth from "../../hooks/useAuth";
import { useSendLogoutMutation } from "../../features/auth/authApiSlice";
import { LogOut, Book } from "lucide-react";
import Modal from "../Modal";
import CommentsTab from "./tabs/CommentsTab";
import MyBooksTab from "./tabs/MyBooksTab";

export default function Dash() {
  const { name, email, isManager, isAdmin } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [activeTab, setActiveTab] = useState(location.state?.tab || "favorites");
  const [isModalOpen, setIsModalOpen] = useState(false);

  const [sendLogout] = useSendLogoutMutation();

  const onLogoutClicked = async () => {
    try {
      await sendLogout().unwrap();
      navigate("/");
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="dashboard">
      <section className="profile-header">
        <div className="kpwdty">
          <div className="kpwdzy">
            <div className="user-profile">
              <img
                src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTaDcWINhPeAMFcQ5yD2-ft-VPhNhHzLqWppA&s"
                alt="User Avatar"
                className="avatar"
              />
              <div className="user-profile-info">
                <h1 className="user-profile-name">{name}</h1>
                <div className="user-profile-username">
                  <span>{email}</span>
                </div>
              </div>
            </div>

            <div style={{ marginTop: "24px" }}>
              <button className="edit-profile" onClick={() => setIsModalOpen(true)}>
                Edit Profile
              </button>
            </div>

            <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)}>
              <p>Edit Profile modal</p>
            </Modal>
          </div>
        </div>
      </section>


      <header className="dashboard-header">
        <div className="tabs-container">
          <div className="tabs-header">
            <button
              className={`tab ${activeTab === "favorites" ? "active" : ""}`}
              onClick={() => setActiveTab("favorites")}
            >
              My Books
            </button>
            <button
              className={`tab ${activeTab === "comments" ? "active" : ""}`}
              onClick={() => setActiveTab("comments")}
            >
              Comments
            </button>
          </div>

          <div className="tab-content">
            {activeTab === "favorites" && <MyBooksTab />}
            {activeTab === "comments" && <CommentsTab />}
          </div>
        </div>
      </header>

      {/* Admin Section */}
      <div className="admin-section">
        {(isAdmin || isManager) && (
          <button
            onClick={() => navigate("/dash/management")}
            className="menu-item"
          >
            <span className="dash-icon">
              <Book size={21} />
            </span>
            <span className="label">Management</span>
          </button>
        )}
      </div>

      <button onClick={onLogoutClicked} className="menu-item logout">
        <span className="dash-icon">
          <LogOut size={21} />
        </span>
        <span className="label">Logout</span>
      </button>
    </div>
  );
}
