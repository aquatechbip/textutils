import React from 'react';
import PropTypes from 'prop-types';

export default function About(props) {
  return (
    <div className="container my-3">
      <h1 style={{ color: props.mode === 'dark' ? 'white' : 'black' }}>
        About Us
      </h1>
      <div
        className="container my-3"
        style={{ color: props.mode === 'dark' ? '#fff' : 'black' }}
      >
        <h2>Welcome to TextUtils</h2>
        <p>
          TextUtils is a powerful text manipulation tool that helps you transform
          and analyze your text in various ways.
        </p>
        <h3>Features:</h3>
        <ul>
          <li>Convert text to uppercase or lowercase</li>
          <li>Capitalize first letter of sentences</li>
          <li>Word capitalization</li>
          <li>Remove extra spaces</li>
          <li>Copy text to clipboard</li>
          <li>Clear text instantly</li>
          <li>Text statistics and preview</li>
        </ul>
        <h3>About the Application</h3>
        <p>
          This application is built using React and provides a clean, user-friendly
          interface for text manipulation. You can switch between different color
          themes to personalize your experience.
        </p>
      </div>
    </div>
  );
}

About.propTypes = {
  mode: PropTypes.string,
};

About.defaultProps = {
  mode: 'light',
};
