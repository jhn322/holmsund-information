import { useEffect } from "react";
import { CategoryPage } from "../layouts/EditorialPage";
import { setDocumentTitle } from "../utils/setDocumentTitle";
export default function ActivityPageMain() {
  useEffect(() => { setDocumentTitle("Aktiviteter"); }, []);
  return <CategoryPage path="/aktiviteter" />;
}
