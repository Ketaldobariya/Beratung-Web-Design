import './App.css';
import Footer from './component/footer';
import Header from './component/header';
import Homepage from './routes/homepage';
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
function App() {
  return (
    <div >
      <Header/>
      <Homepage/>
      <Footer/>
    </div>
  );
}

export default App;
