import {usePublicConfig} from "./lib/publicConfig";
// // // import { useState } from "react";
// // // import { BrowserRouter, useLocation, useNavigate } from "react-router-dom";
// // // import Navbar from "./components/Navbar";
// // // import HomePage from "./pages/HomePage";
// // // import AboutPage from "./pages/AboutPage";
// // // import SolutionsPage from "./pages/SolutionsPage";
// // // import AIModulesPage from "./pages/AIModulesPage";
// // // import RefundPolicyPage from "./pages/RefundPolicyPage";
// // // import PrivacyPolicyPage from "./pages/PrivacyPolicyPage";
// // // import TermsConditionsPage from "./pages/TermsConditionsPage";
// // // import PricingPage from "./pages/PricingPage";
// // // import ResourcesPage from "./pages/ResourcesPage";
// // // import ContactPage from "./pages/ContactPage";
// // // import HelpCenterPage from "./pages/HelpCenterPage";
// // // import ComingSoonPage from "./pages/ComingSoonPage";
// // // import AuthPage from "./pages/AuthPage";
// // // import VerifyEmailPage from "./pages/VerifyEmailPage";
// // // import BrandLoadingScreen from "./components/BrandLoadingScreen";
// // // import AccountProfile from "./components/AccountProfile";
// // // import ProtectedDashboard from "./components/ProtectedDashboard";

// // // // Original dashboard implementations from the supplied asd-frontend 2 project.
// // // import B2BDashboard from "./cargomateDashboard/pages/b2bDashboard/B2BDashboard.jsx";
// // // import UserDashboard from "./cargomateDashboard/pages/userDashboard/UserDashboard.jsx";
// // // import AdminDashboard from "./cargomateDashboard/pages/admin/AdminDashboard.jsx";
// // // import "./cargomateDashboard/dashboard-global.css";

// // // const builtPages = {
// // //   Home: HomePage,
// // //   About: AboutPage,
// // //   Solution: SolutionsPage,
// // //   "AI Module": AIModulesPage,
// // //   Pricing: PricingPage,
// // //   Resources: ResourcesPage,
// // //   "Contact Us": ContactPage,
// // //   "Refund Policy": RefundPolicyPage,
// // //   "Privacy Policy": PrivacyPolicyPage,
// // //   "Terms & Conditions": TermsConditionsPage,
// // //   "Help Center": HelpCenterPage,
// // // };

// // // function AppContent() {
//   const site=usePublicConfig();
// // //   const [activePage, setActivePage] = useState("Home");
// // //   const location = useLocation();
// // //   const navigate = useNavigate();
// // //   const normalizedPath = location.pathname.replace(/\/+$/, "").toLowerCase() || "/";

// // //   if (["/user-profile","/b2b-profile","/admin-profile"].includes(normalizedPath)) {const role=normalizedPath.split("/")[1].split("-")[0];return <ProtectedDashboard role={role}>{role==="b2b"?<B2BDashboard profileMode />:role==="admin"?<AdminDashboard profileMode />:<UserDashboard profileMode />}</ProtectedDashboard>;}
// // //   if (normalizedPath === "/verify-email") return <VerifyEmailPage />;
// // //   if (normalizedPath === "/login" || normalizedPath === "/admin-login" || normalizedPath === "/signup") return <AuthPage />;
// // //    if (normalizedPath === "/b2b-dashboard") return <ProtectedDashboard role="b2b"><B2BDashboard /></ProtectedDashboard>;
// // //   if (normalizedPath === "/user-dashboard") return <ProtectedDashboard role="user"><UserDashboard /></ProtectedDashboard>;
// // //   if (normalizedPath === "/admin-dashboard") return <ProtectedDashboard role="admin"><AdminDashboard /></ProtectedDashboard>;

