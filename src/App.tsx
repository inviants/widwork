import './App.css'

import {
  BrowserRouter,
  Routes,
  Route,
  Outlet,
} from 'react-router-dom'

// Website Components
import Careers from './Copmponents/Careers/Careers'
// import CompaniesMarquee from './Copmponents/CompaniesMarquee'
import CTA from './Copmponents/Footer/CTA'
import Footer from './Copmponents/Footer/Footer'
import Hero from './Copmponents/Hero'
import Navbar from './Copmponents/Navbar/Navbar'
import OurServices from './Copmponents/OurServices'
import WhyUs from './Copmponents/WhyUs/WhyUs'

// Pages
import GenerateLead from './Pages/GenerateLead'


// Dashboards
import UserDashboard from './User_Dashboard/UserDashboard'
import AdminDashboard from './Admin_Dashboard/AdminDashboard'
import VendorDashboard from './Vendor_Dashboard/VendorDashboard'

// Authentication
import Login from './login/Login'
import Register from './login/Register'
import VerifyOTP from './login/VerifyOTP'
import ForgotPassword from './login/ForgotPassword'
import ResetPassword from './login/ResetPassword'
import { AuthProvider } from './login/auth.context'
import LeadForm from './Pages/LeadForm'

// Home Page
function Home() {
  return (
    <>
      <Hero />
      {/* <CompaniesMarquee /> */}
      <OurServices />
      <WhyUs />
      <CTA />
    </>
  )
}

// Main Website Layout
function MainLayout() {
  return (
    <>
      <div className="fixed top-0 left-0 w-full z-[1000]">
        <Navbar />
      </div>

      <div className="pt-[76px] md:pt-[88px]">
        <Outlet />
      </div>

      <Footer />
    </>
  )
}

// Authentication Layout
function AuthLayout() {
  return <Outlet />
}

function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <Routes>

          {/* Main Website Routes */}
          <Route element={<MainLayout />}>
            <Route path="/" element={<Home />} />
            <Route path="/careers" element={<Careers />} />
            <Route path="/generatelead" element={<GenerateLead />} />
          </Route>

          {/* Authentication Routes */}
          <Route element={<AuthLayout />}>
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
            <Route path="/verify-otp" element={<VerifyOTP />} />
            <Route path="/forgot-password" element={<ForgotPassword />} />
            <Route path="/reset-password" element={<ResetPassword />} />
            <Route path="/register" element={<Register />} />
            <Route path="/post-lead" element={<LeadForm />} />
          </Route>

          {/* Dashboard Routes */}
          <Route
            path="/user-dashboard/*"
            element={<UserDashboard />}
          />

          <Route
            path="/vendor-dashboard/*"
            element={<VendorDashboard />}
          />

          <Route
            path="/admin-dashboard/*"
            element={<AdminDashboard />}
          />

        </Routes>
      </AuthProvider>
    </BrowserRouter>
  )
}

export default App