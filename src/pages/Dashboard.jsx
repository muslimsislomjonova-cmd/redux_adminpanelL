const Dashboard = ({ total }) => {
  return (
    <div className="dashboard">
      <h2>Dashboard</h2>

      <div className="card">
        <h3>Jami mahsulotlar</h3>
        <p>{total}</p>
      </div>
    </div>
  );
};

export default Dashboard;