// // //   const legalPages = {
//   //   "/refund-policy": RefundPolicyPage,
//   //   "/privacy-policy": PrivacyPolicyPage,
//   //   "/terms-and-conditions": TermsConditionsPage,
//   //   "/terms-of-service": TermsConditionsPage,
//   // };
//   // const LegalPage = legalPages[normalizedPath];
//   // if (LegalPage) return <LegalPage onNavigate={(page) => navigate(page === "Contact Us" ? "/contactpage" : "/")} />;

//   // const handleNavigate = (page) => {
// // //     setActivePage(page);
// // //     if (location.pathname !== "/") navigate("/");
// // //   };
// // // if (normalizedPath === "/contactpage") {
// // //   return (
// // //     <>
// // //       <Navbar
// // //         activePage="Contact Us"
// // //         onNavigate={handleNavigate}
// // //         onLoginClick={() => navigate("/login")}
// // //         onSignupClick={() => navigate("/signup")}
// // //       />
// // //       <ContactPage onNavigate={handleNavigate} />
// // //     </>
// // //   );
// // // }
// // //   const handleLoginClick = () => navigate("/login");
// // //   const handleSignupClick = () => navigate("/signup");

// // //   const PageComponent = builtPages[activePage];

// // //   return (
// // //     <div>
// // //       <Navbar
// // //         activePage={activePage}
// // //         onNavigate={handleNavigate}
// // //         onLoginClick={handleLoginClick}
// // //         onSignupClick={handleSignupClick}
// // //       />
// // //       {PageComponent ? (
// // //         <PageComponent onNavigate={handleNavigate} />
// // //       ) : (
// // //         <ComingSoonPage title={activePage} />
// // //       )}
// // //     </div>
// // //   );
// // // }

// // // export default function App() {
// // //   return (
// // //     <BrowserRouter>
// // //       <BrandLoadingScreen><AppContent /></BrandLoadingScreen>
// // //     </BrowserRouter>
// // //   );
// // // }




// // import { useState } from "react";
// // import { BrowserRouter, useLocation, useNavigate } from "react-router-dom";
// // import Navbar from "./components/Navbar";
// // import HomePage from "./pages/HomePage";
// // import AboutPage from "./pages/AboutPage";
// // import SolutionsPage from "./pages/SolutionsPage";
// // import AIModulesPage from "./pages/AIModulesPage";
// // import RefundPolicyPage from "./pages/RefundPolicyPage";
// // import PrivacyPolicyPage from "./pages/PrivacyPolicyPage";
// // import TermsConditionsPage from "./pages/TermsConditionsPage";
// // import PricingPage from "./pages/PricingPage";
// // import ResourcesPage from "./pages/ResourcesPage";
// // import ContactPage from "./pages/ContactPage";
// // import HelpCenterPage from "./pages/HelpCenterPage";
// // import ComingSoonPage from "./pages/ComingSoonPage";
// // import AuthPage from "./pages/AuthPage";
// // import VerifyEmailPage from "./pages/VerifyEmailPage";
// // import BrandLoadingScreen from "./components/BrandLoadingScreen";
// // import AccountProfile from "./components/AccountProfile";
// // import ProtectedDashboard from "./components/ProtectedDashboard";

// // // Original dashboard implementations from the supplied asd-frontend 2 project.
// // import B2BDashboard from "./cargomateDashboard/pages/b2bDashboard/B2BDashboard.jsx";
// // import UserDashboard from "./cargomateDashboard/pages/userDashboard/UserDashboard.jsx";
// // import AdminDashboard from "./cargomateDashboard/pages/admin/AdminDashboard.jsx";
// // import "./cargomateDashboard/dashboard-global.css";

// // const builtPages = {
// //   Home: HomePage,
// //   About: AboutPage,
// //   Solution: SolutionsPage,
// //   "AI Module": AIModulesPage,
// //   Pricing: PricingPage,
// //   Resources: ResourcesPage,
// //   "Contact Us": ContactPage,
// //   "Refund Policy": RefundPolicyPage,
// //   "Privacy Policy": PrivacyPolicyPage,
// //   "Terms & Conditions": TermsConditionsPage,
// //   "Help Center": HelpCenterPage,
// // };

