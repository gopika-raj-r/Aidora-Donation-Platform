import React from 'react'
import Sidebar from '../common/Sidebar'
import Navbar from '../common/Navbar'
import RecipientDonationPage from '../Tables/Admin/RecipientDonationPage'



function RecipientHome() {
  return (
    <>
      <Sidebar />
      <div className="content admin-content" data-aos="fade-up">
        <Navbar />

        {/* {usertype === 0 ? <Widgets /> : null} Conditionally render Widgets based on usertype  */}
        <div class="container-fluid pt-4 px-4">
          <div class="row g-4">
            <RecipientDonationPage />

            {/* <CategoriesList/> */}
          </div>
        </div>
      </div>
    </>
  )
}

export default RecipientHome