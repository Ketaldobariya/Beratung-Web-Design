import './App.css';
import Footer from './component/footer';
import Header from './component/header';
import Homepage from './routes/homepage';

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