// // function AppContent() {
//   const site=usePublicConfig();
// //   const [activePage, setActivePage] = useState("Home");
// //   const location = useLocation();
// //   const navigate = useNavigate();
// //   const normalizedPath = location.pathname.replace(/\/+$/, "").toLowerCase() || "/";

// //   if (["/user-profile","/b2b-profile","/admin-profile"].includes(normalizedPath)) {const role=normalizedPath.split("/")[1].split("-")[0];return <ProtectedDashboard role={role}>{role==="b2b"?<AccountProfile />:role==="admin"?<AdminDashboard profileMode />:<UserDashboard profileMode />}</ProtectedDashboard>;}
// //   if (normalizedPath === "/verify-email") return <VerifyEmailPage />;
// //   if (normalizedPath === "/login" || normalizedPath === "/admin-login" || normalizedPath === "/signup") return <AuthPage />;
// //    if (normalizedPath === "/b2b-dashboard") return <ProtectedDashboard role="b2b"><B2BDashboard /></ProtectedDashboard>;
// //   if (normalizedPath === "/user-dashboard") return <ProtectedDashboard role="user"><UserDashboard /></ProtectedDashboard>;
// //   if (normalizedPath === "/admin-dashboard") return <ProtectedDashboard role="admin"><AdminDashboard /></ProtectedDashboard>;

// //   const handleNavigate = (page) => {
// //     setActivePage(page);
// //     if (location.pathname !== "/") navigate("/");
// //   };
// // if (normalizedPath === "/contactpage") {
// //   return (
// //     <>
// //       <Navbar
// //         activePage="Contact Us"
// //         onNavigate={handleNavigate}
// //         onLoginClick={() => navigate("/login")}
// //         onSignupClick={() => navigate("/signup")}
// //       />
// //       <ContactPage onNavigate={handleNavigate} />
// //     </>
// //   );
// // }
// //   const handleLoginClick = () => navigate("/login");
// //   const handleSignupClick = () => navigate("/signup");

// //   const PageComponent = builtPages[activePage];

// //   return (
// //     <div>
// //       <Navbar
// //         activePage={activePage}
// //         onNavigate={handleNavigate}
// //         onLoginClick={handleLoginClick}
// //         onSignupClick={handleSignupClick}
// //       />
// //       {PageComponent ? (
// //         <PageComponent onNavigate={handleNavigate} />
// //       ) : (
// //         <ComingSoonPage title={activePage} />
// //       )}
// //     </div>
// //   );
// // }

// // export default function App() {
// //   return (
// //     <BrowserRouter>
// //       <BrandLoadingScreen><AppContent /></BrandLoadingScreen>
// //     </BrowserRouter>
// //   );
// // }




// import { useState } from "react";
// import { BrowserRouter, useLocation, useNavigate } from "react-router-dom";
// import Navbar from "./components/Navbar";
// import HomePage from "./pages/HomePage";
// import AboutPage from "./pages/AboutPage";
// import SolutionsPage from "./pages/SolutionsPage";
// import AIModulesPage from "./pages/AIModulesPage";
// import RefundPolicyPage from "./pages/RefundPolicyPage";
// import PrivacyPolicyPage from "./pages/PrivacyPolicyPage";
// import TermsConditionsPage from "./pages/TermsConditionsPage";
// import PricingPage from "./pages/PricingPage";
// import ResourcesPage from "./pages/ResourcesPage";
// import ContactPage from "./pages/ContactPage";
// import HelpCenterPage from "./pages/HelpCenterPage";
// import ComingSoonPage from "./pages/ComingSoonPage";
// import AuthPage from "./pages/AuthPage";
// import VerifyEmailPage from "./pages/VerifyEmailPage";
// import BrandLoadingScreen from "./components/BrandLoadingScreen";
// import AccountProfile from "./components/AccountProfile";
// import ProtectedDashboard from "./components/ProtectedDashboard";

