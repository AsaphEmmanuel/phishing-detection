import { Fragment } from "react";
import './DetectionPage.css';
import '../index.css';

export const DetectionPage = () => {
  return (
    <Fragment>
      <title>Digital Privacy Protection</title>
      <link rel="shortcut icon" href="images/logo.png" type="image/x-icon" />

      <nav className="header-nav">
        <a href="index.html" className="logo-container">
          <img src="images/logo.png" alt="Logo" className="logo" />
        </a>
        <a href="index.html" className="btn-primary nav-btn">
          <span className="btn-primary-text">Get To Know Us</span>
          <div className="btn-primary-icon-container">
            <img src="images/right-up-black.png" alt="button arrow" />
          </div>
        </a>
      </nav>
      <header className="header">
        <div className="header-content-container">
          <h2>Enter URL To Check For Authenticity</h2>
          <div className="header-input-container">
            <input className="header-input" placeholder="Paste URL Here" />
            <div className="header-input-btn">Search</div>
          </div>
        </div>
      </header>
    </Fragment>
  );
};