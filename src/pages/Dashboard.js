import Navbar from "../components/navbar";
import "../App.css";

function Dashboard() {
  return (
    <div>
      <Navbar />

      <div className="dashboard">
        <h1>Dashboard</h1>
        <p>You are now logged in. Enjoy your session!</p>
      </div>
    </div>
  );
}

export default Dashboard;