// // Original dashboard implementations from the supplied asd-frontend 2 project.
// import B2BDashboard from "./cargomateDashboard/pages/b2bDashboard/B2BDashboard.jsx";
// import UserDashboard from "./cargomateDashboard/pages/userDashboard/UserDashboard.jsx";
// import AdminDashboard from "./cargomateDashboard/pages/admin/AdminDashboard.jsx";
// import "./cargomateDashboard/dashboard-global.css";

// const builtPages = {
//   Home: HomePage,
//   About: AboutPage,
//   Solution: SolutionsPage,
//   "AI Module": AIModulesPage,
//   Pricing: PricingPage,
//   Resources: ResourcesPage,
//   "Contact Us": ContactPage,
//   "Refund Policy": RefundPolicyPage,
//   "Privacy Policy": PrivacyPolicyPage,
//   "Terms & Conditions": TermsConditionsPage,
//   "Help Center": HelpCenterPage,
// };

// function AppContent() {
//   const site=usePublicConfig();
//   const [activePage, setActivePage] = useState("Home");
//   const location = useLocation();
//   const navigate = useNavigate();
//   const normalizedPath = location.pathname.replace(/\/+$/, "").toLowerCase() || "/";
//   // Render the existing website policy pages for direct URL visits and dashboard footer links.
//   const policyRoutes = {
//     "/refund-policy": RefundPolicyPage,
//     "/privacy-policy": PrivacyPolicyPage,
//     "/terms-and-conditions": TermsConditionsPage,
//     "/terms-of-service": TermsConditionsPage,
//   };
//   if (site.maintenanceMode === true && !["/admin-login","/admin-dashboard","/admin-profile"].includes(normalizedPath)) return <main className="min-h-screen grid place-items-center bg-slate-50 p-8"><div className="text-center"><h1 className="text-2xl font-semibold">{site.companyName} is under maintenance</h1><p className="mt-3 text-slate-600">Please try again later.</p><a href="/admin-login" className="mt-5 inline-block text-sm text-teal-700 underline">Administrator sign in</a></div></main>;
//   const PolicyComponent = policyRoutes[normalizedPath];
//   if (PolicyComponent) {
//     return <PolicyComponent onNavigate={(page) => {
//       setActivePage(page);
//       navigate("/");
//     }} />;
//   }


//   if (["/user-profile","/b2b-profile","/admin-profile"].includes(normalizedPath)) {const role=normalizedPath.split("/")[1].split("-")[0];return <ProtectedDashboard role={role}>{role==="b2b"?<AccountProfile />:role==="admin"?<AdminDashboard profileMode />:<UserDashboard profileMode />}</ProtectedDashboard>;}
//   if (normalizedPath === "/verify-email") return <VerifyEmailPage />;
//   if (normalizedPath === "/login" || normalizedPath === "/admin-login" || normalizedPath === "/signup") return <AuthPage />;
//    if (normalizedPath === "/b2b-dashboard") return <ProtectedDashboard role="b2b"><B2BDashboard /></ProtectedDashboard>;
//   if (normalizedPath === "/user-dashboard") return <ProtectedDashboard role="user"><UserDashboard /></ProtectedDashboard>;
//   if (normalizedPath === "/admin-dashboard") return <ProtectedDashboard role="admin"><AdminDashboard /></ProtectedDashboard>;

//   const handleNavigate = (page) => {
//     setActivePage(page);
//     if (location.pathname !== "/") navigate("/");
//   };
// if (normalizedPath === "/contactpage") {
//   return (
//     <>
//       <Navbar
//         activePage="Contact Us"
//         onNavigate={handleNavigate}
//         onLoginClick={() => navigate("/login")}
//         onSignupClick={() => navigate("/signup")}
//       />
//       <ContactPage onNavigate={handleNavigate} />
//     </>
//   );
// }
//   const handleLoginClick = () => navigate("/login");
//   const handleSignupClick = () => navigate("/signup");

