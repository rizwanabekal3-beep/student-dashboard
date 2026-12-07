import "./dashboard.css";

function Dashboard() {

  const stats = [
    {
      title: "Total Students",
      number: 5,
      description: "Registered students",
      icon: "👥"
    },
    {
      title: "Active Students",
      number: 3,
      description: "60% of total",
      icon: "📈"
    },
    {
      title: "Inactive Students",
      number: 2,
      description: "Need attention",
      icon: "👤"
    },
    {
      title: "Total Courses",
      number: 5,
      description: "Available courses",
      icon: "📚"
    }
  ];

  const actions = [
    {
      title: "View All Students",
      description: "Browse and manage student records",
      icon: "👥"
    },
    {
      title: "Add New Student",
      description: "Register a new student",
      icon: "🎓"
    },
    {
      title: "Manage Courses",
      description: "View and edit course information",
      icon: "📖"
    }
  ];

  return (
    <div className="dashboard">

      
      <header className="header">
        <div className="logo">SMS</div>

        <div>
          <h2>Student Management System</h2>
          <p>Manage your students efficiently</p>
        </div>

        <span className="registered">
          5 Students Registered
        </span>
      </header>

      
      <nav className="navbar">
        <button className="active">Dashboard</button>
        <button>Students</button>
        <button>Add Student</button>
      </nav>

      
      <section className="welcome">
        <div className="welcome-icon">🎓</div>

        <div>
          <h2>Student Management System</h2>
          <p>Welcome back! Here's your dashboard overview.</p>
        </div>
      </section>

      
      <section className="stats">

        {stats.map((item, index) => (
          <div className="stat-card" key={index}>

            <div className="stat-top">
              <span>{item.title}</span>
              <span className="stat-icon">{item.icon}</span>
            </div>

            <h1>{item.number}</h1>

            <p>{item.description}</p>

          </div>
        ))}

      </section>

      
      <section className="quick-actions">

        <h3>Quick Actions</h3>
        <p>Common tasks you might want to perform</p>

        <div className="action-container">

          {actions.map((item, index) => (
            <div className="action-card" key={index}>

              <span className="action-icon">
                {item.icon}
              </span>

              <h3>{item.title}</h3>

              <p>{item.description}</p>

            </div>
          ))}

        </div>

      </section>

  
      <footer className="footer">
        <span>© 2026 Student Management System. Built with React.</span>
        <span>Total: 5 | Active: 3 | Courses: 5</span>
      </footer>

    </div>
  );
}

export default Dashboard;