import { useLocation } from "react-router-dom";
import EditorialPage from "./EditorialPage";
const titles = { "/om-oss": "Om oss", "/cookiepolicy": "Cookiepolicy", "/anvandarvillkor": "Användarvillkor", "/kartor": "Kartor" };
export default function LayoutOther({ children }) {
  const { pathname } = useLocation();
  return <EditorialPage title={titles[pathname] || "Information"} reading={pathname !== "/kartor"}>{children}</EditorialPage>;
}
