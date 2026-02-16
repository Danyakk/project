import logo from './logo.svg';
import './App.css';
import { FavMovie } from './components/Movie/Movie'; 
import { Person } from './components/personalPage/personalPage'; 
import { ClockGroup } from './components/time/time';
import { Group } from './components/pet/pet';

function App() {
  return (
    <div className="App">
      <FavMovie />
      <Person />
       <ClockGroup />
       <Group/>
    </div>
  );
}

export default App;