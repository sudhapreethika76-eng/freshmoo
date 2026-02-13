import React from 'react';
import { Link } from 'react-router-dom';

import icon from '../assets/images/icon.avif';

import image1 from '../assets/images/pimg1.jpg';
import image2 from '../assets/images/pimg2.avif';
import image3 from '../assets/images/pimg2.jpg';
import image4 from '../assets/images/pimg4.jpg';
import image5 from '../assets/images/pimg5.avif';
import image6 from '../assets/images/pimg6.avif';


import image7 from '../assets/images/oimg1.jpg';
import image8 from '../assets/images/oimg2.avif';
import image9 from '../assets/images/oimg3.jpg';
import image10 from '../assets/images/oimg4.jpg';
import image11 from '../assets/images/oimg5.avif';
import image12 from '../assets/images/oimg6.avif';

import image13 from '../assets/images/simg1.avif';
import image14 from '../assets/images/simg2.avif';
import image15 from '../assets/images/simg5.avif';
import image16 from '../assets/images/simg3.jpg';


import '../assets/style/style.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min';

function Products() {
  return (
    <>
    
      <nav
        className="navbar navbar-expand-lg px-4 shadow-sm"
        style={{ backgroundColor: 'blue' }}
      >
        <div className="container-fluid">
          <Link className="navbar-brand text-white fw-bold d-flex align-items-center" to="/">
            <img
              src={icon}
              alt="logo"
              className="img-fluid me-2"
              style={{ width: '45px', height: '45px', borderRadius: '10px' }}
            />
            FRESHMOO
          </Link>

          <button
            className="navbar-toggler bg-white"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#mainNavbar"
          >
            <span className="navbar-toggler-icon"></span>
          </button>

          <div className="collapse navbar-collapse justify-content-end" id="mainNavbar">
            <ul className="navbar-nav">
              <li className="nav-item mx-1">
                <Link to="/" className="nav-link text-white">Home</Link>
              </li>
              <li className="nav-item mx-1">
                <Link to="/products" className="nav-link text-white"> Fresh Products</Link>
              </li>
              <li className="nav-item mx-1">
                <Link to="/about" className="nav-link text-white">Our farm</Link>
              </li>

                  <li className="nav-item mx-1">
                          <Link to="/login" className="nav-link text-white">Farm Sweets</Link>
                        </li>
              <li className="nav-item mx-1">
                          <Link to="/Blog" className="nav-link text-white">Blogs</Link>
                        </li>
              
              
            
          
        

      

      {/* Search Bar */}
        <li className="nav-item mx-2 mb-3 px-2">
          <form className="d-flex" role="search">
            <input
              className="form-control"
              type="search"
              placeholder="Search..."
              aria-label="Search"
            />
           
          </form>
        </li>

        
        {/* Login Button */}
        <li className="nav-item mx-2">
                  <Link
                    to="/Sub"
                    className="btn btn-primary fw-bold  px-3 py-1 d-flex align-items-center"
                  >
                    Login
                  </Link>
         
          </li>
          </ul>
    </div>

  </div>
</nav>
      
      
      
          


<section className="container my-5">
    <h2 className="text-center mb-4">Fresh from Farm Made Daily” </h2>





    <div className="row g-4">

        <div className="col-6 col-md-4 col-lg-3">
            <img src={image1} class="img-fluid" alt=""/>
            <h6 className="mt-2 text-center">Fresh Cow Milk</h6>
        </div>

        <div className="col-6 col-md-4 col-lg-3">
            <img src={image2} class="img-fluid" alt=""/>
            <h6 className="mt-2 text-center">Fresh Paneer</h6>
        </div>

        <div className="col-6 col-md-4 col-lg-3">
            <img src={image3} class="img-fluid" alt=""/>
            <h6 className="mt-2 text-center">Hand Churned Butter</h6>
        </div>

        <div className="col-6 col-md-4 col-lg-3">
            <img src={image4} class="img-fluid" alt=""/>
            <h6 className="mt-2 text-center">Fresh Cream</h6>
        </div>

        <div className="col-6 col-md-4 col-lg-3">
            <img src={image5} class="img-fluid" alt=""/>
            <h6 className="mt-2 text-center">Buttermilk</h6>
        </div>

        <div className="col-6 col-md-4 col-lg-3">
            <img src={image6} class="img-fluid" alt=""/>
            <h6 className="mt-2 text-center">Clay Pot Curd</h6>
        </div>

    </div>
</section>




      <section className="py-4">
  <div className="container">
<h2 className="text-center mb-4">“Packed & Ready to Order”</h2>
    <h3 className="text-center mb-4 ">
      Our <span className="text-primary">Products</span>
    </h3>

    <div className="row g-4">

      
      <div className="col-6 col-lg-3 text-center">
        <div className="p-3 border rounded">
          <img src={image7} className="img-fluid mb-2" alt="Mobile" />
          <h6 className="mb-1">MILK</h6>
          <p className="text-muted small">(1L) ₹60</p>
          <button className="btn btn-sm btn-primary">ORDER NOW</button>
        </div>
      </div>

      
      <div className="col-6 col-lg-3 text-center">
        <div className="p-3 border rounded">
          <img src={image8} className="img-fluid mb-2" alt="Watch" />
          <h6 className="mb-1">BADAM MILK</h6>
          <p className="text-muted small">₹40</p>
          <button className="btn btn-sm btn-primary">ORDER NOW</button>
        </div>
      </div>

      
      <div className="col-6 col-lg-3 text-center">
        <div className="p-3 border rounded">
          <img src={image9} className="img-fluid mb-2" alt="Earbuds" />
          <h6 className="mb-1">CHOCO MILK</h6>
          <p className="text-muted small">₹50</p>
          <button className="btn btn-sm btn-primary">OREDER NOW</button>
        </div>
      </div>

    
      <div className="col-6 col-lg-3 text-center">
        <div className="p-3 border rounded">
          <img src={image10} className="img-fluid mb-2" alt="Speaker" />
          <h6 className="mb-1">CHEESE</h6>
          <p className="text-muted small">₹120</p>
          <button className="btn btn-sm btn-primary">ORDER NOW</button>
        </div>
      </div>



      <div className="col-6 col-lg-3 text-center">
        <div className="p-3 border rounded">
          <img src={image11} className="img-fluid mb-2" alt="Earbuds" />
          <h6 className="mb-1">BUTTER</h6>
          <p className="text-muted small">₹199</p>
          <button className="btn btn-sm btn-primary">ORDER NOW</button>
        </div>
      </div>

    
      <div className="col-6 col-lg-3 text-center">
        <div className="p-3 border rounded">
          <img src={image12} className="img-fluid mb-2" alt="Speaker" />
          <h6 className="mb-1">GHEE(1L)</h6>
          <p className="text-muted small">₹299</p>
          <button className="btn btn-sm btn-primary">ORDER NOW</button>
        </div>
      </div>

      
      

    </div>
  </div>
</section>



      







        



  
      


    






<footer class="bg-dark text-white mt-5 p-4">
  <div class="container">
    <div class="row text-center text-md-start">

      <div class="col-md-4">
        <h5>FreshMoo Dairy</h5>
        <p>Providing farm-fresh milk and natural dairy products directly to your home.</p>
      </div>

      <div class="col-md-4">
        <h5>Quick Links</h5>
        <p>Home</p>
        <p>Products</p>
        <p>Subscription</p>
        <p>Contact</p>
      </div>

      <div class="col-md-4">
        <h5>Contact</h5>
        <p>📍 Your Location</p>
        <p>📞 +91 98765 43210</p>
        <p>📧 freshmoo@gmail.com</p>
      </div>

    </div>

    <hr class="bg-white"></hr>
    <p class="text-center mb-0">© 2026 FreshMoo Dairy. All Rights Reserved.</p>
  </div>
</footer>







      

        




  
    
    
    
      

          
    </>
  );
}

export default Products;
