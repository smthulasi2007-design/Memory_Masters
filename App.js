// import { useState, useEffect } from 'react';
// import SplashScreen from './Components/SplashScreen';
// import Home from './Components/Home';
// import Game from './Components/Game';

// export default function App() {

//   const [loading, setLoading] = useState(true);
//   const [screen, setScreen] = useState('home');

//   useEffect(() => {
//     const timer = setTimeout(() => {
//       setLoading(false);
//     }, 10000);

//     return () => clearTimeout(timer);
//   }, []);

//   if (loading) {
//   return <SplashScreen />;
// }

// return (
//   <>
//     {screen === 'home' ? (
//       <Home onPlay={() => setScreen('game')} />
//     ) : (
//       <Game onBack={() => setScreen('home')} />
//     )}
//   </>
// );
// }



// import React, { useState, useEffect } from 'react';
// import { View } from 'react-native';

// import SplashScreen from './Components/SplashScreen';
// import Home from './Components/Home';
// import Game from './Components/Game';

// export default function App() {

//   const [loading, setLoading] = useState(true);
//   const [screen, setScreen] = useState('home');

//   useEffect(() => {
//     const timer = setTimeout(() => {
//       setLoading(false);
//     }, 3000);

//     return () => clearTimeout(timer);
//   }, []);

//   if (loading) {
//     return <SplashScreen />;
//   }

//   return (
//     <View style={{ flex: 1 }}>
//       {screen === 'home' ? (
//         <Home
//           onPlay={() => setScreen('game')}
//         />
//       ) : (
//         <Game
//           onBack={() => setScreen('home')}
//         />
//       )}
//     </View>
//   );
// }



// import React, { useState, useEffect } from 'react';

// import SplashScreen from './Components/SplashScreen';
// import Home from './Components/Home';
// import Game from './Components/Game';

// export default function App() {

//   const [loading, setLoading] = useState(true);
//   const [screen, setScreen] = useState('home');

//   useEffect(() => {
//     const timer = setTimeout(() => {
//       setLoading(false);
//     }, 2500);

//     return () => clearTimeout(timer);
//   }, []);

//   if (loading) {
//     return <SplashScreen />;
//   }

//   return (
//     <>
//       {screen === 'home' ? (
//         <Home onPlay={() => setScreen('game')} />
//       ) : (
//         <Game onBack={() => setScreen('home')} />
//       )}
//     </>
//   );
// }


import React, { useState, useEffect } from 'react';

import SplashScreen from './Components/SplashScreen';
import Home from './Components/Home';
import Game from './Components/Game';

export default function App() {

  const [loading, setLoading] = useState(true);
  const [screen, setScreen] = useState('home');
  const [gameMode, setGameMode] = useState('computer');

  useEffect(() => {

    const timer = setTimeout(() => {
      setLoading(false);
    }, 2500);

    return () => clearTimeout(timer);

  }, []);

  if (loading) {
    return <SplashScreen />;
  }

  return (

    <>
      {screen === 'home' ? (

        <Home
          onPlay={(mode) => {
            setGameMode(mode);
            setScreen('game');
          }}
        />

      ) : (

        <Game
          mode={gameMode}
          onBack={() => setScreen('home')}
        />

      )}
    </>

  );

}