import { Outlet, NavLink } from "react-router-dom";

export default function Layout() {
  return (
    <div>
      {/* Always visible */}
      <header style={{ display: "flex", gap: 12, padding: 12 }}>
        <NavLink to="/">Explorer</NavLink>
        <NavLink to="/units">Units</NavLink>
        <NavLink to="/items">Items</NavLink>
        <NavLink to="/traits">Traits</NavLink>
        <NavLink to="/information">Information</NavLink>
      </header>

      {/* Page content renders here */}
      <main style={{ padding: 12 }}>
        <Outlet />
      </main>
    </div>
  );
}