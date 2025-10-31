import React from 'react';
import './Filters.css';

const Filters = ({
  search, setSearch,
  location, setLocation,
  industry, setIndustry,
  sortOrder, setSortOrder
}) => {
  return (
    <div className="filters">
      <input
        type="text"
        placeholder="Search by company name"
        value={search}
        onChange={e => setSearch(e.target.value)}
      />

      <select value={location} onChange={e => setLocation(e.target.value)}>
        <option value="">All Locations</option>
        <option value="Hyderabad">Hyderabad</option>
        <option value="Telangana">Telangana</option>
        <option value="Bangalore">Bangalore</option>
        <option value="Pune">Pune</option>
        <option value="Delhi">Delhi</option>
        <option value="Mumbai">Mumbai</option>
        <option value="Chennai">Chennai</option>
        <option value="Ahmedabad">Ahmedabad</option>
        <option value="Kolkata">Kolkata</option>
        <option value="Jaipur">Jaipur</option>
        <option value="Lucknow">Lucknow</option>
        <option value="Nagpur">Nagpur</option>
        <option value="Indore">Indore</option>
        <option value="Surat">Surat</option>
        <option value="Patna">Patna</option>
        <option value="Chandigarh">Chandigarh</option>
        <option value="Bhubaneswar">Bhubaneswar</option>
        <option value="Coimbatore">Coimbatore</option>
        <option value="Thiruvananthapuram">Thiruvananthapuram</option>
        <option value="Visakhapatnam">Visakhapatnam</option>
      </select>

      <select value={industry} onChange={e => setIndustry(e.target.value)}>
        <option value="">All Industries</option>
        <option value="Ed-Tech">Ed-Tech</option>
        <option value="EdTech-Blogs">EdTech-Blogs</option>
        <option value="Education">Education</option>
        <option value="Software">Software</option>
        <option value="Healthcare">Healthcare</option>
        <option value="Finance">Finance</option>
        <option value="Design">Design</option>
        <option value="Cloud Services">Cloud Services</option>
        <option value="Retail">Retail</option>
        <option value="Automotive">Automotive</option>
        <option value="Biotech">Biotech</option>
        <option value="Agriculture">Agriculture</option>
        <option value="Media">Media</option>
      </select>

      <select value={sortOrder} onChange={e => setSortOrder(e.target.value)}>
        <option value="asc">Sort A-Z</option>
        <option value="desc">Sort Z-A</option>
      </select>
    </div>
  );
};

export default Filters;