import {
  LayoutDashboard,
  Users,
  History,
  Brain,
} from "lucide-react";

import { NavLink } from "react-router-dom";

function Sidebar() {
  return (
    <aside className="sidebar">
      <h2>
        <Brain size={24} /> ChurnAI
      </h2>

      <nav>
        <NavLink to="/" end>
          <LayoutDashboard size={18} />
          Dashboard
        </NavLink>

        <NavLink to="/predict">
          <Users size={18} />
          Predict Churn
        </NavLink>

        <NavLink to="/history">
          <History size={18} />
          Prediction History
        </NavLink>
      </nav>
    </aside>
  );
}

export default Sidebar;