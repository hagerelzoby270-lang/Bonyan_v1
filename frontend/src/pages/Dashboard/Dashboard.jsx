import { Routes, Route } from "react-router-dom";
import Footer from "../../components/Dashborad/Footer/Footer";
import Navbar from "../../components/Dashborad/Navbar/Navbar";
import Sidebar from "../../components/Dashborad/Sidebar/Sidebar";
import StatusPage from "./StatusPage";
import Users from "./Users";
import Projects from "./Projects";
import TableDashboard from "../../components/ui/TableDashboard/TableDashboard";
import FormDashboard from "../../components/ui/FormDashboard/FormDashboard";
import { Outlet } from "react-router-dom";
import { useState } from "react";
function Dashboard() {
const [isDraft, setIsDraft] = useState(false);

  return (
    <>
      <Navbar adminName="mohamed" />
      <div className="d-flex">
        <Sidebar isDraft={isDraft} />
     
        <main className="flex-grow-1">
          <Routes>
            <Route path="/" element={<StatusPage />} />
            <Route path="/users" element={<Users />} >
            
            {/* frist childen */}
            
<Route index element={<TableDashboard action="add user" title ="Users"/>}/>
            {/* second childern  */}
<Route
                path="add"
                element={
                  <FormDashboard
                    setIsDraft={setIsDraft}
                  />
                }
              />
            </Route>
            <Route path="/projects" element={<Projects />} >
              {/* frist childen */}
            <Route index element={<TableDashboard action="add project" title="Projects"/>}/>
                          {/* second childern  */}
            <Route path="add" element={<FormDashboard  />}/>

              </Route>
          </Routes>
        </main>
      </div>
      <Footer />
    </>
  );
}

export default Dashboard;
