import React, { useEffect, useState } from 'react';
import './App.css';
import CompanyCard from './components/CompanyCard';
import Filters from './components/Filters';
import companiesData from './data/companies.json';

function App() {
  const [companies, setCompanies] = useState([]);
  const [filtered, setFiltered] = useState([]);
  const [visibleCount, setVisibleCount] = useState(6);
  const [search, setSearch] = useState('');
  const [location, setLocation] = useState('');
  const [industry, setIndustry] = useState('');
  const [sortOrder, setSortOrder] = useState('asc');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    try {
      setCompanies(companiesData);
      setFiltered(companiesData);
      setLoading(false);
    } catch (err) {
      setError('Failed to load company data.');
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      if (
        window.innerHeight + document.documentElement.scrollTop + 100 >=
        document.documentElement.offsetHeight
      ) {
        setVisibleCount(prev => Math.min(prev + 3, filtered.length));
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, [filtered]);

  
  useEffect(() => {
    let result = companies.filter(c =>
      c.name.toLowerCase().includes(search.toLowerCase()) &&
      (location ? c.location === location : true) &&
      (industry ? c.industry === industry : true)
    );

    result.sort((a, b) =>
      sortOrder === 'asc'
        ? a.name.localeCompare(b.name)
        : b.name.localeCompare(a.name)
    );

    setFiltered(result);
    setVisibleCount(6); 
  }, [search, location, industry, sortOrder, companies]);

  const visibleCompanies = filtered.slice(0, visibleCount);

  return (
    <div className="App">
      <h1>Companies Directory</h1>
      <Filters
        search={search}
        setSearch={setSearch}
        location={location}
        setLocation={setLocation}
        industry={industry}
        setIndustry={setIndustry}
        sortOrder={sortOrder}
        setSortOrder={setSortOrder}
      />

      {loading ? (
        <p className="loading">Loading companies...</p>
      ) : error ? (
        <p className="error">{error}</p>
      ) : (
        <>
          <div className="card-grid">
            {visibleCompanies.length > 0 ? (
              visibleCompanies.map(company => (
                <CompanyCard key={company.id} company={company} />
              ))
            ) : (
              <p className="no-results">No companies found matching your search.</p>
            )}
          </div>

          {visibleCompanies.length < filtered.length && (
            <p className="loading">Loading more companies...</p>
          )}
        </>
      )}
    </div>
  );
}

export default App;