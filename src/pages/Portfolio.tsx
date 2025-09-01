import React from 'react';

const Portfolio: React.FC = () => {
  const portfolioImages = [
    {
      id: 1,
      src: 'https://images.unsplash.com/photo-1519741497674-611481863552?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      alt: 'Bride and groom first dance',
      category: 'ceremony'
    },
    {
      id: 2,
      src: 'https://images.unsplash.com/photo-1606216794074-735e91aa2c92?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      alt: 'Wedding rings detail shot',
      category: 'details'
    },
    {
      id: 3,
      src: 'https://images.unsplash.com/photo-1594736797933-d0b22d6ac0ad?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      alt: 'Bride getting ready',
      category: 'preparation'
    },
    {
      id: 4,
      src: 'https://images.unsplash.com/photo-1511285560929-80b456fea0bc?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      alt: 'Wedding ceremony outdoor',
      category: 'ceremony'
    },
    {
      id: 5,
      src: 'https://images.unsplash.com/photo-1465495976277-4387d4b0e4a6?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      alt: 'Wedding reception party',
      category: 'reception'
    },
    {
      id: 6,
      src: 'https://images.unsplash.com/photo-1583939003579-730e3918a45a?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      alt: 'Couple portrait sunset',
      category: 'portraits'
    },
    {
      id: 7,
      src: 'https://images.unsplash.com/photo-1522673607200-164d1b6ce486?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      alt: 'Wedding bouquet details',
      category: 'details'
    },
    {
      id: 8,
      src: 'https://images.unsplash.com/photo-1460978812857-470ed1c77af0?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      alt: 'Wedding party group photo',
      category: 'group'
    },
    {
      id: 9,
      src: 'https://images.unsplash.com/photo-1518568814500-bf0f8d125f46?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      alt: 'Bride walking down aisle',
      category: 'ceremony'
    }
  ];

  return (
    <section className="portfolio-section">
      <div className="container">
        <h2>Wedding Portfolio</h2>
        <p className="portfolio-subtitle">Capturing love stories, one frame at a time</p>
        
        <div className="portfolio-grid">
          {portfolioImages.map((image) => (
            <div key={image.id} className="portfolio-item">
              <img 
                src={image.src} 
                alt={image.alt}
                loading="lazy"
              />
              <div className="portfolio-overlay">
                <span className="portfolio-category">{image.category}</span>
              </div>
            </div>
          ))}
        </div>
        
        <div className="portfolio-cta">
          <p>Want to see more? Let's discuss your wedding photography needs!</p>
          <a href="/booking" className="cta-button">Book a Consultation</a>
        </div>
      </div>
    </section>
  );
};

export default Portfolio;
