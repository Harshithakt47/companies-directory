

// import React, { useEffect, useMemo, useState } from 'react'
// import { fetchCompanies } from '../api/companies'
// import Filters from './Filters'
// import Pagination from "@mui/material/Pagination";

// export default function CompanyList() {
//   const [companies, setCompanies] = useState([])
//   const [loading, setLoading] = useState(true)
//   const [error, setError] = useState(null)

//   const [filters, setFilters] = useState({
//     q: '',
//     location: '',
//     industry: '',
//     sort: ''
//   })

//   useEffect(() => {
//     const controller = new AbortController()
//     setLoading(true)
//     fetchCompanies(controller.signal)
//       .then(data => {
//         setCompanies(data)
//         setLoading(false)
//       })
//       .catch(err => {
//         if (err.name !== 'AbortError') {
//           setError(err.message)
//           setLoading(false)
//         }
//       })

//     return () => controller.abort()
//   }, [])

//   const locations = useMemo(() => {
//     return Array.from(new Set(companies.map(c => c.location)))
//   }, [companies])

//   const industries = useMemo(() => {
//     return Array.from(new Set(companies.map(c => c.industry)))
//   }, [companies])

//   // Filtering + Sorting
//   const filtered = useMemo(() => {
//     const q = filters.q.trim().toLowerCase()

//     let result = companies.filter(c => {
//       if (q && !c.name.toLowerCase().includes(q)) return false
//       if (filters.location && c.location !== filters.location) return false
//       if (filters.industry && c.industry !== filters.industry) return false
//       return true
//     })

//     // Sorting
//     if (filters.sort === "name-asc") {
//       result.sort((a, b) => a.name.localeCompare(b.name))
//     } 
//     else if (filters.sort === "name-desc") {
//       result.sort((a, b) => b.name.localeCompare(a.name))
//     } 
//     else if (filters.sort === "employees-asc") {
//       result.sort((a, b) => a.employees - b.employees)
//     }

//     return result
//   }, [companies, filters])

//   // Pagination
//   const [page, setPage] = useState(1)
//   const rowsPerPage = 5

//   const paginatedCompanies = useMemo(() => {
//     const start = (page - 1) * rowsPerPage
//     const end = start + rowsPerPage
//     return filtered.slice(start, end)
//   }, [filtered, page])

//   if (loading) return <div className="state">Loading companies…</div>
//   if (error) return <div className="state error">Error: {error}</div>

//   return (
//     <div className="company-list-wrapper">
//       <Filters
//         filters={filters}
//         setFilters={setFilters}
//         locations={locations}
//         industries={industries}
//       />

//       <div className="table-container">
//         {filtered.length === 0 ? (
//           <div className="state">No companies match your filters.</div>
//         ) : (
//           <table className="companies-table">
//             <thead>
//               <tr>
//                 <th>Name</th>
//                 <th>Location</th>
//                 <th>Industry</th>
//                 <th>Employees</th>
//                 <th>Website</th>
//               </tr>
//             </thead>
//             <tbody>
//               {paginatedCompanies.map(c => (
//                 <tr key={c.id}>
//                   <td>{c.name}</td>
//                   <td>{c.location}</td>
//                   <td>{c.industry}</td>
//                   <td>{c.employees}</td>
//                   <td><a href={c.website} target="_blank" rel="noreferrer">Visit</a></td>
//                 </tr>
//               ))}
//             </tbody>
//           </table>
//         )}
//       </div>

//       {/* Pagination */}
//       <Pagination
//         count={Math.ceil(filtered.length / rowsPerPage)}
//         page={page}
//         onChange={(e, value) => setPage(value)}
//         color="primary"
//         sx={{ marginTop: 2, display: "flex", justifyContent: "center" }}
//       />
//     </div>
//   )
// }


import React, { useEffect, useMemo, useState } from 'react'
import { fetchCompanies } from '../api/companies'
import Filters from './Filters'
import Pagination from "@mui/material/Pagination";

export default function CompanyList() {
  const [companies, setCompanies] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  const [filters, setFilters] = useState({
    q: '',
    location: '',
    industry: '',
    sort: ''
  })

  useEffect(() => {
    const controller = new AbortController()
    setLoading(true)
    fetchCompanies(controller.signal)
      .then(data => {
        setCompanies(data)
        setLoading(false)
      })
      .catch(err => {
        if (err.name !== 'AbortError') {
          setError(err.message)
          setLoading(false)
        }
      })

    return () => controller.abort()
  }, [])

  const locations = useMemo(() => {
    return Array.from(new Set(companies.map(c => c.location)))
  }, [companies])

  const industries = useMemo(() => {
    return Array.from(new Set(companies.map(c => c.industry)))
  }, [companies])

  // Filtering + Sorting
  const filtered = useMemo(() => {
    const q = filters.q.trim().toLowerCase()

    let result = companies.filter(c => {
      if (q && !c.name.toLowerCase().includes(q)) return false
      if (filters.location && c.location !== filters.location) return false
      if (filters.industry && c.industry !== filters.industry) return false
      return true
    })

    // Sorting logic
    if (filters.sort === "name-asc") {
      result.sort((a, b) => a.name.localeCompare(b.name))
    } else if (filters.sort === "name-desc") {
      result.sort((a, b) => b.name.localeCompare(a.name))
    } else if (filters.sort === "employees-asc") {
      result.sort((a, b) => a.employees - b.employees)
    }

    return result
  }, [companies, filters])

  // Pagination
  const [page, setPage] = useState(1)
  const rowsPerPage = 5

  const paginatedCompanies = useMemo(() => {
    const start = (page - 1) * rowsPerPage
    const end = start + rowsPerPage
    return filtered.slice(start, end)
  }, [filtered, page])

  if (loading) return <div className="state">Loading companies…</div>
  if (error) return <div className="state error">Error: {error}</div>

  return (
    <div className="company-list-wrapper">

      
      <Filters
        filters={filters}
        setFilters={(updatedFilters) => {
          setFilters(updatedFilters);
          setPage(1); // IMPORTANT: Fixes filtering on any page
        }}
        locations={locations}
        industries={industries}
      />

      <div className="table-container">
        {filtered.length === 0 ? (
          <div className="state">No companies match your filters.</div>
        ) : (
          <table className="companies-table">
            <thead>
              <tr>
                <th>Name</th>
                <th>Location</th>
                <th>Industry</th>
                <th>Employees</th>
                <th>Website</th>
              </tr>
            </thead>
            <tbody>
              {paginatedCompanies.map(c => (
                <tr key={c.id}>
                  <td>{c.name}</td>
                  <td>{c.location}</td>
                  <td>{c.industry}</td>
                  <td>{c.employees}</td>
                  <td>
                    <a href={c.website} target="_blank" rel="noreferrer">
                      Visit
                    </a>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>

      {/* Pagination */}
      <Pagination
        count={Math.ceil(filtered.length / rowsPerPage)}
        page={page}
        onChange={(e, value) => setPage(value)}
        color="primary"
        sx={{ marginTop: 2, display: "flex", justifyContent: "center" }}
      />
    </div>
  )
}
