//  import React from 'react'
// import Navbar from './navigation/Navbar'
// import Landingpage from './component/Landingpage'
// import Browse from './component/Browse'
 
// import Began from './component/Began'
// import Moreinfo from './component/About/Infoabout'
// import Citys from './component/Citys'
// import Bottom from './navigation/Bottom'
// import Text from './component/Text'
// import Infolayout from './component/About/Infoabout'
// import Infoabout from './component/About/Infoabout'
 



//  const App = () => {
//    return (
//      <div className='w-full relative'>
//       <Navbar/>
      
//       <Landingpage/>
//       <Text/>
//        <Began/>
//       <Browse/> ////
//       <Citys/>
//       ////
//       <Moreinfo/> 
//       <Infolayout/>
//       <Infoabout/>
//       <Bottom/>
//      </div>
//    )
//  }
 
//  export default App



import React from 'react'
import { Routes, Route } from 'react-router-dom'

import Navbar from './navigation/Navbar'
import Bottom from './navigation/Bottom'

import Landingpage from './component/Landingpage'
import Text from './component/Text'
import Began from './component/Began'
import Browse from './component/Browse'
import Citys from './component/Citys'
import Infoabout from './component/About/Infoabout'

const App = () => {
  return (
    <div className='w-full relative'>

      {/* NAVBAR */}
      <Navbar />

      {/* PAGE CONTENT */}
      <div className=''>
        <Routes>

          {/* HOME PAGE → sab kuchh yahin dikhega */}
          <Route
            path="/"
            element={
              <>
                <Landingpage />
                <Text />
                <Began />
                <Browse />
                <Citys />
              </>
            }
          />

          {/* ALAG-ALAG PAGES */}
          <Route path="/text" element={<Text />} />
          <Route path="/began" element={<Began />} />
          <Route path="/browse" element={<Browse />} />
          <Route path="/citys" element={<Citys />} />
          <Route path="/infoabout" element={<Infoabout />} />

          {/* EXTRA NAV LINKS (future ready) */}
          <Route path="/project" element={<Began />} />
          <Route path="/contact" element={<h1 className="">Contact Page</h1>} />
          {/* <Route path="/boutique" element={<h1 className="p-10">Boutique Page</h1>} /> */}
          <Route path="/profile" element={<h1 className="">Profile Page</h1>} />

        </Routes>
      </div>

      {/* FOOTER */}
      <Bottom />
    </div>
  )
}

export default App
