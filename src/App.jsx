import { useState } from 'react';
import './App.css';

function Header({ language, setLanguage }) {
  return (
    <header className="header">
      <div className="logo">
        <h1>NEWS<span>PORTAL</span></h1>
        <p>
          {language === 'te'
            ? 'మీ వార్తలు. మీ గొంతు.'
            : 'Your News. Your Voice.'}
        </p>
      </div>

      <div className="language">
        <button
          onClick={() => setLanguage('en')}
          className={language === 'en' ? 'active' : ''}
        >
          English
        </button>

        <button
          onClick={() => setLanguage('te')}
          className={language === 'te' ? 'active' : ''}
        >
          తెలుగు
        </button>
      </div>
    </header>
  );
}

function Navigation({ language }) {
  const categories = {
    en: [
      'Home', 'India', 'World', 'Telangana',
      'Politics', 'Business', 'Technology',
      'Sports', 'Entertainment'
    ],
    te: [
      'హోమ్', 'జాతీయం', 'అంతర్జాతీయం', 'తెలంగాణ',
      'రాజకీయాలు', 'వ్యాపారం', 'సాంకేతికత',
      'క్రీడలు', 'వినోదం'
    ]
  };

  return (
    <nav className="navigation">
      {categories[language].map((category) => (
        <a key={category} href="#">
          {category}
        </a>
      ))}
    </nav>
  );
}

function BreakingNews({ language }) {
  return (
    <div className="breaking-news">
      <strong>
        {language === 'te' ? 'తాజా వార్తలు' : 'BREAKING NEWS'}
      </strong>

      <span>
        {language === 'te'
          ? 'న్యూస్ పోర్టల్‌కు స్వాగతం – తాజా వార్తలు, ముఖ్యమైన అప్‌డేట్స్ మీకోసం!'
          : 'Welcome to News Portal – Latest updates from India and around the world!'}
      </span>
    </div>
  );
}

function NewsCard({ category, title, description, image, readMore }) {
  return (
    <article className="news-card">
      <img src={image} alt={title} />

      <div className="news-content">
        <small>{category}</small>
        <h3>{title}</h3>
        <p>{description}</p>
        <a href="#">{readMore}</a>
      </div>
    </article>
  );
}

function FeaturedNews({ language }) {
  const isTelugu = language === 'te';

  return (
    <section className="featured-section">
      <h2>
        {isTelugu ? 'ముఖ్య వార్తలు' : 'Top Stories'}
      </h2>

      <div className="featured-card">
        <img
          src="https://images.unsplash.com/photo-1504711434969-e33886168f5c?w=1200"
          alt="Newspaper and news"
        />

        <div className="featured-content">
          <span className="category-label">
            {isTelugu ? 'ప్రధాన వార్త' : 'TOP STORY'}
          </span>

          <h2>
            {isTelugu
              ? 'మీ కొత్త డిజిటల్ వార్తా ప్రపంచానికి స్వాగతం'
              : 'Welcome to Your New Digital News Destination'}
          </h2>

          <p>
            {isTelugu
              ? 'భారతదేశం మరియు ప్రపంచవ్యాప్తంగా తాజా వార్తలు, ముఖ్యమైన పరిణామాలు తెలుసుకోండి.'
              : 'Stay informed with the latest updates, breaking stories and important developments from India and across the world.'}
          </p>

          <a href="#">
            {isTelugu ? 'పూర్తి వార్త చదవండి →' : 'Read Full Story →'}
          </a>
        </div>
      </div>
    </section>
  );
}

