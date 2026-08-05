import Sidebar from "./Sidebar";
import Navbar from "./Navbar";
import Footer from "./Footer";

function DashboardLayout({ children }) {
  return (
     <div className="d-flex">

       <Sidebar />

       <div
        className="flex-grow-1 d-flex flex-column"
         style={{
           minHeight: "100vh",
         }}
      >

         <Navbar />

        <div className="container-fluid p-4 flex-grow-1">

           {children}

         </div>

         <Footer />

       </div>

     </div>
   );
 }

export default DashboardLayout;