// import React from 'react';
// import {
//   View,
//   Text,
//   TouchableOpacity,
//   StyleSheet
// } from 'react-native';

// export default function Home({ onPlay }) {
//   return (
//     <View style={styles.container}>

//       <Text style={styles.emoji}>✊ ✋ ✌️</Text>

//       <Text style={styles.title}>
//         Rock Paper Scissors
//       </Text>

//       <Text style={styles.subtitle}>
//         Are you ready to play?
//       </Text>

//       <TouchableOpacity
//         style={styles.button}
//         onPress={onPlay}
//       >
//         <Text style={styles.buttonText}>PLAY GAME</Text>
//       </TouchableOpacity>

//     </View>
//   );
// }

// const styles = StyleSheet.create({
//   container: {
//     flex: 1,
//     backgroundColor: '#3b083f',
//     justifyContent: 'center',
//     alignItems: 'center',
//     padding: 20,
//   },
//   emoji: {
//     fontSize: 55,
//     marginBottom: 25,
//   },
//   title: {
//     color: 'white',
//     fontSize: 28,
//     fontWeight: 'bold',
//     textAlign: 'center',
//   },
//   subtitle: {
//     color: '#DDDDDD',
//     marginTop: 15,
//     fontSize: 16,
//   },
//   button: {
//     backgroundColor: '#EB5B00',
//     paddingVertical: 15,
//     paddingHorizontal: 45,
//     borderRadius: 12,
//     marginTop: 40,
//   },
//   buttonText: {
//     color: 'white',
//     fontSize: 18,
//     fontWeight: 'bold',
//   },
// });

// import React, { useState } from 'react';

// import {
//   View,
//   Text,
//   ScrollView,
//   TextInput,
//   TouchableOpacity,
//   StyleSheet
// } from 'react-native';

// const books = [
//   {
//     id: 1,
//     title: 'The Silent Patient',
//     author: 'Alex Michaelides',
//     category: 'Mystery',
//     emoji: '🔍',
//     color: '#E8D5C4',
//     rating: '4.8'
//   },
//   {
//     id: 2,
//     title: 'Atomic Habits',
//     author: 'James Clear',
//     category: 'Self Help',
//     emoji: '🌱',
//     color: '#D5E6D1',
//     rating: '4.9'
//   },
//   {
//     id: 3,
//     title: 'The Alchemist',
//     author: 'Paulo Coelho',
//     category: 'Fiction',
//     emoji: '✨',
//     color: '#F4D9A8',
//     rating: '4.7'
//   },
//   {
//     id: 4,
//     title: 'Ikigai',
//     author: 'Hector Garcia',
//     category: 'Self Help',
//     emoji: '🌸',
//     color: '#E9D5E9',
//     rating: '4.6'
//   }
// ];

// const categories = [
//   'All',
//   'Fiction',
//   'Mystery',
//   'Self Help'
// ];

// export default function Home() {

//   const [search, setSearch] = useState('');
//   const [selected, setSelected] = useState('All');
//   const [favorites, setFavorites] = useState([]);

//   const filteredBooks = books.filter(book => {

//     const matchesSearch =
//       book.title.toLowerCase().includes(search.toLowerCase());

//     const matchesCategory =
//       selected === 'All' || book.category === selected;

//     return matchesSearch && matchesCategory;
//   });

//   const toggleFavorite = (id) => {

//     if (favorites.includes(id)) {
//       setFavorites(favorites.filter(item => item !== id));
//     } else {
//       setFavorites([...favorites, id]);
//     }

//   };

//   return (

//     <ScrollView
//       style={styles.container}
//       showsVerticalScrollIndicator={false}
//     >

//       {/* Header */}

//       <View style={styles.header}>

//         <View>
//           <Text style={styles.greeting}>
//             HELLO, READER 👋
//           </Text>

//           <Text style={styles.heading}>
//             Find Your Next
//           </Text>

//           <Text style={styles.heading}>
//             Favourite Book.
//           </Text>
//         </View>

