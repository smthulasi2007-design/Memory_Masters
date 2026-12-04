// import React from 'react';
// import { View, Text, StyleSheet } from 'react-native';

// export default function SplashScreen() {
//   return (
//     <View style={styles.container}>
//       <Text style={styles.logo}>👊</Text>
//       <Text style={styles.title}>JANKEN</Text>
//       <Text style={styles.subtitle}>Rock Paper Scissors</Text>
//     </View>
//   );
// }

// const styles = StyleSheet.create({
//   container: {
//     flex: 1,
//     backgroundColor: '#3b183b',
//     justifyContent: 'center',
//     alignItems: 'center',
//   },
//   logo: {
//     fontSize: 90,
//   },
//   title: {
//     fontSize: 32,
//     fontWeight: 'bold',
//     color: 'white',
//     marginTop: 15,
//   },
//   subtitle: {
//     color: 'white',
//     marginTop: 10,
//   },
// });

// import React from 'react';
// import {
//   View,
//   Text,
//   StyleSheet,
//   Image
// } from 'react-native';

// export default function SplashScreen() {
//   return (
//     <View style={styles.container}>

//       <View style={styles.logo}>
//         <Image source={require('../assets/booklogo.png')} width={20} height={50} />
//       </View>

//       <Text style={styles.title}>BookBuddy</Text>

//       <Text style={styles.tagline}>
//         Every book has a story.
//       </Text>

//       <Text style={styles.bottom}>
//         YOUR NEXT CHAPTER STARTS HERE
//       </Text>

//     </View>
//   );
// }

// const styles = StyleSheet.create({

//   container: {
//     flex: 1,
//     backgroundColor: '#30234A',
//     justifyContent: 'center',
//     alignItems: 'center',
//   },

//   logo: {
//     width: 20,
//     height: 50,
//     backgroundColor: '#F5D9A8',
//     borderRadius: 35,
//     justifyContent: 'center',
//     alignItems: 'center',
//     marginBottom: 20,
//   },

//   book: {
//     fontSize: 55,
//   },

//   title: {
//     fontSize: 36,
//     fontWeight: 'bold',
//     color: '#FFFFFF',
//     letterSpacing: 1,
//   },

//   tagline: {
//     fontSize: 16,
//     color: '#E4D9F5',
//     marginTop: 10,
//   },

//   bottom: {
//     position: 'absolute',
//     bottom: 55,
//     fontSize: 11,
//     color: '#D9C9EE',
//     letterSpacing: 2,
//   },

// });


import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export default function SplashScreen() {
  return (
    <View style={styles.container}>

      <Text style={styles.logo}>🧠 🃏</Text>

      <Text style={styles.title}>
        MEMORY MASTERS
      </Text>

      <Text style={styles.subtitle}>
        Test Your Memory!
      </Text>

      <Text style={styles.description}>
        Flip it! Match it! Win it!
      </Text>

    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#3b083f',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  logo: {
    fontSize: 65,
    marginBottom: 25,
  },
  title: {
    color: 'white',
    fontSize: 28,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 15,
  },
  subtitle: {
    color: '#FFD700',
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 15,
  },
  description: {
    color: 'white',
    fontSize: 16,
    textAlign: 'center',
  },
});