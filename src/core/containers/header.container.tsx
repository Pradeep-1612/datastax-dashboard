import { Header, HeaderName, SkipToContent } from "@carbon/react";
import "./header.container.css";

function HeaderContainer() {
  return (
    <>
      <Header className="header">
        <SkipToContent />
        <HeaderName prefix="">
          <div className="title">Data on the house <p className="caption">(Datastax dashboard)</p></div>
        </HeaderName>
      </Header>
    </>
  );
}
export default HeaderContainer;
