import React, { useEffect, useState } from "react";
import Header from "./components/Header";
import Filters from "./components/Filters";
import CompanyList from "./components/CompanyList";

function App() {
  const [filters, setFilters] = useState({
    search: "",
    industry: "",
    location: "",
  });

  const [companies, setCompanies] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);

    setTimeout(() => {
      import("./data/MOCK_DATA (1).json").then((data) => {
        setCompanies(data.default);
        setLoading(false);
      });
    }, 1500); 
  }, []);

  const filteredCompanies = companies.filter((company) => {
    const matchesSearch = company.name
      .toLowerCase()
      .includes(filters.search.toLowerCase());

    const matchesIndustry = filters.industry
      ? company.industry === filters.industry
      : true;

    const matchesLocation = filters.location
      ? company.location === filters.location
      : true;

    return matchesSearch && matchesIndustry && matchesLocation;
  });

  return (
    <div style={{ background: "#F6F4EE", minHeight: "100vh" }}>
      <Header />

      <div className="container py-4">
        <Filters filters={filters} setFilters={setFilters} loading={loading} />

        {loading ? (
          <div className="d-flex justify-content-center py-5">
            <div className="spinner-border text-primary" role="status"></div>
          </div>
        ) : (
          <CompanyList companies={filteredCompanies} />
        )}
      </div>
    </div>
  );
}

export default App;
