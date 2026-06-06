import React, { useState, useEffect } from "react";
import { toast } from "react-toastify";
import { User, Users, FileText, Calendar, ShieldCheck, FileCheck, X } from "lucide-react";
import "../styleCss/BookNow.css";

function BookNow() {
  const [isLoading, setIsLoading] = useState(false);

  // 1. Personal Details
  const [fullName, setFullName] = useState("");
  const [fatherName, setFatherName] = useState("");
  const [contactNo, setContactNo] = useState("");
  const [alternateNo, setAlternateNo] = useState("");
  const [aadhaarNo, setAadhaarNo] = useState("");
  const [drivingLicenseNo, setDrivingLicenseNo] = useState("");
  const [temporaryAddress, setTemporaryAddress] = useState("");
  const [permanentAddress, setPermanentAddress] = useState("");

  // 2. Passengers Details (up to 6)
  const [passengers, setPassengers] = useState([]);

  // 3. Required Documents selection (max 2)
  const [selectedDocs, setSelectedDocs] = useState([]);
  const documentsList = ["Aadhaar Card", "Driving License", "Electricity Bill", "One Blank Cheque", "Passport"];
  const documentsListHI = {
    "Aadhaar Card": "आधार कार्ड / Aadhaar Card",
    "Driving License": "ड्राइविंग लाइसेंस / Driving License",
    "Electricity Bill": "बिजली बिल / Electricity Bill",
    "One Blank Cheque": "एक खाली चेक / One Blank Cheque",
    "Passport": "पासपोर्ट / Passport"
  };

  // 4. Rental Period
  const [startDate, setStartDate] = useState("");
  const [startTime, setStartTime] = useState("");
  const [endDate, setEndDate] = useState("");
  const [endTime, setEndTime] = useState("");
  const [journeyFrom, setJourneyFrom] = useState("");
  const [journeyTo, setJourneyTo] = useState("");
  const [fuelType, setFuelType] = useState("without_fuel");

  // 5. Security Deposit amount
  const depositAmount = 5000.00;

  // 6. Agreement & Terms
  const [transferAgreement, setTransferAgreement] = useState(false);
  const [damageAgreement, setDamageAgreement] = useState(false);
  const [termsAgreement, setTermsAgreement] = useState(false);

  // 8. Identity Proof Files
  const [aadhaarFile, setAadhaarFile] = useState(null);
  const [dlFile, setDlFile] = useState(null);
  const [otherDocFile, setOtherDocFile] = useState(null);

  // Handle document checkboxes selection
  const handleDocCheckboxChange = (doc) => {
    if (selectedDocs.includes(doc)) {
      setSelectedDocs(selectedDocs.filter(d => d !== doc));
    } else {
      if (selectedDocs.length >= 2) {
        toast.warning("अधिकतम 2 दस्तावेज़ चुने जा सकते हैं। / Maximum 2 documents can be selected.");
        return;
      }
      setSelectedDocs([...selectedDocs, doc]);
    }
  };

  // Add a new passenger row
  const addPassenger = () => {
    if (passengers.length >= 6) {
      toast.warning("अधिकतम 6 यात्रियों की अनुमति है। / Maximum 6 passengers allowed.");
      return;
    }
    setPassengers([...passengers, { name: "", contact: "" }]);
  };

  // Remove a passenger row
  const removePassenger = (index) => {
    setPassengers(passengers.filter((_, idx) => idx !== index));
  };

  // Handle passenger input changes
  const handlePassengerChange = (index, field, value) => {
    const updated = passengers.map((p, idx) => {
      if (idx === index) {
        return { ...p, [field]: value };
      }
      return p;
    });
    setPassengers(updated);
  };

  // Form submit handler
  const handleSubmit = async (e) => {
    e.preventDefault();

    // Verification check (driving_license_no & permanent_address are optional now)
    if (
      !fullName || !fatherName || !contactNo || !aadhaarNo ||
      !temporaryAddress || !startDate || !startTime ||
      !endDate || !endTime || !journeyFrom || !journeyTo
    ) {
      toast.error("कृपया सभी आवश्यक फ़ील्ड भरें। / Please fill all the mandatory fields.");
      return;
    }

    if (selectedDocs.length < 2) {
      toast.error("कृपया ठीक 2 आवश्यक दस्तावेज़ चुनें। / Please select exactly 2 required documents.");
      return;
    }

    if (!transferAgreement || !damageAgreement || !termsAgreement) {
      toast.error("आपको सभी नियम और शर्तों से सहमत होना होगा। / You must agree to all rental terms and conditions.");
      return;
    }

    setIsLoading(true);

    const formData = new FormData();
    formData.append("full_name", fullName);
    formData.append("father_name", fatherName);
    formData.append("contact_no", contactNo);
    formData.append("alternate_no", alternateNo);
    formData.append("aadhaar_no", aadhaarNo);
    formData.append("driving_license_no", drivingLicenseNo); // Will send empty string if not provided
    formData.append("temporary_address", temporaryAddress);
    formData.append("permanent_address", permanentAddress); // Will send empty string if not provided

    formData.append("start_date", startDate);
    formData.append("start_time", startTime);
    formData.append("end_date", endDate);
    formData.append("end_time", endTime);

    formData.append("journey_from", journeyFrom);
    formData.append("journey_to", journeyTo);
    formData.append("fuel_type", fuelType);
    formData.append("deposit_amount", depositAmount);
    
    formData.append("transfer_agreement", transferAgreement ? 1 : 0);
    formData.append("damage_agreement", damageAgreement ? 1 : 0);
    formData.append("terms_agreement", termsAgreement ? 1 : 0);
    formData.append("selected_docs", selectedDocs.join(", "));

    // Additional passengers
    const validPassengers = passengers.filter(p => p.name.trim() !== "" && p.contact.trim() !== "");
    formData.append("passengers", JSON.stringify(validPassengers));

    // Upload Files
    if (aadhaarFile) formData.append("aadhaar_file", aadhaarFile);
    if (dlFile) formData.append("driving_license_file", dlFile);
    if (otherDocFile) formData.append("other_doc_file", otherDocFile);

    try {
      const response = await fetch("http://localhost/AlaukikToursAndTravels/backend/routes/bookings.php?action=create", {
        method: "POST",
        body: formData
      });

      const data = await response.json();
      setIsLoading(false);

      if (data.success) {
        // Success alert bilingual
        alert("आपका बुकिंग अनुरोध सफलतापूर्वक सबमिट कर दिया गया है!\nहमारी टीम जल्द ही आपसे संपर्क करेगी।\n\nYour booking request has been submitted successfully!\nOur team will contact you shortly.");
        toast.success("बुकिंग अनुरोध सबमिट किया गया! / Booking request submitted!");
        
        // Reset state
        setFullName("");
        setFatherName("");
        setContactNo("");
        setAlternateNo("");
        setAadhaarNo("");
        setDrivingLicenseNo("");
        setTemporaryAddress("");
        setPermanentAddress("");
        setPassengers([]);
        setSelectedDocs([]);
        setStartDate("");
        setStartTime("");
        setEndDate("");
        setEndTime("");
        setJourneyFrom("");
        setJourneyTo("");
        setFuelType("without_fuel");
        setTransferAgreement(false);
        setDamageAgreement(false);
        setTermsAgreement(false);
        setAadhaarFile(null);
        setDlFile(null);
        setOtherDocFile(null);
      } else {
        toast.error(data.message || "बुकिंग सबमिट करने में विफल। / Failed to submit booking.");
      }
    } catch (err) {
      setIsLoading(false);
      toast.error("नेटवर्क त्रुटि। कृपया बाद में पुनः प्रयास करें। / Network error. Please try again later.");
      console.error(err);
    }
  };

  return (
    <div className="booknow-container">
      <div className="booknow-card">
        
        <div className="booknow-header">
          <h1>वाहन बुकिंग फॉर्म / Vehicle Booking Form</h1>
          <p>कृपया लग्जरी वाहन बुक करने के लिए फॉर्म को ध्यान से भरें। / Please fill out the form carefully to book your luxury vehicle.</p>
        </div>

        <form onSubmit={handleSubmit} noValidate>

          {/* Section 1: Personal Details */}
          <div className="form-section">
            <h3><User size={20} /> 1. व्यक्तिगत विवरण / Personal Details</h3>
            
            <div className="grid-2">
              <div className="form-group">
                <label>पूरा नाम / Full Name <span>*</span></label>
                <input 
                  type="text" 
                  className="form-control" 
                  placeholder="अपना पूरा नाम दर्ज करें / Enter your full name" 
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  required
                />
              </div>

              <div className="form-group">
                <label>पिता का नाम / Father's Name <span>*</span></label>
                <input 
                  type="text" 
                  className="form-control" 
                  placeholder="पिता का नाम दर्ज करें / Enter father's name" 
                  value={fatherName}
                  onChange={(e) => setFatherName(e.target.value)}
                  required
                />
              </div>
            </div>

            <div className="grid-2">
              <div className="form-group">
                <label>संपर्क नंबर / Contact Number <span>*</span></label>
                <input 
                  type="tel" 
                  className="form-control" 
                  placeholder="संपर्क नंबर दर्ज करें / Enter contact number" 
                  value={contactNo}
                  onChange={(e) => setContactNo(e.target.value)}
                  required
                />
              </div>

              <div className="form-group">
                <label>वैकल्पिक संपर्क नंबर / Alternate Contact Number</label>
                <input 
                  type="tel" 
                  className="form-control" 
                  placeholder="वैकल्पिक संपर्क नंबर दर्ज करें / Enter alternate contact number" 
                  value={alternateNo}
                  onChange={(e) => setAlternateNo(e.target.value)}
                />
              </div>
            </div>

            <div className="grid-2">
              <div className="form-group">
                <label>आधार संख्या / Aadhaar Number <span>*</span></label>
                <input 
                  type="text" 
                  className="form-control" 
                  placeholder="12-अंकीय आधार संख्या / 12-digit Aadhaar number" 
                  value={aadhaarNo}
                  onChange={(e) => setAadhaarNo(e.target.value)}
                  required
                />
              </div>

              <div className="form-group">
                <label>ड्राइविंग लाइसेंस संख्या / Driving License Number</label>
                <input 
                  type="text" 
                  className="form-control" 
                  placeholder="ड्राइविंग लाइसेंस संख्या दर्ज करें / Enter Driving License number" 
                  value={drivingLicenseNo}
                  onChange={(e) => setDrivingLicenseNo(e.target.value)}
                />
              </div>
            </div>

            <div className="form-group">
              <label>अस्थायी पता / Temporary Address <span>*</span></label>
              <textarea 
                className="form-control" 
                placeholder="अस्थायी पता दर्ज करें / Enter temporary address" 
                value={temporaryAddress}
                onChange={(e) => setTemporaryAddress(e.target.value)}
                required
              />
            </div>

            <div className="form-group">
              <label>स्थायी पता / Permanent Address</label>
              <textarea 
                className="form-control" 
                placeholder="स्थायी पता दर्ज करें / Enter permanent address" 
                value={permanentAddress}
                onChange={(e) => setPermanentAddress(e.target.value)}
              />
            </div>
          </div>

          {/* Section 2: Passenger Details */}
          <div className="form-section">
            <h3><Users size={20} /> 2. अतिरिक्त यात्री विवरण (अधिकतम 6) / Additional Passenger Details (Max 6)</h3>
            
            {passengers.map((passenger, index) => (
              <div className="passenger-row" key={index}>
                <div className="form-group">
                  <label>यात्री {index + 1} का नाम / Passenger {index + 1} Name</label>
                  <input 
                    type="text" 
                    className="form-control" 
                    placeholder="नाम दर्ज करें / Enter name"
                    value={passenger.name}
                    onChange={(e) => handlePassengerChange(index, "name", e.target.value)}
                  />
                </div>
                <div className="form-group">
                  <label>संपर्क नंबर / Contact Number</label>
                  <input 
                    type="tel" 
                    className="form-control" 
                    placeholder="संपर्क दर्ज करें / Enter contact"
                    value={passenger.contact}
                    onChange={(e) => handlePassengerChange(index, "contact", e.target.value)}
                  />
                </div>
                <button type="button" className="remove-passenger-btn" onClick={() => removePassenger(index)}>
                  <X size={18} />
                </button>
              </div>
            ))}

            {passengers.length < 6 && (
              <button type="button" className="add-passenger-btn" onClick={addPassenger}>
                + यात्री जोड़ें / + Add Passenger
              </button>
            )}
          </div>

          {/* Section 3: Required Verification Documents */}
          <div className="form-section">
            <h3><FileText size={20} /> 3. सत्यापन दस्तावेज (सटीक 2 चुनें) / Verification Documents (Select Exactly 2)</h3>
            
            <p style={{ fontSize: "13.5px", color: "#64748b", marginTop: "-10px", marginBottom: "15px" }}>
              सत्यापन के लिए आप जो 2 दस्तावेज़ प्रदान करेंगे, उन्हें चुनने के लिए कृपया चेक बॉक्स पर टिक करें। / Please tick the check boxes to select exactly 2 documents you will provide as verification.
            </p>

            <div className="checkbox-grid">
              {documentsList.map((doc) => {
                const isChecked = selectedDocs.includes(doc);
                return (
                  <label key={doc} className={`doc-checkbox-label ${isChecked ? "checked" : ""}`}>
                    <input 
                      type="checkbox" 
                      checked={isChecked}
                      onChange={() => handleDocCheckboxChange(doc)}
                    />
                    {documentsListHI[doc]}
                  </label>
                );
              })}
            </div>

            {selectedDocs.length > 0 && (
              <div className="dynamic-file-inputs">
                <div className="upload-group-title">चयनित दस्तावेज़ अपलोड करें: / Upload Selected Documents:</div>
                
                {selectedDocs.includes("Aadhaar Card") && (
                  <div className="file-input-wrapper">
                    <label>आधार कार्ड पीडीएफ या छवि / Aadhaar Card PDF or Image <span>*</span></label>
                    <input 
                      type="file" 
                      accept="image/*,application/pdf"
                      onChange={(e) => setAadhaarFile(e.target.files[0])}
                    />
                  </div>
                )}

                {selectedDocs.includes("Driving License") && (
                  <div className="file-input-wrapper">
                    <label>ड्राइविंग लाइसेंस पीडीएफ या छवि / Driving License PDF or Image <span>*</span></label>
                    <input 
                      type="file" 
                      accept="image/*,application/pdf"
                      onChange={(e) => setDlFile(e.target.files[0])}
                    />
                  </div>
                )}

                {/* If user checked other documents (Electricity Bill, Passport, Cheque) */}
                {selectedDocs.filter(d => d !== "Aadhaar Card" && d !== "Driving License").map((doc) => (
                  <div className="file-input-wrapper" key={doc}>
                    <label>{doc === "Electricity Bill" ? "बिजली बिल" : doc === "One Blank Cheque" ? "एक खाली चेक" : "पासपोर्ट"} पीडीएफ या छवि / {doc} PDF or Image <span>*</span></label>
                    <input 
                      type="file" 
                      accept="image/*,application/pdf"
                      onChange={(e) => setOtherDocFile(e.target.files[0])}
                    />
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Section 4: Rental Period */}
          <div className="form-section">
            <h3><Calendar size={20} /> 4. किराया अवधि और यात्रा विवरण / Rental Period & Journey Details</h3>
            
            <div className="grid-2">
              <div className="form-group">
                <label>पिकअप तिथि / Pickup Date <span>*</span></label>
                <input 
                  type="date" 
                  className="form-control" 
                  value={startDate}
                  onChange={(e) => setStartDate(e.target.value)}
                  required
                />
              </div>
              <div className="form-group">
                <label>पिकअप समय / Pickup Time <span>*</span></label>
                <input 
                  type="time" 
                  className="form-control" 
                  value={startTime}
                  onChange={(e) => setStartTime(e.target.value)}
                  required
                />
              </div>
            </div>

            <div className="grid-2">
              <div className="form-group">
                <label>वापसी तिथि / Return Date <span>*</span></label>
                <input 
                  type="date" 
                  className="form-control" 
                  value={endDate}
                  onChange={(e) => setEndDate(e.target.value)}
                  required
                />
              </div>
              <div className="form-group">
                <label>वापसी समय / Return Time <span>*</span></label>
                <input 
                  type="time" 
                  className="form-control" 
                  value={endTime}
                  onChange={(e) => setEndTime(e.target.value)}
                  required
                />
              </div>
            </div>

            <div className="grid-2">
              <div className="form-group">
                <label>यात्रा कहाँ से / Journey From <span>*</span></label>
                <input 
                  type="text" 
                  className="form-control" 
                  placeholder="प्रारंभिक शहर / Starting city" 
                  value={journeyFrom}
                  onChange={(e) => setJourneyFrom(e.target.value)}
                  required
                />
              </div>
              <div className="form-group">
                <label>यात्रा कहाँ तक / Journey To <span>*</span></label>
                <input 
                  type="text" 
                  className="form-control" 
                  placeholder="गंतव्य शहर / Destination city" 
                  value={journeyTo}
                  onChange={(e) => setJourneyTo(e.target.value)}
                  required
                />
              </div>
            </div>

            <div className="form-group">
              <label>फ्री किलोमीटर ईंधन विकल्प / Free Kilometer Fuel Option <span>*</span></label>
              <div className="fuel-options">
                <label className="fuel-radio-label">
                  <input 
                    type="radio" 
                    name="fuel_type" 
                    value="without_fuel"
                    checked={fuelType === "without_fuel"}
                    onChange={() => setFuelType("without_fuel")}
                  />
                  बिना ईंधन के / Without Fuel
                </label>
                <label className="fuel-radio-label">
                  <input 
                    type="radio" 
                    name="fuel_type" 
                    value="with_fuel"
                    checked={fuelType === "with_fuel"}
                    onChange={() => setFuelType("with_fuel")}
                  />
                  ईंधन के साथ / With Fuel
                </label>
              </div>
            </div>
          </div>

          {/* Section 5: Security Deposit */}
          <div className="form-section">
            <h3><ShieldCheck size={20} /> 5. सुरक्षा जमा राशि / Security Deposit</h3>
            <div className="deposit-box">
              <span>आवश्यक प्रतिदेय सुरक्षा जमा राशि / Required Refundable Security Deposit</span>
              <strong>₹ {depositAmount.toLocaleString("en-IN")}</strong>
            </div>
          </div>

          {/* Section 6: Agreement & Terms */}
          <div className="form-section">
            <h3><FileCheck size={20} /> 6. नियम एवं शर्तें / Agreement & Terms</h3>
            
            <label className="agreement-item">
              <input 
                type="checkbox" 
                checked={transferAgreement} 
                onChange={(e) => setTransferAgreement(e.target.checked)}
              />
              <span>मैं सहमत हूँ कि किराए पर लिया गया चार पहिया वाहन किसी अन्य व्यक्ति को स्थानांतरित नहीं किया जा सकता है। / I agree that the rented four-wheeler vehicle cannot be transferred to any other person. <span>*</span></span>
            </label>

            <label className="agreement-item">
              <input 
                type="checkbox" 
                checked={damageAgreement} 
                onChange={(e) => setDamageAgreement(e.target.checked)}
              />
              <span>मैं समझता हूँ कि दुर्घटना, क्षति, टूट-फूट या किसी अन्य समस्या के मामले में, सुरक्षा जमा राशि तुरंत वापस नहीं की जाएगी और वाहन निरीक्षण में 48 घंटे तक लग सकते हैं। / I understand that in case of accident, damage, breakage, or any other issue, the security deposit may not be refunded immediately and vehicle inspection may take up to 48 hours. <span>*</span></span>
            </label>

            <label className="agreement-item">
              <input 
                type="checkbox" 
                checked={termsAgreement} 
                onChange={(e) => setTermsAgreement(e.target.checked)}
              />
              <span>मैंने किराए की सभी नियम और शर्तें पढ़ ली हैं और उनका पालन करने के लिए सहमत हूँ। / I have read all rental terms and conditions and agree to follow them. <span>*</span></span>
            </label>
          </div>

          {/* Submit Action */}
          <button 
            type="submit" 
            className="submit-booking-btn"
            disabled={isLoading}
          >
            {isLoading ? (
              <div className="spinner"></div>
            ) : (
              "अभी वाहन बुक करें / Book Vehicle Now"
            )}
          </button>

        </form>
      </div>
    </div>
  );
}

export default BookNow;
