import { SideNav, SideNavItems, SideNavLink } from "@carbon/react";
import { useLocation } from "react-router-dom";

function SideNavContainer() {
  const location = useLocation();

  return (
    <>
      <SideNav
        isFixedNav
        expanded={true}
        isChildOfHeader={false}
        aria-label="Side navigation"
      >
        <SideNavItems>
          <SideNavLink href="/documents" isActive={location.pathname === "/documents"}>Documents</SideNavLink>
          <SideNavLink href="/indexes" isActive={location.pathname === "/indexes"}>Indexes</SideNavLink>
          <SideNavLink href="/query-filters" isActive={location.pathname === "/query-filters"}>Query filters</SideNavLink>
        </SideNavItems>
      </SideNav>
    </>
  );
}
export default SideNavContainer;
