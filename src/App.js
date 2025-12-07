import WelcomeMessage from "./components/WelcomeMessage";
import Header from "./components/Header";
import Footer from "./components/Footer";
import Greeting from "./components/Greeting";
import Counter from "./components/Counter";
import ToggleText from "./components/ToggleText";
import LiveInput from "./components/LiveInput";
import FruitList from "./components/FruitList";
import AddItemList from "./components/AddItemList";
import LoginForm from "./components/LoginForm";
import "./App.css";

function App() {
  return (
    <div>
      <WelcomeMessage />
      <Header />
      <Greeting name="Labii" />
      <Counter />
      <ToggleText />
      <LiveInput />
      <FruitList />
      <AddItemList />
      <LoginForm />
      <Footer />
    </div>
  );
}

export default App;
