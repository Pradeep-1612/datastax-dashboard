import { Route, Routes } from "react-router-dom";
import DocumentsBaseContainer from "./documents/containers/documents-base.container";
import IndexesBaseContainer from "./indexes/containers/indexes-base.container";
import QueryFiltersBaseContainer from "./query-filters/containers/query-filters-base.container";

function RoutesConfiguration() {
  return (
    <Routes>
      <Route path="/documents" element={<DocumentsBaseContainer />}></Route>
      <Route path="/indexes" element={<IndexesBaseContainer />}></Route>
      <Route path="/query-filters" element={<QueryFiltersBaseContainer />}></Route>
    </Routes>
  );
}

export default RoutesConfiguration;
