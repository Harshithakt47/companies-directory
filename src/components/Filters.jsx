// import React from 'react'

// export default function Filters({ filters, setFilters, locations, industries }) {
//   const update = (key) => (e) =>
//     setFilters((prev) => ({ ...prev, [key]: e.target.value }))

//   return (
//     <div className="filters">
//       {/* Search */}
//       <input
//         className="search"
//         placeholder="Search by name..."
//         value={filters.q}
//         onChange={update('q')}
//         aria-label="search companies by name"
//       />

//       {/* Location Filter */}
//       <select
//         value={filters.location}
//         onChange={update('location')}
//         aria-label="filter by location"
//       >
//         <option value="">All locations</option>
//         {locations.map((loc) => (
//           <option key={loc} value={loc}>
//             {loc}
//           </option>
//         ))}
//       </select>

//       {/* Industry Filter */}
//       <select
//         value={filters.industry}
//         onChange={update('industry')}
//         aria-label="filter by industry"
//       >
//         <option value="">All industries</option>
//         {industries.map((ind) => (
//           <option key={ind} value={ind}>
//             {ind}
//           </option>
//         ))}
//       </select>

//       {/* Sorting */}
//       <select
//         value={filters.sort}
//         onChange={update('sort')}
//         aria-label="sort companies"
//       >
//         <option value="">Sort By</option>
//         <option value="name-asc">Name (A–Z)</option>
//         <option value="name-desc">Name (Z–A)</option>
//         <option value="employees-asc">Employees (Low → High)</option>
//       </select>
//     </div>
//   )
// }


import React from 'react'

export default function Filters({ filters, setFilters, locations, industries }) {
  const update = (key) => (e) => {
    const { value } = e.target;

   
    setFilters((prev) => ({ ...prev, [key]: value }));
  };

  return (
    <div className="filters">
      {/* Search */}
      <input
        className="search"
        placeholder="Search by name..."
        value={filters.q}
        onChange={update('q')}
        aria-label="search companies by name"
      />

      {/* Location Filter */}
      <select
        value={filters.location}
        onChange={update('location')}
        aria-label="filter by location"
      >
        <option value="">All locations</option>
        {locations.map((loc) => (
          <option key={loc} value={loc}>
            {loc}
          </option>
        ))}
      </select>

      {/* Industry Filter */}
      <select
        value={filters.industry}
        onChange={update('industry')}
        aria-label="filter by industry"
      >
        <option value="">All industries</option>
        {industries.map((ind) => (
          <option key={ind} value={ind}>
            {ind}
          </option>
        ))}
      </select>

      {/* Sorting */}
      <select
        value={filters.sort}
        onChange={update('sort')}
        aria-label="sort companies"
      >
        <option value="">Sort By</option>
        <option value="name-asc">Name (A–Z)</option>
        <option value="name-desc">Name (Z–A)</option>
        <option value="employees-asc">Employees (Low → High)</option>
      </select>
    </div>
  );
}
