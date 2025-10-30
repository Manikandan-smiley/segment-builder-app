import React, { useState, useEffect } from 'react';
import '../App.css'; // For styling

const availableSchemas = [
  { label: 'First Name', value: 'first_name' },
  { label: 'Last Name', value: 'last_name' },
  { label: 'Gender', value: 'gender' },
  { label: 'Age', value: 'age' },
  { label: 'Account Name', value: 'account_name' },
  { label: 'City', value: 'city' },
  { label: 'State', value: 'state' },
];

const SegmentPopup = ({ onClose }) => {
  const [segmentName, setSegmentName] = useState('');
  const [selectedSchemas, setSelectedSchemas] = useState([]);
  const [currentSchemaSelection, setCurrentSchemaSelection] = useState('');
  const [schemaOptions, setSchemaOptions] = useState(availableSchemas);

  // Update schema options based on what's already selected
  useEffect(() => {
    const selectedValues = selectedSchemas.map(s => s.value);
    setSchemaOptions(
      availableSchemas.filter(
        (schema) => !selectedValues.includes(schema.value)
      )
    );
    // Reset the current selection if the previously selected option is no longer available
    if (!availableSchemas.some(option => option.value === currentSchemaSelection) && currentSchemaSelection !== '') {
        setCurrentSchemaSelection('');
    }
  }, [selectedSchemas, currentSchemaSelection]); // Removed schemaOptions from dependency array as it's derived

  const handleAddSchema = () => {
    if (currentSchemaSelection) {
      const schemaToAdd = availableSchemas.find(
        (schema) => schema.value === currentSchemaSelection
      );
      if (schemaToAdd) {
        setSelectedSchemas([...selectedSchemas, schemaToAdd]);
        setCurrentSchemaSelection(''); // Reset dropdown
      }
    }
  };

  const handleRemoveSchema = (valueToRemove) => {
    setSelectedSchemas(
      selectedSchemas.filter((schema) => schema.value !== valueToRemove)
    );
  };

  const handleSaveSegment = async () => {
    const payload = {
      segment_name: segmentName,
      schema: selectedSchemas.map((schema) => ({
        [schema.value]: schema.label,
      })),
    };

    console.log('Payload:', JSON.stringify(payload, null, 2));

    try {
      // Replace with your actual webhook URL
      const webhookUrl = 'https://webhook.site/YOUR_WEBHOOK_URL'; // IMPORTANT: Get your URL from webhook.site
      const response = await fetch(webhookUrl, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(payload),
      });

      if (response.ok) {
        alert('Segment saved successfully!');
        onClose(); // Close popup on success
      } else {
        alert('Failed to save segment.');
      }
    } catch (error) {
      console.error('Error saving segment:', error);
      alert('An error occurred while saving the segment.');
    }
  };

  return (
    <div className="popup-overlay">
      <div className="popup-content">
        <div className="popup-header">
          <span className="back-button" onClick={onClose}>
            &lt; Saving Segment
          </span>
        </div>

        <div className="popup-body">
          <label htmlFor="segmentName">Enter the Name of the Segment</label>
          <input
            type="text"
            id="segmentName"
            placeholder="Name of the segment"
            value={segmentName}
            onChange={(e) => setSegmentName(e.target.value)}
          />

          <p className="query-info">
            To save your segment, you need to add the schemas to build the query
          </p>

          <div className="schema-indicators">
            <span className="user-traits-indicator"></span> User Traits
            <span className="group-traits-indicator"></span> Group Traits
          </div>

          <div className="selected-schemas-container">
            {selectedSchemas.map((schema, index) => (
              <div key={`${schema.value}-${index}`} className="schema-item"> {/* Added index to key for uniqueness */}
                <span className="indicator"></span>
                <select
                  value={schema.value}
                  onChange={(e) => {
                    const newValue = e.target.value;
                    const newLabel = availableSchemas.find(s => s.value === newValue)?.label;
                    const updatedSchemas = [...selectedSchemas];
                    updatedSchemas[index] = { value: newValue, label: newLabel };
                    setSelectedSchemas(updatedSchemas);
                  }}
                  className="schema-dropdown"
                >
                    {/* Always include the current selected option, plus available unselected options */}
                    {availableSchemas.map((option) => (
                        <option
                            key={option.value}
                            value={option.value}
                            // FIXED: Correctly check if the option is already selected by another item
                            disabled={
                                selectedSchemas.some(
                                    (selectedSchemaItem) => selectedSchemaItem.value === option.value && selectedSchemaItem.value !== schema.value
                                )
                            }
                        >
                            {option.label}
                        </option>
                    ))}
                </select>
                <button
                  className="remove-schema-btn"
                  onClick={() => handleRemoveSchema(schema.value)}
                >
                  -
                </button>
              </div>
            ))}
          </div>

          <div className="add-schema-section">
            <span className="indicator"></span>
            <select
              value={currentSchemaSelection}
              onChange={(e) => setCurrentSchemaSelection(e.target.value)}
              className="schema-dropdown"
            >
              <option value="">Add schema to segment</option>
              {schemaOptions.map((schema) => (
                <option key={schema.value} value={schema.value}>
                  {schema.label}
                </option>
              ))}
            </select>
            <button
              className="add-new-schema-btn"
              onClick={handleAddSchema}
              disabled={!currentSchemaSelection}
            >
              +
            </button>
            <span className="add-new-schema-link" onClick={handleAddSchema}>
              + Add new schema
            </span>
          </div>
        </div>

        <div className="popup-footer">
          <button className="save-segment-btn" onClick={handleSaveSegment}>
            Save the Segment
          </button>
          <button className="cancel-btn" onClick={onClose}>
            Cancel
          </button>
        </div>
      </div>
    </div>
  );
};

export default SegmentPopup;