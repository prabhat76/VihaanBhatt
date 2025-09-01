import React from 'react';

const Gallery: React.FC = () => {
  const featuredImages = [
    {
      id: 1,
      src: 'https://images.unsplash.com/photo-1519741497674-611481863552?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80',
      alt: 'Romantic wedding moment'
    },
    {
      id: 2,
      src: 'https://images.unsplash.com/photo-1594736797933-d0b22d6ac0ad?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80',
      alt: 'Bride getting ready'
    },
    {
      id: 3,
      src: 'https://images.unsplash.com/photo-1511285560929-80b456fea0bc?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80',
      alt: 'Beautiful ceremony'
    }
  ];

  return (
    <section className="gallery-section">
      <div className="container">
        <h2>Featured Work</h2>
        <p className="gallery-subtitle">A glimpse into our wedding photography</p>
        
        <div className="gallery-grid">
          {featuredImages.map((image) => (
            <div key={image.id} className="gallery-item">
              <img 
                src={image.src} 
                alt={image.alt}
                loading="lazy"
              />
            </div>
          ))}
        </div>
        
        <div className="gallery-cta">
          <a href="/portfolio" className="cta-button">View Full Portfolio</a>
        </div>
      </div>
    </section>
  );
};

export default Gallery;
