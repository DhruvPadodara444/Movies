import 'bootstrap/dist/css/bootstrap.min.css';
// import Body from './Components/Body/Body';
import RouterComponent  from './Route';
import { Toaster } from 'react-hot-toast';

function App() {
  return (
    <div>
      <RouterComponent />
      <Toaster />
      {/* <Body /> */}
    </div>
  );
}

export default App;
