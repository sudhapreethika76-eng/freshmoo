import React from 'react';
import { Link } from 'react-router-dom';

import icon from '../assets/images/icon.avif';





import '../assets/style/style.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min';




function Sub() {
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
                          <Link to="/Sub" className="nav-link text-white">Subcription</Link>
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
                    to="/"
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
    <h2>Subscribe for Daily Fresh Milk</h2>
    <p class="text-muted">Get farm-fresh milk delivered to your doorstep</p>
  </div>

  <div class="row justify-content-center">
    <div class="col-md-6">

      <form class="border rounded p-4">

        
        <div class="mb-3">
          <label class="form-label">Customer Name</label>
          <input type="text" class="form-control" placeholder="Enter your name"/>
        </div>


        <div class="mb-3">
          <label class="form-label">Mobile Number</label>
          <input type="tel" class="form-control" placeholder="Enter mobile number"/>
        </div>

    
        <div class="mb-3">
          <label class="form-label">Delivery Address</label>
          <textarea class="form-control" rows="3" placeholder="Enter address"></textarea>
        </div>

        <div class="mb-3">
          <label class="form-label">Milk Quantity (per day)</label>
          <select class="form-select">
            <option>500 ml</option>
            <option>1 Litre</option>
            <option>2 Litres</option>
            <option>Custom</option>
          </select>
        </div>

    
        <div class="mb-3">
          <label class="form-label">Subscription Plan</label>
          <select class="form-select">
            <option>Weekly Plan</option>
            <option>Monthly Plan</option>
            <option>Alternate Days</option>
            <option>Custom Plan</option>
          </select>
        </div>

    
        <div class="mb-3">
          <label class="form-label">Start Date</label>
          <input type="date" class="form-control"/>
        </div>

        
        <div class="d-grid">
          <button type="submit" class="btn btn-success">
            Subscribe Now
          </button>
        </div>

      </form>

    </div>
  </div>

</div>



    
    





    
    



        


        
         
        





  
      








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

export default Sub;

