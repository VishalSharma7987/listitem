import React from "react";

function CompanyCard({ company }) {
  return (
    <div className="card bg-dark  shadow mb-3" style={{ borderRadius: "12px", color:"#2B3A30" }}>
      <div className="card-body"  style={{
        backgroundColor: "#DDE5C3",   
        borderRadius: "12px",
      }}>
        <h2 className="card-title fw-bold" style={{color:"#4B7250"}}>{company.name}</h2>

        <p className="mb-1">
          <strong>Industry:</strong> {company.industry}
        </p>

        <p className="mb-1">
          <strong>Location:</strong> {company.location}
        </p>

        <p className="mb-1">
          <strong>Founded:</strong> {company.foundedYear}
        </p>

        <p className="mb-1">
          <strong>Service:</strong> {company.servicesess}
        </p>
      </div>
    </div>
  );
}

export default CompanyCard;