//         <View style={styles.profile}>
//           <Text style={{ fontSize: 25 }}>👤</Text>
//         </View>

//       </View>

//       {/* Search */}

//       <TextInput
//         style={styles.search}
//         placeholder="🔍  Search books or authors..."
//         placeholderTextColor="#999"
//         value={search}
//         onChangeText={setSearch}
//       />

//       {/* Daily Quote */}

//       <View style={styles.quote}>

//         <Text style={styles.quoteLabel}>
//           ✨ DAILY READING QUOTE
//         </Text>

//         <Text style={styles.quoteText}>
//           "A reader lives a thousand lives
//           before he dies."
//         </Text>

//         <Text style={styles.quoteAuthor}>
//           — George R.R. Martin
//         </Text>

//       </View>

//       {/* Categories */}

//       <Text style={styles.sectionTitle}>
//         Explore Categories
//       </Text>

//       <ScrollView
//         horizontal
//         showsHorizontalScrollIndicator={false}
//       >

//         {categories.map(category => (

//           <TouchableOpacity
//             key={category}
//             style={[
//               styles.category,
//               selected === category && styles.activeCategory
//             ]}
//             onPress={() => setSelected(category)}
//           >

//             <Text style={[
//               styles.categoryText,
//               selected === category && styles.activeText
//             ]}>
//               {category}
//             </Text>

//           </TouchableOpacity>

//         ))}

//       </ScrollView>

//       {/* Featured Book */}

//       <Text style={styles.sectionTitle}>
//         📖 Book of the Day
//       </Text>

//       <View style={styles.featured}>

//         <View style={styles.featuredCover}>
//           <Text style={{ fontSize: 55 }}>🌻</Text>
//         </View>

//         <View style={{ flex: 1 }}>
//           <Text style={styles.featuredTag}>
//             TODAY'S PICK
//           </Text>

//           <Text style={styles.featuredTitle}>
//             The Art of Being Happy
//           </Text>

//           <Text style={styles.featuredAuthor}>
//             A little inspiration for every day.
//           </Text>

//           <Text style={styles.rating}>
//             ⭐ 4.9 / 5
//           </Text>
//         </View>

//       </View>

//       {/* Book Collection */}

//       <Text style={styles.sectionTitle}>
//         📚 Discover Books
//       </Text>

//       <View style={styles.bookGrid}>

//         {filteredBooks.map(book => (

//           <View
//             key={book.id}
//             style={styles.bookCard}
//           >

//             <View style={[
//               styles.cover,
//               { backgroundColor: book.color }
//             ]}>

//               <Text style={styles.coverEmoji}>
//                 {book.emoji}
//               </Text>

//               <TouchableOpacity
//                 style={styles.heart}
//                 onPress={() => toggleFavorite(book.id)}
//               >

//                 <Text style={{ fontSize: 19 }}>
//                   {favorites.includes(book.id) ? '❤️' : '🤍'}
//                 </Text>

//               </TouchableOpacity>

//             </View>

//             <Text style={styles.bookTitle}>
//               {book.title}
//             </Text>

//             <Text style={styles.author}>
//               {book.author}
//             </Text>

//             <Text style={styles.rating}>
//               ⭐ {book.rating}
//             </Text>

//           </View>

//         ))}

//       </View>

//       {filteredBooks.length === 0 && (
//         <Text style={styles.empty}>
//           No books found. Try another search!
//         </Text>
//       )}

//       {/* Favourite Section */}

//       <Text style={styles.sectionTitle}>
//         ❤️ My Favourite Books
//       </Text>

//       <Text style={styles.favouriteText}>
//         {favorites.length === 0
//           ? 'Tap the heart on a book to add it to your favourites.'
//           : `${favorites.length} book(s) added to your favourites.`}
//       </Text>

//       <View style={styles.footer}>
//         <Text style={styles.footerText}>
//           Made with ❤️ for Book Lovers
//         </Text>
//       </View>

//     </ScrollView>

//   );
// }

// const styles = StyleSheet.create({

