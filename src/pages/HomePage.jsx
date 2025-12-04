import { Fragment } from "react";
import './HomePage.css';
import '../index.css';

export const HomePage = () => {
  return (
    <Fragment>
      <title>Digital Privacy Protection</title>
      <link rel="shortcut icon" href="images/logo.png" type="image/x-icon" />

      <nav className="header-nav">
        <a href="index.html" className="logo-container">
          <img
            src="images/logo.png"
            alt="Digital Privacy Protection logo"
            className="logo"
          />
        </a>
        <a href="main.html" className="btn-primary nav-btn">
          <span className="btn-primary-text">Get Started</span>
          <div className="btn-primary-icon-container">
            <ion-icon name="arrow-forward-outline"></ion-icon>
          </div>
        </a>
      </nav>
      <header className="header">
        <div className="header-content-container">
          <div className="header-content">
            <h1 className="header-title">Digital Privacy Protection</h1>
            <p className="header-description">
              A phishing attack is a type of cybercrime where attackers providing
              sensitive information, such as passwords or A some credit card
              numbers. We can help you detect and prevent these attacks to keep
              your information safe.
            </p>
            <a href="main.html" className="btn-primary hero-btn">
              <span className="btn-primary-text">Get Started</span>
              <div className="btn-primary-icon-container">
                <ion-icon name="arrow-forward-outline"></ion-icon>
              </div>
            </a>
            <div className="header-slider-button left">
              <ion-icon name="chevron-back-outline"></ion-icon>
            </div>
            <div className="header-slider-button right">
              <ion-icon name="chevron-forward-outline"></ion-icon>
            </div>
          </div>
        </div>
      </header>

      <section className="section-1">
        <div className="section-1-heading">
          <h2>Digital Protection</h2>
          <p>We help you detect and prevent phishing attacks online.</p>
        </div>
        <div className="section-1-boxs">
          <div className="section-1-box section-1-box-1 reveal-section hidden">
            <div className="section-1-box-icon section-1-box-icon-1">
              <ion-icon name="qr-code-outline"></ion-icon>
            </div>
            <h3>Phishing Detection Tools</h3>
            <p>
              Use our advanced tools to scan links and websites for phishing
              threats, helping you keep your personal information safe and secure.
              Our detection system utilizes the latest threat intelligence to
              identify suspicious activity. You can easily check emails,
              attachments, and URLs before interacting with them.
            </p>
          </div>
          <div className="section-1-box section-1-box-2 reveal-section hidden">
            <div className="section-1-box-icon section-1-box-icon-2">
              <ion-icon name="school-outline"></ion-icon>
            </div>
            <h3>Education & Awareness</h3>
            <p>
              Learn how to recognize suspicious emails and websites with our
              easy-to-follow guides and resources, empowering you to avoid
              phishing scams. We offer interactive tutorials and real-world
              examples to help you spot red flags. Our platform provides tips for
              creating strong passwords and managing your online identity.
            </p>
          </div>
          <div className="section-1-box section-1-box-3 reveal-section hidden">
            <div className="section-1-box-icon section-1-box-icon-3">
              <ion-icon name="alert-circle-outline"></ion-icon>
            </div>
            <h3>Real-Time Alerts</h3>
            <p>
              Receive instant notifications about potential phishing risks, so you
              can act quickly and keep your digital privacy protected at all
              times. Our alert system monitors your online activity and warns you
              about suspicious behavior. You’ll get actionable advice on how to
              respond to threats and secure your accounts.
            </p>
          </div>
        </div>
      </section>

      <section className="section-2 reveal-section">
        <div className="section-2-body">
          <img
            src="images/image-1.png"
            alt="Illustration of digital privacy protection"
            className="testimonial-image testimonial-image-1 reveal-section hidden"
          />
          <div className="section-2-text section-2-text-1 reveal-section hidden">
            <div className="section-2-icon-container">
              <ion-icon name="shield-checkmark-outline"></ion-icon>
            </div>
            <h2>John Gomes</h2>
            <p>
              Protecting your digital privacy is more important than ever.
              Phishing attacks are becoming increasingly sophisticated, but with
              the right awareness and tools, anyone can safeguard their personal
              information online. I highly recommend staying informed and using
              trusted resources to defend against cyber threats.
            </p>
          </div>

          <div className="section-2-text section-2-text-2 reveal-section hidden">
            <div className="section-2-icon-container">
              <ion-icon name="shield-checkmark-outline"></ion-icon>
            </div>
            <h2>John Gomes</h2>
            <p>
              Protecting your digital privacy is more important than ever.
              Phishing attacks are becoming increasingly sophisticated, but with
              the right awareness and tools, anyone can safeguard their personal
              information online. I highly recommend staying informed and using
              trusted resources to defend against cyber threats.
            </p>
          </div>
          <img
            src="images/image-2.png"
            alt="Illustration of phishing detection tools"
            className="testimonial-image testimonial-image-2 reveal-section hidden"
          />
        </div>
      </section>

      <section className="testimonial-section">
        <div className="slider">
          <div className="slide">
            <div className="testimonial">
              <h5 className="testimonial-header">Best financial decision ever!</h5>
              <blockquote className="testimonial-text">
                "Using this platform has completely changed how I approach online
                security. The phishing detection tools are easy to use and have
                helped me avoid several suspicious links. I feel much safer
                browsing and sharing information online."
              </blockquote>
              <address className="testimonial-author">
                <img
                  src="images/testimonial-image-1.jpg"
                  alt="Photo of Aarav Lynn, user testimonial from San Francisco, USA"
                  className="testimonial-photo"
                />
                <h6 className="testimonial-name">Aarav Lynn</h6>
                <p className="testimonial-location">San Francisco, USA</p>
              </address>
            </div>
          </div>

          <div className="slide">
            <div className="testimonial">
              <h5 className="testimonial-header">
                Education and awareness made simple
              </h5>
              <blockquote className="testimonial-text">
                "The educational resources provided here are top-notch. I learned
                how to spot phishing emails and websites, and now I can help my
                friends and family stay safe too. The guides are clear and
                practical for everyone."
              </blockquote>
              <address className="testimonial-author">
                <img
                  src="images/testimonial-image-2.jpg"
                  alt="Photo of Miyah Miles, user testimonial from London, UK"
                  className="testimonial-photo"
                />
                <h6 className="testimonial-name">Miyah Miles</h6>
                <p className="testimonial-location">London, UK</p>
              </address>
            </div>
          </div>

          <div className="slide">
            <div className="testimonial">
              <h5 className="testimonial-header">
                Real-time alerts for peace of mind
              </h5>
              <blockquote className="testimonial-text">
                "I love the real-time alerts! I get notified instantly if there’s
                any suspicious activity, so I can act quickly. This feature has
                helped me prevent potential threats and keep my accounts secure.
                Highly recommended for anyone serious about digital privacy."
              </blockquote>
              <address className="testimonial-author">
                <img
                  src="images/testimonial-image-3.jpg"
                  alt="Photo of Joy Francisco, user testimonial from Lisbon, Portugal"
                  className="testimonial-photo"
                />
                <h6 className="testimonial-name">Joy Francisco</h6>
                <p className="testimonial-location">Lisbon, Portugal</p>
              </address>
            </div>
          </div>

          <button className="slider-btn slider-btn--left">&larr;</button>
          <button className="slider-btn slider-btn--right">&rarr;</button>
        </div>
      </section>
      <footer className="footer">
        <p className="footer-text"></p>
      </footer>
    </Fragment>
  );
};