function LatestNews({ language }) {
  const isTelugu = language === 'te';

  const news = [
    {
      category: isTelugu ? 'జాతీయం' : 'India',
      title: isTelugu ? 'భారతదేశంలోని తాజా పరిణామాలు' : 'Latest Updates From Across India',
      description: isTelugu
        ? 'దేశవ్యాప్తంగా జాతీయ వార్తలు, ప్రభుత్వ నిర్ణయాలు మరియు ముఖ్యమైన పరిణామాలు తెలుసుకోండి.'
        : 'Get the latest national news, government updates and important developments.',
      image: 'https://images.unsplash.com/photo-1524492412937-b28074a5d7da?w=600'
    },
    {
      category: isTelugu ? 'సాంకేతికత' : 'Technology',
      title: isTelugu ? 'ప్రపంచాన్ని మార్చుతున్న కృత్రిమ మేధస్సు' : 'Artificial Intelligence Is Changing the World',
      description: isTelugu
        ? 'AI, సాంకేతికత మరియు నూతన ఆవిష్కరణల తాజా విశేషాలు.'
        : 'Explore the latest developments in AI, technology and innovation.',
      image: 'https://images.unsplash.com/photo-1677442136019-21780ecad995?w=600'
    },
    {
      category: isTelugu ? 'వ్యాపారం' : 'Business',
      title: isTelugu ? 'వ్యాపార మరియు స్టాక్ మార్కెట్ వార్తలు' : 'Business and Stock Market Updates',
      description: isTelugu
        ? 'వ్యాపార ధోరణులు, ఆర్థిక మార్కెట్లు మరియు ఆర్థిక వ్యవస్థ గురించి తెలుసుకోండి.'
        : 'Stay updated with business trends, financial markets and the economy.',
      image: 'https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?w=600'
    },
    {
      category: isTelugu ? 'ప్రపంచం' : 'World',
      title: isTelugu ? 'అంతర్జాతీయ వార్తలు మరియు ప్రపంచ పరిణామాలు' : 'International News and Global Developments',
      description: isTelugu
        ? 'ప్రపంచవ్యాప్తంగా జరుగుతున్న ముఖ్యమైన సంఘటనలు మరియు పరిణామాలు.'
        : 'Important international events and updates from around the world.',
      image: 'https://images.unsplash.com/photo-1529107386315-e1a2ed48a620?w=600'
    },
    {
      category: isTelugu ? 'క్రీడలు' : 'Sports',
      title: isTelugu ? 'తాజా క్రీడలు మరియు క్రికెట్ వార్తలు' : 'Latest Sports and Cricket News',
      description: isTelugu
        ? 'క్రికెట్, ఫుట్‌బాల్ మరియు ఇతర ప్రధాన క్రీడా వార్తలను తెలుసుకోండి.'
        : 'Follow cricket, football and other major sporting events.',
      image: 'https://images.unsplash.com/photo-1540747913346-19e32dc3e97e?w=600'
    },
    {
      category: isTelugu ? 'తెలంగాణ' : 'Telangana',
      title: isTelugu ? 'తెలంగాణ మరియు హైదరాబాద్ వార్తలు' : 'Telangana and Hyderabad News',
      description: isTelugu
        ? 'హైదరాబాద్ మరియు తెలంగాణ అంతటా ముఖ్యమైన వార్తలు తెలుసుకోండి.'
        : 'Get important updates from Hyderabad and across Telangana.',
      image: 'https://images.unsplash.com/photo-1567157577867-05ccb1388e66?w=600'
    }
  ];

  return (
    <section className="latest-news">
      <div className="section-heading">
        <h2>
          {isTelugu ? 'తాజా వార్తలు' : 'Latest News'}
        </h2>

        <a href="#">
          {isTelugu ? 'అన్నీ చూడండి →' : 'View All →'}
        </a>
      </div>

      <div className="news-container">
        {news.map((item, index) => (
          <NewsCard
            key={index}
            category={item.category}
            title={item.title}
            description={item.description}
            image={item.image}
            readMore={isTelugu ? 'మరింత చదవండి →' : 'Read More →'}
          />
        ))}
      </div>
    </section>
  );
}

function Footer({ language }) {
  const isTelugu = language === 'te';

  return (
    <footer className="footer">
      <h2>NEWS PORTAL</h2>

      <p>
        {isTelugu
          ? 'మీ వార్తలు. మీ గొంతు.'
          : 'Your News. Your Voice.'}
      </p>

      <p>
        {isTelugu
          ? '© 2026 న్యూస్ పోర్టల్. అన్ని హక్కులు ప్రత్యేకించబడ్డాయి.'
          : '© 2026 News Portal. All rights reserved.'}
      </p>
    </footer>
  );
}

function App() {
  const [language, setLanguage] = useState('te');

  return (
    <div className="app">
      <Header language={language} setLanguage={setLanguage} />
      <Navigation language={language} />
      <BreakingNews language={language} />
      <FeaturedNews language={language} />
      <LatestNews language={language} />
      <Footer language={language} />
    </div>
  );
}

export default App;
