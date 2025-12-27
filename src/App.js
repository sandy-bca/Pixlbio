// import logo from './logo.svg';
// import './App.css';
// import Count from './Components/Count';
// import Crud from './Components/Crud';
// import { BrowserRouter, Routes, Route} from "react-router-dom";
// import Hero from './Components/Hero';
// import ScrollTextSection from './ScrollTextSection';
// import Banner from './Components/Banner';
// import Navbar from './Components/Navbar';

// function App() {
//   return (
//     <>

//       {/* <Count name = "alice"  age="21" /> */}

//       {/* <Count/> */}

//       {/* <Crud/> */}


//       {/* <Hero/> */}

//       <>
//         {/* <Navbar/>


//       < Banner />
//         <Hero/>
//  */}

//         <BrowserRouter>
//           <Banner>
//             <Navbar />

//             <Routes>
//               <Route path="/" element={<Hero />} />

//             </Routes>
//           </Banner>
//         </BrowserRouter>






//       </>




//     </>
//   );
// }

// export default App;



import './App.css';
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Hero from './Components/Hero';
import ScrollTextSection from "./Components/ScrollTextSection";
import AutomationSection from "./Components/AutomationSection";
import FeatureColumns from "./Components/FeatureColumns";
import TrustedBy from "./Components/TrustedBy";
import Certifications from "./Components/Certifications";
import ServicesIntroduction from "./Components/ServicesIntroduction";
import ServicesVisual from "./Components/ServicesVisual";
import ProductCardsStack from "./Components/ProductCardsStack";
import PartnerBenefits from "./Components/PartnerBenefits";
import CallToAction from "./Components/CallToAction";
import Footer from "./Components/Footer";




import PlatformPage from "./Components/PlatformPage";
import PixCellPaintPage from "./Components/PixCellPaintPage";
import PixCellServicesPage from "./Components/PixCellServicesPage";
import AboutUsPage from "./Components/AboutUsPage";
import BookCallPage from "./Components/BookCallPage";

import Banner from './Components/Banner';
import Navbar from './Components/Navbar';

function App() {
  return (
    <BrowserRouter>
      <Navbar />

      <Routes>
        <Route
          path="/"
          element={
            <>
              {/* HERO ONLY */}
              <Banner>
                <Hero />
              </Banner>

              {/* SCROLL CONTENT */}
              <ScrollTextSection />

              {/* AUTOMATION SECTION */}
              <AutomationSection />

              {/* FEATURES SECTION */}
              <FeatureColumns />

              {/* STANDARD LAYOUT WRAPPER */}
              <div>
                <TrustedBy />
                <Certifications />
              </div>

              <ServicesIntroduction />

              <ServicesVisual />

              <ProductCardsStack />

              {/* Combined Dark Section */}
              <div style={{ backgroundColor: '#0b0211', position: 'relative', zIndex: 20 }}>
                <PartnerBenefits />
                <CallToAction />
                <Footer />
              </div>
            </>
          }
        />
        <Route path="/platform" element={<PlatformPage />} />
        <Route path="/pixcellpaint" element={<PixCellPaintPage />} />
        <Route path="/services" element={<PixCellServicesPage />} />
        <Route path="/about" element={<AboutUsPage />} />
        <Route path="/book-call" element={<BookCallPage />} />
      </Routes>
    </BrowserRouter>

  );
}

export default App;
