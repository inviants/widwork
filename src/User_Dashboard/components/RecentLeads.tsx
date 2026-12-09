import { ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";
import { leads } from "../data/mockData";

const RecentLeads = () => {

  return (
    <div className="wd-table-card">

      <div className="wd-card-heading">
        <div>
          <h3>Recent Leads</h3>
          <p>Latest leads assigned to you</p>
        </div>

        <Link to="/user-dashboard/leads" className="wd-view-all">
          View All <ArrowUpRight size={16} />
        </Link>
      </div>

      <div className="wd-table-wrapper">
        <table className="wd-table">
          <thead>
            <tr>
              <th>LEAD DETAILS</th>
              <th>CATEGORY</th>
              <th>DATE</th>
              <th>VALUE</th>
              <th>STATUS</th>
            </tr>
          </thead>

          <tbody>
            {leads.slice(0, 5).map((lead) => (
              <tr key={lead.id}>
                <td>
                  <div className="wd-lead-name">
                    <strong>{lead.client}</strong>
                    <span>{lead.id}</span>
                  </div>
                </td>

                <td>{lead.category}</td>
                <td>{lead.date}</td>
                <td>₹{lead.amount.toLocaleString("en-IN")}</td>

                <td>
                  <span className={`wd-status ${lead.status.toLowerCase().replace(" ", "-")}`}>
                    {lead.status}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

    </div>
  );
};

export default RecentLeads;