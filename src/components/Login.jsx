import React,{useEffect} from 'react';
import { Link } from 'react-router-dom';

import icon from '../assets/images/icon.avif';



import image13 from '../assets/images/simg1.avif';
import image14 from '../assets/images/simg2.avif';
import image15 from '../assets/images/simg5.avif';
import image16 from '../assets/images/simg3.jpg';

 import image1 from '../assets/images/img3.avif';
import '../assets/style/style.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min';

import AOS from 'aos';
import 'aos/dist/aos.css';

function   Login() {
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
    <h2 class="text-center mb-4">Our Farm Fresh Sweets</h2>

    <div class="row g-4">

        
        <div class="col-md-6"data-aos="flip-up">
            <div class="border p-4 rounded">
                <h4>🥛 Paalkova (Milk Kova) – Farm Signature</h4>
                <p>Made by slow-boiling fresh cow milk.</p>
                <p>No powder, no preservatives.</p>
                <p>Prepared every morning.</p>
                <strong>⭐ Our No.1 Special Item</strong>
            </div>
        </div>

        
        <div class="col-md-6"data-aos="flip-up">
            <div class="border p-4 rounded">
                <h4>🧈 A2 Ghee Mysore Pak</h4>
                <p>Made using our farm’s pure A2 ghee.</p>
                <p>Rich taste and soft texture.</p>
                <strong>“Made with Our Own Ghee”</strong>
            </div>
        </div>

        
        <div class="col-md-6"data-aos="flip-up">
            <div class="border p-4 rounded">
                <h4>🍯 Natural Milk Halwa</h4>
                <p>Milk + Country Sugar (Naatu Sakkarai).</p>
                <p>No artificial colour.</p>
                <p>Traditional village-style preparation.</p>
            </div>
        </div>

    
        <div class="col-md-6"data-aos="flip-up">
            <div class="border p-4 rounded">
                <h4>🧀 Fresh Paneer Jamun</h4>
                <p>Made using our own paneer (not maida mix).</p>
                <p>Very soft and fresh.</p>
                <strong>“From Today’s Milk to Today’s Sweet.”</strong>
            </div>
        </div>

    </div>
</div>







        



  
      
<section class="container my-5">
    <h2 class="text-center mb-4">Farm Fresh Sweets – Made Daily</h2>
    <h6> Prepared using milk collected from our farm the same day.
No premix. No preservatives. Pure traditional preparation.</h6>

    <div class="row g-4">

        <div class="col-6 col-md-4 col-lg-3 text-center">
            <img src={image13} class="img-fluid" alt=""/>
            <h6 class="mt-2">Paalkova</h6>
            <p>₹180 / 250g</p>
            <button class="btn btn-warning btn-sm">Order Now</button>
        </div>

        <div class="col-6 col-md-4 col-lg-3 text-center">
            <img src={image14} class="img-fluid" alt=""/>
            <h6 class="mt-2">Ghee Mysore Pak</h6>
            <p>₹220 / Box</p>
            <button class="btn btn-warning btn-sm">Order Now</button>
        </div>

        <div class="col-6 col-md-4 col-lg-3 text-center">
            <img src={image15} class="img-fluid" alt=""/>
            <h6 class="mt-2">Paneer Jamun</h6>
            <p>₹160 / Pack</p>
            <button class="btn btn-warning btn-sm">Order Now</button>
        </div>

        <div class="col-6 col-md-4 col-lg-3 text-center">
            <img src={image16} class="img-fluid" alt=""/>
            <h6 class="mt-2">milk Halwa</h6>
            <p>₹120 / Cup</p>
            <button class="btn btn-warning btn-sm">Order Now</button>
        </div>

    </div>
</section>



<section class="container my-5">
    <h2 class="text-center mb-4">Festival & Bulk Orders</h2>

    <div class="row align-items-center">

        <div class="col-md-6"data-aos="flip-left">
            <img src={image1} class="img-fluid rounded" alt=""/>
        </div>

        <div class="col-md-6">
            <h4>Book Fresh Sweets for Your Special Day</h4>
            <p>
                We prepare sweets in bulk using fresh farm milk.
                No preservatives. Custom quantity available for all occasions.
            </p>

            
            <h6>✔ Wedding Sweet Orders</h6>
            <h6>✔ Festival Pre-Booking</h6>
            <h6>✔ Custom Packaging</h6>
            <h6>✔ Same Day Preparation</h6>
            

            <button class="btn btn-success">Request Bulk Order</button>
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

export default Login;
