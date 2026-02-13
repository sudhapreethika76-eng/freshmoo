import React ,{useEffect}from 'react';
import { Link } from 'react-router-dom';

import icon from '../assets/images/icon.avif';

import image1 from '../assets/images/seimg1.avif';

import image2 from '../assets/images/seimg2.avif';
import image3 from '../assets/images/seimg4.jpg';




import '../assets/style/style.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min';


import AOS from 'aos';
import 'aos/dist/aos.css';


function About() {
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
      
      
      
          





    
    



<div class="container my-5">

  
  <div class="text-center mb-4">
    <h2>Our Dairy Farm Services</h2>
    <p class="text-muted">Fresh • Natural • From Our Own Farm</p>
  </div>

  <div class="row g-4">

    
    <div class="col-md-4">
      <div class="border rounded p-4 h-100">
        <h5>Daily Fresh Milk Supply</h5>
        <p>
          We provide pure, unprocessed cow milk collected fresh every morning.
          No preservatives, no chemicals — only natural healthy milk.
        </p>
      </div>
    </div>

    
    <div class="col-md-4">
      <div class="border rounded p-4 h-100">
        <h5>Traditional A2 Ghee</h5>
        <p>
          Prepared using the traditional bilona method from our own farm milk.
          Rich aroma, authentic taste, and full of nutrition.
        </p>
      </div>
    </div>

    
    <div class="col-md-4">
      <div class="border rounded p-4 h-100">
        <h5>Fresh Paneer & Dairy Products</h5>
        <p>
          Soft paneer, butter, and curd made daily without additives.
          Freshly prepared using farm milk for natural quality.
        </p>
      </div>
    </div>


    <div class="col-md-4">
      <div class="border rounded p-4 h-100">
        <h5>Farm-Made Natural Sweets</h5>
        <p>
          Paalkova, Milk Halwa, and Paneer Jamun made fresh every day.
          No milk powder, no artificial flavour — only real milk sweets.
        </p>
      </div>
    </div>

    
    <div class="col-md-4">
      <div class="border rounded p-4 h-100">
        <h5>Ethical Cow Care</h5>
        <p>
          Our cows are naturally raised and fed without hormones or injections.
          Healthy cows produce healthier milk for your family.
        </p>
      </div>
    </div>

    
    <div class="col-md-4">
      <div class="border rounded p-4 h-100">
        <h5>Hygienic Packing & Delivery</h5>
        <p>
          Products are packed in clean, food-grade packaging and delivered fresh
          to maintain purity and safety.
        </p>
      </div>
    </div>

  </div>
</div>





        

<div class="container my-5">


  <h5 class="text-muted">Explore Our Dairy Farm Services</h5>


  <div class="row g-4">

    
    <div class="col-md-4"data-aos="flip-left">
      <div class="border rounded overflow-hidden">
        <img src={image1} class="img-fluid w-100" alt="Fresh Milk"/>
        <div class="p-3">
        
    
        </div>
      </div>
    </div>

    
    <div class="col-md-4">
      <div class="border rounded overflow-hidden"data-aos="flip-left">
        <img src={image2} class="img-fluid w-100" alt="A2 Ghee"/>
        <div class="p-3">
        
         
        </div>
      </div>
    </div>


    <div class="col-md-4">
      <div class="border rounded overflow-hidden"data-aos="flip-left">
        <img src={image3} class="img-fluid w-100" alt="Farm Sweets"/>
        <div class="p-3">
          
          
        </div>
      </div>
    </div>

  </div>

</div>




<section class="py-5 bg-light">
  <div class="container text-center">

    <h4 class="text-uppercase text-muted">Our Dairy Process</h4>
    <h2 class="fw-bold mb-5">From Farm to Your Home</h2>

    <div class="row">


      <div class="col-md-3 mb-4">
        <div class="bg-info text-white rounded-circle d-inline-flex align-items-center justify-content-center p-4">
          <i class="bi bi-flower1 fs-2"></i>
        </div>
        <h5 class="mt-3">Natural Feeding</h5>
        <p class="text-muted small">
          Our cows are raised with healthy natural feed for pure quality milk.
        </p>
      </div>

      
      <div class="col-md-3 mb-4">
        <div class="bg-info text-white rounded-circle d-inline-flex align-items-center justify-content-center p-4">
          <i class="bi bi-cup-hot fs-2"></i>
        </div>
        <h5 class="mt-3">Fresh Milking</h5>
        <p class="text-muted small">
          Milk is collected fresh every morning using hygienic methods.
        </p>
      </div>

      <div class="col-md-3 mb-4">
        <div class="bg-info text-white rounded-circle d-inline-flex align-items-center justify-content-center p-4">
          <i class="bi bi-patch-check fs-2"></i>
        </div>
        <h5 class="mt-3">Quality Preparation</h5>
        <p class="text-muted small">
          Dairy products and sweets prepared with no preservatives.
        </p>
      </div>

      
      <div class="col-md-3 mb-4">
        <div class="bg-info text-white rounded-circle d-inline-flex align-items-center justify-content-center p-4">
          <i class="bi bi-truck fs-2"></i>
        </div>
        <h5 class="mt-3">Fast Delivery</h5>
        <p class="text-muted small">
          Delivered directly from our farm to your home every day.
        </p>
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

export default About;
