import Hero from '../components/Hero';
import Resume from '../components/Resume';
import Projects from '../components/Projects';
import Footer from '../components/Footer';

const Home = () => {
  return (
    <>
      <main id="main-content" tabIndex={-1}>
        <Hero />
        <Resume />
        <Projects />
      </main>
      <Footer />
    </>
  );
};

export default Home;