//   container: {
//     flex: 1,
//     backgroundColor: '#FAF7F2',
//     paddingHorizontal: 20,
//   },

//   header: {
//     flexDirection: 'row',
//     justifyContent: 'space-between',
//     alignItems: 'center',
//     marginTop: 55,
//     marginBottom: 22,
//   },

//   greeting: {
//     color: '#9277B5',
//     fontSize: 12,
//     fontWeight: 'bold',
//     letterSpacing: 2,
//   },

//   heading: {
//     fontSize: 26,
//     fontWeight: 'bold',
//     color: '#30234A',
//   },

//   profile: {
//     backgroundColor: '#E9DDF4',
//     width: 52,
//     height: 52,
//     borderRadius: 18,
//     justifyContent: 'center',
//     alignItems: 'center',
//   },

//   search: {
//     backgroundColor: '#FFFFFF',
//     padding: 16,
//     borderRadius: 15,
//     fontSize: 14,
//     marginBottom: 22,
//     color: '#30234A',
//   },

//   quote: {
//     backgroundColor: '#30234A',
//     padding: 22,
//     borderRadius: 20,
//     marginBottom: 25,
//   },

//   quoteLabel: {
//     color: '#E9C88E',
//     fontSize: 11,
//     fontWeight: 'bold',
//     letterSpacing: 1,
//   },

//   quoteText: {
//     color: '#FFFFFF',
//     fontSize: 19,
//     fontWeight: 'bold',
//     marginTop: 15,
//     lineHeight: 28,
//   },

//   quoteAuthor: {
//     color: '#D6C5E8',
//     marginTop: 10,
//     textAlign: 'right',
//   },

//   sectionTitle: {
//     color: '#30234A',
//     fontSize: 20,
//     fontWeight: 'bold',
//     marginBottom: 16,
//     marginTop: 10,
//   },

//   category: {
//     paddingVertical: 11,
//     paddingHorizontal: 20,
//     backgroundColor: '#FFFFFF',
//     borderRadius: 20,
//     marginRight: 10,
//     marginBottom: 20,
//   },

//   activeCategory: {
//     backgroundColor: '#9277B5',
//   },

//   categoryText: {
//     color: '#55466A',
//     fontWeight: '600',
//   },

//   activeText: {
//     color: '#FFFFFF',
//   },

//   featured: {
//     flexDirection: 'row',
//     backgroundColor: '#EDE5F4',
//     padding: 15,
//     borderRadius: 18,
//     alignItems: 'center',
//     marginBottom: 25,
//   },

//   featuredCover: {
//     width: 105,
//     height: 130,
//     backgroundColor: '#F4D9A8',
//     borderRadius: 12,
//     justifyContent: 'center',
//     alignItems: 'center',
//     marginRight: 15,
//   },

//   featuredTag: {
//     color: '#9277B5',
//     fontSize: 10,
//     fontWeight: 'bold',
//   },

//   featuredTitle: {
//     color: '#30234A',
//     fontSize: 17,
//     fontWeight: 'bold',
//     marginTop: 8,
//   },

//   featuredAuthor: {
//     color: '#756A7F',
//     fontSize: 12,
//     marginTop: 7,
//   },

//   rating: {
//     color: '#D69B35',
//     marginTop: 8,
//     fontWeight: 'bold',
//   },

//   bookGrid: {
//     flexDirection: 'row',
//     flexWrap: 'wrap',
//     justifyContent: 'space-between',
//   },

//   bookCard: {
//     width: '47%',
//     backgroundColor: '#FFFFFF',
//     padding: 10,
//     borderRadius: 16,
//     marginBottom: 18,
//   },

//   cover: {
//     height: 145,
//     borderRadius: 12,
//     justifyContent: 'center',
//     alignItems: 'center',
//   },

//   coverEmoji: {
//     fontSize: 50,
//   },

//   heart: {
//     position: 'absolute',
//     top: 8,
//     right: 8,
//     backgroundColor: '#FFFFFF',
//     borderRadius: 20,
//     padding: 5,
//   },

