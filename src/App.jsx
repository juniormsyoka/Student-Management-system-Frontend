import { Routes, Route, BrowserRouter } from 'react-router-dom';
import './App.css';
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

import Layout from './Components/Layout';
import Home from './Components/Home';
import Admin from './Components/Admin';
import Students from './Components/Students';
import Contact from './Components/Contact';
import Accomodation from './Components/Accomodation'
import Dashboards from './Components/Dashboard';
import Courses from './Components/Courses';
import LoginPage from './Components/Login/LoginPage';
import FAQ1 from './Components/Faq/faq1';
import FAQ2 from './Components/Faq/faq2';
import FAQ3 from './Components/Faq/faq3';
import AllCourses from './Components/CoursesOffered/AllCourses';
import DesignCourses from './Components/CoursesOffered/DesignCourses';
import TechnologyCourses from './Components/CoursesOffered/TecnologyCourses';
import BusinessCourses from './Components/CoursesOffered/BusinessCourses';
import PrivacyPolicy from './Components/privacy/PrivacyPolicy';
import TermsAndRegulations from './Components/terms/TermsAndRegulations';
import ProtectedRoute from './Components/ProtectedRoute';


function App() {
  return (
    <BrowserRouter>
      <div className='routes'>
         <ToastContainer />
        <Routes>
          <Route path="/" element={<Layout />}>
            <Route index element={<Home />} />
            
             <Route element={<ProtectedRoute roles={['Instructor']} />}>
              <Route path="Admin" element={<Admin />} />
            </Route>
           <Route element={<ProtectedRoute />}> {/* Wrap protected routes */}
              <Route path="Students" element={<Students />} />
              <Route path="Dashboard" element={<Dashboards />} />
            </Route>
            <Route path="Contact" element={<Contact />} />
            <Route path="Accomodation" element={<Accomodation />} />
            <Route path="Dashboard" element={<Dashboards />} />
            <Route path="Courses" element={<Courses />} />
            <Route path="LoginPage" element={<LoginPage />} />
            <Route path="FAQ1" element={<FAQ1 />} />
            <Route path="FAQ2" element={<FAQ2 />} />
            <Route path="FAQ3" element={<FAQ3 />} />
            <Route path="AllCourses" element={<AllCourses />} />
            <Route path="DesignCourses" element={<DesignCourses />} />
            <Route path="TechnologyCourses" element={<TechnologyCourses />} />
            <Route path="BusinessCourses" element={<BusinessCourses />} />
            <Route path="PrivacyPolicy" element={<PrivacyPolicy />} />
            <Route path="TermsAndRegulations" element={<TermsAndRegulations />} />
          </Route>
        </Routes>
         <ToastContainer />
      </div>
    </BrowserRouter>
  );
}

export default App;
