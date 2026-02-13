import React from 'react';
import { Link } from 'react-router-dom';

import icon from '../assets/images/icon.avif';

import image1 from '../assets/images/caimg1.avif';

import image2 from '../assets/images/caimg2.avif';




import '../assets/style/style.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min';

function Home() {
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
      
      
      
          <h3 className="mt-3"> Experience Traditional Taste with Farm Fresh Ingredients</h3>
      
<div id="carouselExampleIndicators" className="carousel slide" data-bs-ride="carousel">
  <div className="carousel-indicators">
    <button type="button" data-bs-target="#carouselExampleIndicators" data-bs-slide-to="0" class="active" aria-current="true" aria-label="Slide 1"></button>
    <button type="button" data-bs-target="#carouselExampleIndicators" data-bs-slide-to="1" aria-label="Slide 2"></button>
    <button type="button" data-bs-target="#carouselExampleIndicators" data-bs-slide-to="2" aria-label="Slide 3"></button>
  </div>
  <div className="carousel-inner">
    <div className="carousel-item active">
      <img src={image1} className="d-block w-100" alt="dairy"/>
    </div>
    <div className="carousel-item">
      <img src={image2} className="d-block w-100" alt="dairy"/>
    </div>
      </div>
  <button className="carousel-control-prev" type="button" data-bs-target="#carouselExampleIndicators" data-bs-slide="prev">
    <span className="carousel-control-prev-icon" aria-hidden="true"></span>
    <span className="visually-hidden">Previous</span>
  </button>
  <button className="carousel-control-next" type="button" data-bs-target="#carouselExampleIndicators" data-bs-slide="next">
    <span className="carousel-control-next-icon" aria-hidden="true"></span>
    <span className="visually-hidden">Next</span>
  </button>
</div>
<h5 className="mt-3"> Fresh Milk From Our Own Farm</h5>
        <p>Pure • Natural • Delivered to Your Doorstep Every Morning</p>


<div className="text-center">
            <Link to="/products" className="btn btn-light btn-lg rounded-pill px-4">
            Order now
          </Link>
            </div>
      
           <br></br>

<br></br>

      

      
     

    <div class="container text-center ">
        <h2 className="mb-4"data-aos="flip-left">Why Choose Our Dairy?</h2>

        <div class="row">
            <div class="col-md-4">
                <h5>🐄 Own Farm Milk</h5>
                <p>No middle suppliers. Direct from our cows.</p>
            </div>

            <div class="col-md-4">
                <h5>🥛 Made Fresh Daily</h5>
                <p>Sweets prepared only after morning milking.</p>
            </div>

            <div class="col-md-4">
                <h5>🌿 No Preservatives</h5>
                <p>Traditional preparation methods for purity.</p>
            </div>
        </div>
    </div>

<br></br>

<section className="bg-light py-4">
  <div className="container">
    <div className="row text-center text-md-start">

      
      <div className="col-md-4 mb-4">
        <div className="d-flex align-items-center justify-content-center justify-content-md-start">
          <div className="bg-white rounded-circle shadow p-3 me-3">
            <i className="bi bi-cup-hot fs-4 text-success"></i>
          </div>
          <div>
            <h6 className="fw-bold mb-1">100% Fresh Milk</h6>
            <p className="mb-0 text-muted small">
              Milk collected daily from our farm. Pure and natural.
            </p>
          </div>
        </div>
      </div>

  
      <div className="col-md-4 mb-4">
        <div className="d-flex align-items-center justify-content-center justify-content-md-start">
          <div className="bg-white rounded-circle shadow p-3 me-3">
            <i className="bi bi-truck fs-4 text-success"></i>
          </div>
          <div>
            <h6 className="fw-bold mb-1">Timely Home Delivery</h6>
            <p className="mb-0 text-muted small">
              Fresh products delivered to your doorstep every morning.
            </p>
          </div>
        </div>
      </div>

      
      <div className="col-md-4 mb-4">
        <div className="d-flex align-items-center justify-content-center justify-content-md-start">
          <div className="bg-white rounded-circle shadow p-3 me-3">
            <i className="bi bi-emoji-smile fs-4 text-success"></i>
          </div>
          <div>
            <h6 className="fw-bold mb-1">Traditional Preparation</h6>
            <p className="mb-0 text-muted small">
              Handmade dairy sweets using authentic farm methods.
            </p>
          </div>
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

export default Home;
