import React, { useState } from 'react';

interface BookingFormData {
  name: string;
  email: string;
  phone: string;
  weddingDate: string;
  venue: string;
  guestCount: string;
  package: string;
  message: string;
}

const BookingForm: React.FC = () => {
  const [formData, setFormData] = useState<BookingFormData>({
    name: '',
    email: '',
    phone: '',
    weddingDate: '',
    venue: '',
    guestCount: '',
    package: '',
    message: ''
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Booking form submitted:', formData);
    // Here you would typically send the data to your backend
    alert('Thank you! Your booking inquiry has been submitted. We\'ll get back to you soon!');
  };

  return (
    <section className="booking-section">
      <div className="container">
        <h2>Book Your Wedding Photography</h2>
        <p className="booking-subtitle">Let's capture your special day together</p>
        
        <form onSubmit={handleSubmit} className="booking-form">
          <div className="form-row">
            <div className="form-group">
              <label htmlFor="name">Full Name *</label>
              <input
                type="text"
                id="name"
                name="name"
                value={formData.name}
                onChange={handleChange}
                required
              />
            </div>
            
            <div className="form-group">
              <label htmlFor="email">Email *</label>
              <input
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                required
              />
            </div>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label htmlFor="phone">Phone Number</label>
              <input
                type="tel"
                id="phone"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
              />
            </div>
            
            <div className="form-group">
              <label htmlFor="weddingDate">Wedding Date *</label>
              <input
                type="date"
                id="weddingDate"
                name="weddingDate"
                value={formData.weddingDate}
                onChange={handleChange}
                required
              />
            </div>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label htmlFor="venue">Venue</label>
              <input
                type="text"
                id="venue"
                name="venue"
                value={formData.venue}
                onChange={handleChange}
                placeholder="Wedding venue location"
              />
            </div>
            
            <div className="form-group">
              <label htmlFor="guestCount">Guest Count</label>
              <input
                type="number"
                id="guestCount"
                name="guestCount"
                value={formData.guestCount}
                onChange={handleChange}
                placeholder="Approximate number of guests"
              />
            </div>
          </div>

          <div className="form-group">
            <label htmlFor="package">Photography Package</label>
            <select
              id="package"
              name="package"
              value={formData.package}
              onChange={handleChange}
            >
              <option value="">Select a package</option>
              <option value="essential">Essential Package (4 hours)</option>
              <option value="premium">Premium Package (8 hours)</option>
              <option value="luxury">Luxury Package (Full day + engagement)</option>
              <option value="custom">Custom Package</option>
            </select>
          </div>

          <div className="form-group">
            <label htmlFor="message">Tell us about your vision</label>
            <textarea
              id="message"
              name="message"
              value={formData.message}
              onChange={handleChange}
              rows={4}
              placeholder="Share your wedding vision, special requests, or any questions you have..."
            />
          </div>

          <button type="submit" className="booking-submit-btn">
            Send Booking Inquiry
          </button>
        </form>
      </div>
    </section>
  );
};

export default BookingForm;
