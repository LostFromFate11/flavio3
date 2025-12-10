import { registerRootComponent } from 'expo';

import App from './App';
import SecondScreen from './SecondScreen';
// import ThirdScreen from './ThirdScreen';
import ThirdScreen from './ThirdScreen';

// registerRootComponent calls AppRegistry.registerComponent('main', () => App);
// It also ensures that whether you load the app in Expo Go or in a native build,
// the environment is set up appropriately
registerRootComponent(SecondScreen);