//   bookTitle: {
//     color: '#30234A',
//     fontWeight: 'bold',
//     fontSize: 14,
//     marginTop: 10,
//   },

//   author: {
//     color: '#888',
//     fontSize: 11,
//     marginTop: 5,
//   },

//   empty: {
//     color: '#756A7F',
//     textAlign: 'center',
//     marginVertical: 20,
//   },

//   favouriteText: {
//     color: '#756A7F',
//     fontSize: 13,
//     marginBottom: 20,
//   },

//   footer: {
//     padding: 25,
//     alignItems: 'center',
//   },

//   footerText: {
//     color: '#9277B5',
//     fontSize: 12,
//   },

// });



// import React from 'react';

// import {
//   View,
//   Text,
//   TouchableOpacity,
//   StyleSheet
// } from 'react-native';

// export default function Home({ onPlay }) {

//   return (
//     <View style={styles.container}>

//       <Text style={styles.emoji}>
//         🧠 🎮 🃏
//       </Text>

//       <Text style={styles.title}>
//         MEMORY CARD GAME
//       </Text>

//       <Text style={styles.subtitle}>
//         Test Your Memory!
//       </Text>

//       <TouchableOpacity
//         style={styles.button}
//         onPress={onPlay}
//       >
//         <Text style={styles.buttonText}>
//           PLAY GAME
//         </Text>
//       </TouchableOpacity>

//     </View>
//   );
// }

// const styles = StyleSheet.create({

//   container: {
//     flex: 1,
//     backgroundColor: '#1E1B4B',
//     justifyContent: 'center',
//     alignItems: 'center',
//     padding: 20,
//   },

//   emoji: {
//     fontSize: 55,
//     marginBottom: 25,
//   },

//   title: {
//     color: 'white',
//     fontSize: 28,
//     fontWeight: 'bold',
//     textAlign: 'center',
//   },

//   subtitle: {
//     color: '#C4B5FD',
//     fontSize: 18,
//     marginTop: 15,
//   },

//   button: {
//     backgroundColor: '#8B5CF6',
//     paddingVertical: 15,
//     paddingHorizontal: 45,
//     borderRadius: 12,
//     marginTop: 40,
//   },

//   buttonText: {
//     color: 'white',
//     fontSize: 18,
//     fontWeight: 'bold',
//   },

// });


import React from 'react';

import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet
} from 'react-native';

export default function Home({ onPlay }) {

  return (

    <View style={styles.container}>

      <Text style={styles.emoji}>
        🧠 🎮 🃏
      </Text>

      <Text style={styles.title}>
        MEMORY CARD GAME
      </Text>

      <Text style={styles.subtitle}>
        Choose Your Game Mode
      </Text>

      <TouchableOpacity
        style={styles.button}
        onPress={() => onPlay('computer')}
      >

        <Text style={styles.buttonText}>
          🤖 PLAYER VS COMPUTER
        </Text>

      </TouchableOpacity>

      <TouchableOpacity
        style={styles.button}
        onPress={() => onPlay('twoPlayers')}
      >

        <Text style={styles.buttonText}>
          👥 PLAYER 1 VS PLAYER 2
        </Text>

      </TouchableOpacity>

    </View>

  );

}

const styles = StyleSheet.create({

  container: {
    flex: 1,
    backgroundColor: '#1E1B4B',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },

  emoji: {
    fontSize: 55,
    marginBottom: 25,
  },

  title: {
    color: 'white',
    fontSize: 28,
    fontWeight: 'bold',
    textAlign: 'center',
  },

  subtitle: {
    color: '#C4B5FD',
    fontSize: 18,
    marginTop: 15,
    marginBottom: 30,
  },

  button: {
    backgroundColor: '#8B5CF6',
    paddingVertical: 16,
    paddingHorizontal: 15,
    borderRadius: 12,
    marginTop: 18,
    width: '100%',
    alignItems: 'center',
  },

  buttonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: 'bold',
  },

});