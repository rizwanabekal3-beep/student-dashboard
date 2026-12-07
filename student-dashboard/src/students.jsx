import { useMemo, useState } from 'react'
import './App.css'

const studentsData = [
  { id: '#bl54121', name: 'Miles Freddy', course: 'Python Basic Live', date: '08 Mar, 2026', fee: '$149.00', status: 'Active', avatar: 'https://i.pravatar.cc/80?img=12' },
  { id: '#bl54122', name: 'Henry Charis', course: 'Web Development', date: '08 Mar, 2026', fee: '$149.00', status: 'Suspend', avatar: 'https://i.pravatar.cc/80?img=47' },
  { id: '#bl54123', name: 'Julio Brooklyn', course: 'Creative Thinking', date: '08 Mar, 2026', fee: '$149.00', status: 'Pending', avatar: 'https://i.pravatar.cc/80?img=32' },
  { id: '#bl54124', name: 'Hawkins Charis', course: 'Node & Express', date: '08 Mar, 2026', fee: '$149.00', status: 'Active', avatar: 'https://i.pravatar.cc/80?img=11' },
  { id: '#bl54125', name: 'Abraham Flores', course: 'UI/UX Design', date: '08 Mar, 2026', fee: '$149.00', status: 'Active', avatar: 'https://i.pravatar.cc/80?img=53' },
  { id: '#bl54126', name: 'Guy Alexandra', course: 'API Testing', date: '08 Mar, 2026', fee: '$149.00', status: 'Pending', avatar: 'https://i.pravatar.cc/80?img=49' },
  { id: '#bl54127', name: 'Lissa Alexander', course: 'Python Basic Live', date: '08 Mar, 2026', fee: '$149.00', status: 'Active', avatar: 'https://i.pravatar.cc/80?img=44' },
  { id: '#bl54128', name: 'Jimmy Wilson', course: 'Web Development', date: '08 Mar, 2026', fee: '$149.00', status: 'Active', avatar: 'https://i.pravatar.cc/80?img=68' },
  { id: '#bl54129', name: 'Sams Wilson', course: 'Creative Thinking', date: '08 Mar, 2026', fee: '$149.00', status: 'Pending', avatar: 'https://i.pravatar.cc/80?img=13' },
  { id: '#bl54130', name: 'Tom Steward', course: 'API Testing', date: '08 Mar, 2026', fee: '$149.00', status: 'Active', avatar: 'https://i.pravatar.cc/80?img=14' },
  { id: '#bl54131', name: 'Ginger Howard', course: 'Node & Express', date: '08 Mar, 2026', fee: '$149.00', status: 'Active', avatar: 'https://i.pravatar.cc/80?img=3' },
]

function Icon({ name, size = 18 }) {
  const paths = {
    search: <><circle cx="11" cy="11" r="6" /><path d="m16 16 4 4" /></>,
    sliders: <><path d="M4 7h10M18 7h2M4 17h3M11 17h9" /><circle cx="16" cy="7" r="2" /><circle cx="9" cy="17" r="2" /></>,
    calendar: <><rect x="3" y="5" width="18" height="16" rx="2" /><path d="M16 3v4M8 3v4M3 10h18" /></>,
    filter: <><path d="M4 5h16M7 12h10M10 19h4" /></>,
    edit: <><path d="M12 20h9" /><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L8 18l-4 1 1-4Z" /></>,
    trash: <><path d="M3 6h18M8 6V3h8v3M6 6l1 15h10l1-15M10 10v7M14 10v7" /></>,
    x: <path d="m7 7 10 10M17 7 7 17" />,
    left: <path d="m14 7-5 5 5 5" />,
    right: <path d="m10 7 5 5-5 5" />,
  }
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {paths[name]}
    </svg>
  )
}

function Students() {
  const [query, setQuery] = useState('')
  const [statusFilter, setStatusFilter] = useState('All')
  const [notice, setNotice] = useState('')

  const filteredStudents = useMemo(() => {
    const normalized = query.trim().toLowerCase()
    return studentsData.filter((student) => {
      const matchesQuery = !normalized || [student.name, student.course, student.id].some((value) => value.toLowerCase().includes(normalized))
      const matchesStatus = statusFilter === 'All' || student.status === statusFilter
      return matchesQuery && matchesStatus
    })
  }, [query, statusFilter])

  const handleFilter = () => {
    setStatusFilter((current) => current === 'All' ? 'Active' : current === 'Active' ? 'Pending' : current === 'Pending' ? 'Suspend' : 'All')
  }

  return (
    <main className="students-page">
      <header className="page-header">
        <div>
          <h1>Students</h1>
          <p>Track your manage and LMS platform performance</p>
        </div>
        <div className="header-actions">
          <button className="icon-button" aria-label="Search"><Icon name="search" size={19} /></button>
          <button className="icon-button" aria-label="Settings"><Icon name="sliders" size={19} /></button>
          <button className="icon-button notification" aria-label="Notifications">
            <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true">
              <path d="M18 8a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9M10 21h4" />
            </svg>
          </button>
          <button className="profile" aria-label="Open profile">JS</button>
        </div>
      </header>

      <section className="table-card">
        <div className="toolbar">
          <label className="table-search">
            <Icon name="search" size={18} />
            <input
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Search by ID, student or course..."
            />
          </label>
          <div className="toolbar-actions">
            {notice && <button className="cancel-button" onClick={() => setNotice('')}><Icon name="x" size={16} /> Cancel</button>}
            <button className="filter-button" onClick={handleFilter}><Icon name="filter" size={17} /> {statusFilter === 'All' ? 'Filters' : statusFilter}</button>
            <button className="date-button"><Icon name="calendar" size={17} /> March 01 - March 14</button>
            <button className="add-button" onClick={() => setNotice('New student form ready')}><span>+</span> Add Student</button>
          </div>
        </div>

        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th>Name <span className="sort">◆</span></th>
                <th>Course <span className="sort">◆</span></th>
                <th>Course Fee <span className="sort">◆</span></th>
                <th>User ID <span className="sort">◆</span></th>
                <th>Status <span className="sort">◆</span></th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {filteredStudents.map((student) => (
                <tr key={student.id}>
                  <td>
                    <div className="student-cell">
                      <img src={student.avatar} alt="" />
                      <div>
                        <strong>{student.name}</strong>
                        <span>{student.date}</span>
                      </div>
                    </div>
                  </td>
                  <td>{student.course}</td>
                  <td>{student.fee}</td>
                  <td>{student.id}</td>
                  <td><span className={`status ${student.status.toLowerCase()}`}>{student.status}</span></td>
                  <td>
                    <div className="row-actions">
                      <button className="edit-button" aria-label={`Edit ${student.name}`}><Icon name="edit" size={16} /></button>
                      {student.status !== 'Suspend' && (
                        <button className="delete-button" aria-label={`Delete ${student.name}`} onClick={() => setNotice(`${student.name} selected`)}><Icon name="trash" size={15} /></button>
                      )}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <nav className="pagination" aria-label="Pagination">
          <button className="page-arrow" aria-label="Previous page"><Icon name="left" size={17} /></button>
          <button className="page active">1</button>
          <button className="page">2</button>
          <button className="page">3</button>
          <button className="page">4</button>
          <button className="page-arrow" aria-label="Next page"><Icon name="right" size={17} /></button>
        </nav>
      </section>
    </main>
  )
}

export default Students