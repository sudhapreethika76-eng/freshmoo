import React from 'react';
import { Link } from 'react-router-dom';

import icon from '../assets/images/icon.avif';


import image11 from '../assets/images/bimg1.jpg';
import image12 from '../assets/images/bimg2.jpg';



import '../assets/style/style.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min';

function Blog() {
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
      
      
      
          

<div class="container my-5 text-center">
  <h1>Our Farm Stories & Healthy Living</h1>
  <p class="text-muted">
    Learn about natural dairy, cow care, and the benefits of fresh milk.
  </p>
</div>

<div class="container mb-5">
  <div class="row g-4">

    
    <div class="col-md-4 col-sm-6"data-aos="fade-left">
      <div class="border rounded p-3 h-100">
        <h5>Why Fresh Farm Milk is Healthier</h5>
        <p class="text-muted small">Posted on Jan 10, 2026</p>
        <p>
          Fresh milk from local farms contains natural nutrients without
          preservatives. It improves immunity, strengthens bones, and supports
          healthy digestion.
        </p>
        <a href="#" class="btn btn-outline-success btn-sm">Read More</a>
      </div>
    </div>

    
    <div class="col-md-4 col-sm-6"data-aos="fade-left">
      <div class="border rounded p-3 h-100">
        <h5>How We Care for Our Cows Naturally</h5>
        <p class="text-muted small">Posted on Jan 18, 2026</p>
        <p>
          Our cows are fed natural fodder and raised without hormones.
          Stress-free animals produce better quality milk for your family.
        </p>
        <a href="#" class="btn btn-outline-success btn-sm">Read More</a>
      </div>
    </div>

    <div class="col-md-4 col-sm-6"data-aos="fade-left">
      <div class="border rounded p-3 h-100">
        <h5>Traditional Bilona Ghee – Why It Matters</h5>
        <p class="text-muted small">Posted on Jan 25, 2026</p>
        <p>
          Bilona-made ghee retains nutrients and aroma. This traditional method
          enhances digestion and provides natural energy.
        </p>
        <a href="#" class="btn btn-outline-success btn-sm">Read More</a>
      </div>
    </div>

    
    <div class="col-md-4 col-sm-6"data-aos="fade-left">
      <div class="border rounded p-3 h-100">
        <h5>From Morning Milking to Your Home</h5>
        <p class="text-muted small">Posted on Feb 02, 2026</p>
        <p>
          Every day begins early at our farm. Milk is collected, filtered,
          packed hygienically, and delivered fresh within hours.
        </p>
        <a href="#" class="btn btn-outline-success btn-sm">Read More</a>
      </div>
    </div>


    <div class="col-md-4 col-sm-6"data-aos="fade-left">
      <div class="border rounded p-3 h-100">
        <h5>Healthy Sweets Made Only from Real Milk</h5>
        <p class="text-muted small">Posted on Feb 05, 2026</p>
        <p>
          Our Paalkova and Milk Halwa are made without milk powder.
          Just slow-cooked farm milk and natural sweeteners.
        </p>
        <a href="#" class="btn btn-outline-success btn-sm">Read More</a>
      </div>
    </div>


    <div class="col-md-4 col-sm-6"data-aos="fade-left">
      <div class="border rounded p-3 h-100">
        <h5>The Importance of Supporting Local Farms</h5>
        <p class="text-muted small">Posted on Feb 08, 2026</p>
        <p>
          Buying from local dairy farms ensures freshness, supports farmers,
          and promotes sustainable agriculture.
        </p>
        <a href="#" class="btn btn-outline-success btn-sm">Read More</a>
      </div>
    </div>

  </div>
</div>



      
      <section class="py-5">
  <div class="container">

  
    <div class="d-flex justify-content-between align-items-center mb-4">
      <div>
  
        <h2 class="fw-bold">Our Latest <span class="text-warning">News & Blogs</span></h2>
      </div>
      
    </div>

  
    <div class="row g-4">

    
      <div class="col-md-4"data-aos="flip-up">
        <img src={image11} class="img-fluid rounded mb-3"/>
        <span class="badge bg-success mb-2">Tech</span>
        <p class="text-muted mb-1">Admin • 22 Jan 2025</p>
        
      </div>

      
      <div class="col-md-4"data-aos="flip-up">
        <img src={image12} class="img-fluid rounded mb-3"/>
        <span class="badge bg-success mb-2">Accessories</span>
        <p class="text-muted mb-1">Admin • 21 Jan 2025</p>
  
  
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

export default Blog;
