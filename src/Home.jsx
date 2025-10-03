import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/navigation";
import { Navigation, Autoplay } from "swiper/modules";
import "./Home.css";
import '@fortawesome/fontawesome-free/css/all.min.css';
import { FaFacebookF, FaTwitter, FaGooglePlusG, FaLinkedinIn } from 'react-icons/fa';




const Home = () => {
  const books = [
    { id: 1, title: "BRADBURY", img: "https://images.unsplash.com/photo-1752243791940-65f580751c4b?w=600" },
    { id: 2, title: "GLORY", img: "https://images.unsplash.com/photo-1752243747884-1f7efd35b1ae?w=600" },
    { id: 3, title: "CRIME", img: "https://images.unsplash.com/photo-1752243751485-28462bdee57a?w=600" },
    { id: 4, title: "HERMES", img: "https://images.unsplash.com/photo-1752243761407-be1126416804?w=600" },
    { id: 5, title: "TIME", img: "https://images.unsplash.com/photo-1752243755828-70fe436946cb?w=600" },
    { id: 6, title: "MOON", img: "https://images.unsplash.com/photo-1752243791940-65f580751c4b?w=600" },
    { id: 7, title: "STAR", img: "https://images.unsplash.com/photo-1752243747884-1f7efd35b1ae?w=600" },
    { id: 8, title: "SUN", img: "https://images.unsplash.com/photo-1752243751485-28462bdee57a?w=600" }
  ];

  return (
    <div className="home-page">
      {/* 📚 Book Carousel */}
      <div className="books-carousel">
        <Swiper
          modules={[Navigation, Autoplay]}
          spaceBetween={10}
          slidesPerView={5}
          centeredSlides={true}
          navigation
          autoplay={{ delay: 2000, disableOnInteraction: false }}
          loop
        >
          {books.map(book => (
            <SwiperSlide key={book.id}>
              <div className="border">
                <div className="card">
                  <div className="imgBx">
                    <img src={book.img} alt={book.title} />
                  </div>
                  <div className="c3d">{book.title}</div>
                </div>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
       <div className="footer-logo">
            <h2>BOOK HUNT</h2>
            <p>Where every hunt is an adventure to uncover.</p>
          </div>

      {/* 🌍 Footer Section */}
      <footer className="footer">
        <div className="footer-top">
         

          <div className="footer-links">
            <div>
              <h4>Company</h4>
              <ul>
                <li><a href="#">Weebly Themes</a></li>
                <li><a href="#">Pre-sale FAQs</a></li>
                <li><a href="#">Submit a Ticket</a></li>
              </ul>
            </div>

            <div>
              <h4>Services</h4>
              <ul>
                <li><a href="#">Theme Tweak</a></li>
                <li><a href="#">Customization</a></li>
              </ul>
            </div>

            <div>
              <h4>Support</h4>
              <ul>
                <li><a href="#">Showcase</a></li>
                <li><a href="#">Widgetkit</a></li>
                <li><a href="#">Help Center</a></li>
              </ul>
            </div>

            <div>
              <h4>Explore</h4>
              <ul>
                <li><a href="#">About Us</a></li>
                <li><a href="#">Contact Us</a></li>
                <li><a href="#">Affiliates</a></li>
                <li><a href="#">Resources</a></li>
              </ul>
            </div>
          </div>
        </div>

        <hr />

        <div className="footer-bottom">
          {/* <div className="social-icons">
            <a href="#"><i className="fab fa-facebook-f"></i></a>
            <a href="#"><i className="fab fa-twitter"></i></a>
            <a href="#"><i className="fab fa-google-plus-g"></i></a>
            <a href="#"><i className="fab fa-linkedin-in"></i></a>
          </div> */}
          <div className="social-icons">
  <a href="#"><FaFacebookF /></a>
  <a href="#"><FaTwitter /></a>
  <a href="#"><FaGooglePlusG /></a>
  <a href="#"><FaLinkedinIn /></a>
</div>

        </div>
      </footer>
    </div>
  );
};

export default Home;
