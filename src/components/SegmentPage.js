import React, { useState } from 'react';
import SegmentPopup from './SegmentPopup';
import '../App.css'; // For basic styling

const SegmentPage = () => {
  const [isPopupOpen, setIsPopupOpen] = useState(false);

  const handleSaveSegmentClick = () => {
    setIsPopupOpen(true);
  };

  const handleClosePopup = () => {
    setIsPopupOpen(false);
  };

  return (
    <div className="segment-page-container">
      <div className="header">
        <span className="back-button">&lt; View Audience</span>
        <h1>Segment Builder</h1>
      </div>
      <div className="main-content">
        <button className="save-segment-button" onClick={handleSaveSegmentClick}>
          Save segment
        </button>
        {/* Other audience view content would go here */}
      </div>

      {isPopupOpen && <SegmentPopup onClose={handleClosePopup} />}
    </div>
  );
};

export default SegmentPage;