//   const PageComponent = builtPages[activePage];

//   return (
//     <div>
//       <Navbar
//         activePage={activePage}
//         onNavigate={handleNavigate}
//         onLoginClick={handleLoginClick}
//         onSignupClick={handleSignupClick}
//       />
//       {PageComponent ? (
//         <PageComponent onNavigate={handleNavigate} />
//       ) : (
//         <ComingSoonPage title={activePage} />
//       )}
//     </div>
//   );
// }

// export default function App() {
//   return (
//     <BrowserRouter>
//       <BrandLoadingScreen><AppContent /></BrandLoadingScreen>
//     </BrowserRouter>
//   );
// }




import { useEffect } from "react";
import { seoPages } from "./lib/seoPages";
import { BrowserRouter, useLocation, useNavigate } from "react-router-dom";
import Navbar from "./components/Navbar";
import HomePage from "./pages/HomePage";
import AboutPage from "./pages/AboutPage";
import SolutionsPage from "./pages/SolutionsPage";
import AIModulesPage from "./pages/AIModulesPage";
import RefundPolicyPage from "./pages/RefundPolicyPage";
import PrivacyPolicyPage from "./pages/PrivacyPolicyPage";
import TermsConditionsPage from "./pages/TermsConditionsPage";
import PricingPage from "./pages/PricingPage";
import ResourcesPage from "./pages/ResourcesPage";
import ContactPage from "./pages/ContactPage";
import HelpCenterPage from "./pages/HelpCenterPage";
import ComingSoonPage from "./pages/ComingSoonPage";
import AuthPage from "./pages/AuthPage";
import VerifyEmailPage from "./pages/VerifyEmailPage";
import BrandLoadingScreen from "./components/BrandLoadingScreen";
import AccountProfile from "./components/AccountProfile";
import ProtectedDashboard from "./components/ProtectedDashboard";

// Original dashboard implementations from the supplied asd-frontend 2 project.
import B2BDashboard from "./cargomateDashboard/pages/b2bDashboard/B2BDashboard.jsx";
import UserDashboard from "./cargomateDashboard/pages/userDashboard/UserDashboard.jsx";
import AdminDashboard from "./cargomateDashboard/pages/admin/AdminDashboard.jsx";
import "./cargomateDashboard/dashboard-global.css";

const builtPages = {
  Home: HomePage,
  About: AboutPage,
  Solution: SolutionsPage,
  "AI Module": AIModulesPage,
  Pricing: PricingPage,
  Resources: ResourcesPage,
  "Contact Us": ContactPage,
  "Refund Policy": RefundPolicyPage,
  "Privacy Policy": PrivacyPolicyPage,
  "Terms & Conditions": TermsConditionsPage,
  "Help Center": HelpCenterPage,
};

