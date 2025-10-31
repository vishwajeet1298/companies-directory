
import React from 'react';
import './CompanyCard.css';

const CompanyCard = ({ company }) => (
  <div className="card">
    <h3>{company.name}</h3>
    <p><strong>Location:</strong> {company.location}</p>
    <p><strong>Industry:</strong> {company.industry}</p>
  </div>
);

export default CompanyCard;
