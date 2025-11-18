import React, { useState } from "react";
import CompanyCard from "./CompanyCard";

function CompanyList({ companies }) {
 
  const [currentPage, setCurrentPage] = useState(1);
  const companiesPerPage = 4;

  const indexOfLastCompany = currentPage * companiesPerPage;
  const indexOfFirstCompany = indexOfLastCompany - companiesPerPage;


  const currentCompanies = companies.slice(
    indexOfFirstCompany,
    indexOfLastCompany
  );

  // Calculate total pages
  const totalPages = Math.ceil(companies.length / companiesPerPage);


  const goNext = () => {
    if (currentPage < totalPages) setCurrentPage(currentPage + 1);
  };

  const goPrev = () => {
    if (currentPage > 1) setCurrentPage(currentPage - 1);
  };


  if (companies.length === 0) {
    return (
      <p className="text-center text-muted mt-4">No companies found.</p>
    );
  }

  return (
    <div>
     
      <div className="row g-4">
        {currentCompanies.map((company) => (
          <div className="col-md-6" key={company.id}>
            <CompanyCard company={company} />
          </div>
        ))}
      </div>

      <div className="d-flex justify-content-center mt-4 gap-3">
        <button
          className="btn "style={{ backgroundColor: "#DDE5C3" }}
          onClick={goPrev}
          disabled={currentPage === 1}
        >
          ⬅ Previous
        </button>

        <span className="fw-bold align-self-center">
          Page {currentPage} of {totalPages}
        </span>

        <button
          className="btn "style={{ backgroundColor: "#DDE5C3" }}
          onClick={goNext}
          disabled={currentPage === totalPages}
        >
          Next ➡
        </button>
      </div>
    </div>
  );
}

export default CompanyList;