function AppContent() {
  const site=usePublicConfig();
  const location = useLocation();
  const navigate = useNavigate();
  const normalizedPath = location.pathname.replace(/\/+$/, "").toLowerCase() || "/";
  const activePage = Object.keys(seoPages).find(key => seoPages[key].path === normalizedPath) || (normalizedPath === "/terms-of-service" ? "Terms & Conditions" : "Home");
  const publicPage = Object.values(seoPages).find(page => page.path === normalizedPath) || (normalizedPath === "/terms-of-service" ? seoPages["Terms & Conditions"] : null);
  useEffect(() => {
    const title = site.websiteTitle && site.websiteTitle !== "ASD CargoMate" ? `${site.websiteTitle}${normalizedPath === "/" ? "" : " | " + (publicPage?.title || "Account")}` : (publicPage?.title || "ASD CargoMate | Account");
    const description = (normalizedPath === "/" && site.description) || publicPage?.description || "ASD CargoMate account portal.";
    document.title = title;
    const meta = (key, value, attr = "name") => {
      let el = document.head.querySelector(`meta[${attr}="${key}"]`);
      if (!el) { el = document.createElement("meta"); el.setAttribute(attr,key); document.head.appendChild(el); }
      el.content = value;
    };
    meta("description",description); meta("robots",publicPage ? "index,follow" : "noindex,nofollow");
    meta("og:title",title,"property"); meta("og:description",description,"property");
    meta("og:url", "https://asdcargomate.com" + (publicPage?.path || normalizedPath),"property");
    meta("twitter:title",title); meta("twitter:description",description);
    let canonical = document.head.querySelector('link[rel="canonical"]');
    if (publicPage) { if (!canonical) {canonical=document.createElement("link");canonical.rel="canonical";document.head.appendChild(canonical);} canonical.href="https://asdcargomate.com"+publicPage.path; } else canonical?.remove();
  }, [normalizedPath, publicPage, site.websiteTitle, site.description]);
  const handleNavigate = (page) => navigate(seoPages[page]?.path || "/");
  // Render the existing website policy pages for direct URL visits and dashboard footer links.
  const policyRoutes = {
    "/refund-policy": RefundPolicyPage,
    "/privacy-policy": PrivacyPolicyPage,
    "/terms-and-conditions": TermsConditionsPage,
    "/terms-of-service": TermsConditionsPage,
  };
  if (site.maintenanceMode === true && !["/admin-login","/admin-dashboard","/admin-profile"].includes(normalizedPath)) return <main className="min-h-screen grid place-items-center bg-slate-50 p-8"><div className="text-center"><h1 className="text-2xl font-semibold">{site.companyName} is under maintenance</h1><p className="mt-3 text-slate-600">Please try again later.</p><a href="/admin-login" className="mt-5 inline-block text-sm text-teal-700 underline">Administrator sign in</a></div></main>;
  const PolicyComponent = policyRoutes[normalizedPath];
  if (PolicyComponent) {
    return <PolicyComponent onNavigate={(page) => {
      handleNavigate(page);
    }} />;
  }


  if (["/user-profile","/b2b-profile","/admin-profile"].includes(normalizedPath)) {const role=normalizedPath.split("/")[1].split("-")[0];return <ProtectedDashboard role={role}>{role==="b2b"?<B2BDashboard profileMode />:role==="admin"?<AdminDashboard profileMode />:<UserDashboard profileMode />}</ProtectedDashboard>;}
  if (normalizedPath === "/verify-email") return <VerifyEmailPage />;
  if (normalizedPath === "/login" || normalizedPath === "/admin-login" || normalizedPath === "/signup") return <AuthPage />;
   if (normalizedPath === "/b2b-dashboard") return <ProtectedDashboard role="b2b"><B2BDashboard /></ProtectedDashboard>;
  if (normalizedPath === "/user-dashboard") return <ProtectedDashboard role="user"><UserDashboard /></ProtectedDashboard>;
  if (normalizedPath === "/admin-dashboard") return <ProtectedDashboard role="admin"><AdminDashboard /></ProtectedDashboard>;


if (normalizedPath === "/contactpage") {
  return (
    <>
      <Navbar
        activePage="Contact Us"
        onNavigate={handleNavigate}
        onLoginClick={() => navigate("/login")}
        onSignupClick={() => navigate("/signup")}
      />
      <ContactPage onNavigate={handleNavigate} />
    </>
  );
}
  const handleLoginClick = () => navigate("/login");
  const handleSignupClick = () => navigate("/signup");

  const PageComponent = builtPages[activePage];

  return (
    <div>
      <Navbar
        activePage={activePage}
        onNavigate={handleNavigate}
        onLoginClick={handleLoginClick}
        onSignupClick={handleSignupClick}
      />
      {PageComponent ? (
        <PageComponent onNavigate={handleNavigate} />
      ) : (
        <ComingSoonPage title={activePage} />
      )}
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <BrandLoadingScreen><AppContent /></BrandLoadingScreen>
    </BrowserRouter>
  );
}
  