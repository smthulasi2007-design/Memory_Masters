// import React, { useState } from 'react';
// import {
//   View,
//   Text,
//   TouchableOpacity,
//   StyleSheet
// } from 'react-native';

// export default function Game({ onBack }) {

//   const [playerChoice, setPlayerChoice] = useState('');
//   const [computerChoice, setComputerChoice] = useState('');
//   const [result, setResult] = useState('Make your move!');

//   const choices = [
//     { name: 'Rock', emoji: '✊' },
//     { name: 'Paper', emoji: '✋' },
//     { name: 'Scissors', emoji: '✌️' }
//   ];

//   const playGame = (player) => {

//     const computer =
//       choices[Math.floor(Math.random() * choices.length)].name;

//     setPlayerChoice(player);
//     setComputerChoice(computer);

//     if (player === computer) {
//       setResult("It's a Draw!");
//     }
//     else if (
//       (player === 'Rock' && computer === 'Scissors') ||
//       (player === 'Paper' && computer === 'Rock') ||
//       (player === 'Scissors' && computer === 'Paper')
//     ) {
//       setResult('You Win! 🎉');
//     }
//     else {
//       setResult('Computer Wins!');
//     }
//   };

//   const getEmoji = (choice) => {
//     const selected = choices.find(item => item.name === choice);
//     return selected ? selected.emoji : '❔';
//   };

//   return (
//     <View style={styles.container}>

//       <TouchableOpacity
//         style={styles.backButton}
//         onPress={onBack}
//       >
//         <Text style={styles.backText}>← Back</Text>
//       </TouchableOpacity>

//       <Text style={styles.title}>ROCK PAPER SCISSORS</Text>

//       <Text style={styles.heading}>COMPUTER</Text>

//       <Text style={styles.emoji}>
//         {getEmoji(computerChoice)}
//       </Text>

//       <Text style={styles.choice}>
//         {computerChoice || 'Waiting...'}
//       </Text>

//       <Text style={styles.vs}>VS</Text>

//       <Text style={styles.heading}>YOU</Text>

//       <Text style={styles.emoji}>
//         {getEmoji(playerChoice)}
//       </Text>

//       <Text style={styles.choice}>
//         {playerChoice || 'Choose your move'}
//       </Text>

//       <Text style={styles.result}>{result}</Text>

//       <Text style={styles.instruction}>
//         Select your choice
//       </Text>

//       <View style={styles.buttonRow}>
//         {choices.map((item) => (
//           <TouchableOpacity
//             key={item.name}
//             style={styles.choiceButton}
//             onPress={() => playGame(item.name)}
//           >
//             <Text style={styles.buttonEmoji}>
//               {item.emoji}
//             </Text>
//             <Text style={styles.buttonText}>
//               {item.name}
//             </Text>
//           </TouchableOpacity>
//         ))}
//       </View>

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

//   backButton: {
//     position: 'absolute',
//     top: 20,
//     left: 0,
//     padding: 10,
//   },

//   backText: {
//     color: 'white',
//     fontSize: 18,
//   },

//   title: {
//     color: 'white',
//     fontSize: 20,
//     fontWeight: 'bold',
//     marginBottom: 35,
//   },

//   heading: {
//     color: '#ffb000',
//     fontSize: 22,
//     fontWeight: 'bold',
//   },

//   emoji: {
//     fontSize: 65,
//     marginTop: 10,
//   },

//   choice: {
//     color: 'white',
//     fontSize: 18,
//     marginTop: 5,
//   },

//   vs: {
//     color: '#ff6500',
//     fontSize: 30,
//     fontWeight: 'bold',
//     margin: 15,
//   },

//   result: {
//     color: '#ffb000',
//     fontSize: 25,
//     fontWeight: 'bold',
//     marginTop: 25,
//   },

//   instruction: {
//     color: 'white',
//     fontSize: 17,
//     marginTop: 25,
//     marginBottom: 15,
//   },

//   buttonRow: {
//     flexDirection: 'row',
//     gap: 12,
//   },

//   choiceButton: {
//     backgroundColor: '#ff6500',
//     padding: 15,
//     borderRadius: 15,
//     alignItems: 'center',
//     minWidth: 95,
//   },

//   buttonEmoji: {
//     fontSize: 35,
//   },

//   buttonText: {
//     color: 'white',
//     fontWeight: 'bold',
//     marginTop: 5,
//   },

// });


// import React, { useState } from 'react';

// import {
//   View,
//   Text,
//   TouchableOpacity,
//   StyleSheet
// } from 'react-native';

// export default function Game({ onBack }) {

//   const [user, setUser] = useState('');
//   const [computer, setComputer] = useState('');
//   const [result, setResult] = useState('Choose Your Move');

//   const [userScore, setUserScore] = useState(0);
//   const [computerScore, setComputerScore] = useState(0);

//   const choices = ['Rock', 'Paper', 'Scissors'];

//   const emojis = {
//     Rock: '✊',
//     Paper: '✋',
//     Scissors: '✌️'
//   };

//   const playGame = (choice) => {

//     const randomChoice =
//       choices[Math.floor(Math.random() * 3)];

//     setUser(choice);
//     setComputer(randomChoice);

//     if (choice === randomChoice) {
//       setResult('Match Draw! 🤝');
//     }

//     else if (
//       (choice === 'Rock' && randomChoice === 'Scissors') ||
//       (choice === 'Paper' && randomChoice === 'Rock') ||
//       (choice === 'Scissors' && randomChoice === 'Paper')
//     ) {
//       setResult('You Win! 🎉');
//       setUserScore(prev => prev + 1);
//     }

//     else {
//       setResult('Computer Wins! 🤖');
//       setComputerScore(prev => prev + 1);
//     }
//   };

//   const resetGame = () => {
//     setUser('');
//     setComputer('');
//     setResult('Choose Your Move');
//     setUserScore(0);
//     setComputerScore(0);
//   };

//   return (
//     <View style={styles.container}>

//       <Text style={styles.title}>
//         ROCK PAPER SCISSORS
//       </Text>

//       <View style={styles.scoreBox}>
//         <Text style={styles.score}>
//           You: {userScore}
//         </Text>

//         <Text style={styles.score}>
//           Computer: {computerScore}
//         </Text>
//       </View>

//       <Text style={styles.heading}>Your Choice</Text>

//       <View style={styles.choiceBox}>
//         {choices.map((item) => (
//           <TouchableOpacity
//             key={item}
//             style={styles.choiceButton}
//             onPress={() => playGame(item)}
//           >
//             <Text style={styles.emoji}>
//               {emojis[item]}
//             </Text>

//             <Text style={styles.choiceText}>
//               {item}
//             </Text>
//           </TouchableOpacity>
//         ))}
//       </View>

//       <View style={styles.resultBox}>
//         <Text style={styles.result}>
//           {result}
//         </Text>

//         <Text style={styles.detail}>
//           You: {user ? emojis[user] : '?'}
//         </Text>

//         <Text style={styles.detail}>
//           Computer: {computer ? emojis[computer] : '?'}
//         </Text>
//       </View>

//       <TouchableOpacity
//         style={styles.resetButton}
//         onPress={resetGame}
//       >
//         <Text style={styles.buttonText}>RESET GAME</Text>
//       </TouchableOpacity>

//       <TouchableOpacity onPress={onBack}>
//         <Text style={styles.back}>← Back to Home</Text>
//       </TouchableOpacity>

//     </View>
//   );
// }

// const styles = StyleSheet.create({
//   container: {
//     flex: 1,
//     backgroundColor: '#143D60',
//     alignItems: 'center',
//     padding: 20,
//     justifyContent: 'center',
//   },
//   title: {
//     fontSize: 23,
//     color: 'white',
//     fontWeight: 'bold',
//     marginBottom: 25,
//     textAlign: 'center',
//   },
//   scoreBox: {
//     flexDirection: 'row',
//     justifyContent: 'space-around',
//     width: '100%',
//     backgroundColor: 'white',
//     padding: 18,
//     borderRadius: 12,
//   },
//   score: {
//     fontSize: 16,
//     fontWeight: 'bold',
//     color: '#143D60',
//   },
//   heading: {
//     color: 'white',
//     fontSize: 20,
//     marginTop: 30,
//   },
//   choiceBox: {
//     flexDirection: 'row',
//     marginTop: 20,
//     gap: 10,
//   },
//   choiceButton: {
//     backgroundColor: '#FFFFFF',
//     padding: 12,
//     borderRadius: 12,
//     alignItems: 'center',
//     width: 100,
//   },
//   emoji: {
//     fontSize: 35,
//   },
//   choiceText: {
//     color: '#143D60',
//     fontWeight: 'bold',
//     marginTop: 8,
//   },
//   resultBox: {
//     backgroundColor: '#FFFFFF',
//     width: '100%',
//     padding: 20,
//     borderRadius: 15,
//     marginTop: 30,
//     alignItems: 'center',
//   },
//   result: {
//     fontSize: 22,
//     fontWeight: 'bold',
//     color: '#EB5B00',
//     marginBottom: 15,
//   },
//   detail: {
//     fontSize: 18,
//     marginTop: 8,
//   },
//   resetButton: {
//     backgroundColor: '#EB5B00',
//     padding: 15,
//     borderRadius: 10,
//     marginTop: 25,
//     width: '100%',
//     alignItems: 'center',
//   },
//   buttonText: {
//     color: 'white',
//     fontWeight: 'bold',
//     fontSize: 16,
//   },
//   back: {
//     color: 'white',
//     marginTop: 25,
//     fontSize: 16,
//   },
// });


// import React, { useState, useEffect } from 'react';

// import {
//   View,
//   Text,
//   TouchableOpacity,
//   StyleSheet,
// } from 'react-native';

// const emojis = [
//   '🍎', '🍌', '🍇',
//   '🍊', '🍓', '🍉'
// ];

// const createCards = () => {

//   const cards = [...emojis, ...emojis]
//     .map((emoji, index) => ({
//       id: index,
//       emoji: emoji,
//     }));

//   return cards.sort(() => Math.random() - 0.5);
// };

// export default function Game({ onBack }) {

//   const [cards, setCards] = useState(createCards());

//   const [flipped, setFlipped] = useState([]);

//   const [matched, setMatched] = useState([]);

//   const [playerScore, setPlayerScore] = useState(0);

//   const [computerScore, setComputerScore] = useState(0);

//   const [turn, setTurn] = useState('player');

//   const [gameOver, setGameOver] = useState(false);

//   // Player selects a card

//   const selectCard = (card) => {

//     if (
//       turn !== 'player' ||
//       flipped.length === 2 ||
//       flipped.includes(card.id) ||
//       matched.includes(card.id) ||
//       gameOver
//     ) {
//       return;
//     }

//     setFlipped([...flipped, card.id]);
//   };

//   // Check whether two cards match

//   useEffect(() => {

//     if (flipped.length !== 2) return;

//     const timer = setTimeout(() => {

//       const first = cards.find(
//         card => card.id === flipped[0]
//       );

//       const second = cards.find(
//         card => card.id === flipped[1]
//       );

//       if (first.emoji === second.emoji) {

//         setMatched(prev => [...prev, ...flipped]);

//         if (turn === 'player') {
//           setPlayerScore(prev => prev + 1);
//         } else {
//           setComputerScore(prev => prev + 1);
//         }

//         if (matched.length + 2 === cards.length) {
//           setGameOver(true);
//         }

//       } else {

//         setTurn(turn === 'player' ? 'computer' : 'player');

//       }

//       setFlipped([]);

//     }, 1000);

//     return () => clearTimeout(timer);

//   }, [flipped]);

//   // Computer plays automatically

//   useEffect(() => {

//     if (
//       turn !== 'computer' ||
//       flipped.length !== 0 ||
//       gameOver
//     ) {
//       return;
//     }

//     const timer = setTimeout(() => {

//       const availableCards = cards.filter(
//         card => !matched.includes(card.id)
//       );

//       if (availableCards.length < 2) return;

//       const first = availableCards[
//         Math.floor(Math.random() * availableCards.length)
//       ];

//       const remainingCards = availableCards.filter(
//         card => card.id !== first.id
//       );

//       const second = remainingCards[
//         Math.floor(Math.random() * remainingCards.length)
//       ];

//       setFlipped([first.id, second.id]);

//     }, 1000);

//     return () => clearTimeout(timer);

//   }, [turn, flipped, matched, gameOver]);

//   // Restart game

//   const restartGame = () => {

//     setCards(createCards());
//     setFlipped([]);
//     setMatched([]);
//     setPlayerScore(0);
//     setComputerScore(0);
//     setTurn('player');
//     setGameOver(false);

//   };

//   return (

//     <View style={styles.container}>

//       <Text style={styles.title}>
//         MEMORY CARD GAME
//       </Text>

//       <View style={styles.scoreBox}>

//         <Text style={styles.score}>
//           Player: {playerScore}
//         </Text>

//         <Text style={styles.score}>
//           Computer: {computerScore}
//         </Text>

//       </View>

//       <Text style={styles.turn}>
//         {gameOver
//           ? 'GAME OVER'
//           : turn === 'player'
//           ? 'Your Turn!'
//           : 'Computer Thinking...'}
//       </Text>

//       <View style={styles.grid}>

//         {cards.map(card => {

//           const isVisible =
//             flipped.includes(card.id) ||
//             matched.includes(card.id);

//           return (

//             <TouchableOpacity
//               key={card.id}
//               style={[
//                 styles.card,
//                 matched.includes(card.id) && styles.matchedCard
//               ]}
//               onPress={() => selectCard(card)}
//               disabled={
//                 turn !== 'player' ||
//                 flipped.length === 2 ||
//                 matched.includes(card.id) ||
//                 gameOver
//               }
//             >

//               <Text style={styles.cardText}>
//                 {isVisible ? card.emoji : '❓'}
//               </Text>

//             </TouchableOpacity>

//           );

//         })}

//       </View>

//       {gameOver && (

//         <Text style={styles.result}>

//           {playerScore > computerScore
//             ? '🎉 You Win!'
//             : playerScore < computerScore
//             ? '🤖 Computer Wins!'
//             : '🤝 It is a Draw!'}

//         </Text>

//       )}

//       {gameOver && (

//         <TouchableOpacity
//           style={styles.button}
//           onPress={restartGame}
//         >
//           <Text style={styles.buttonText}>
//             PLAY AGAIN
//           </Text>
//         </TouchableOpacity>

//       )}

//       <TouchableOpacity
//         style={styles.backButton}
//         onPress={onBack}
//       >
//         <Text style={styles.buttonText}>
//           BACK TO HOME
//         </Text>
//       </TouchableOpacity>

//     </View>

//   );
// }

// const styles = StyleSheet.create({

//   container: {
//     flex: 1,
//     backgroundColor: '#1E1B4B',
//     alignItems: 'center',
//     justifyContent: 'center',
//     padding: 15,
//   },

//   title: {
//     color: 'white',
//     fontSize: 23,
//     fontWeight: 'bold',
//     marginBottom: 20,
//   },

//   scoreBox: {
//     flexDirection: 'row',
//     justifyContent: 'space-between',
//     width: '100%',
//     marginBottom: 20,
//   },

//   score: {
//     color: '#FDE68A',
//     fontSize: 17,
//     fontWeight: 'bold',
//   },

//   turn: {
//     color: '#C4B5FD',
//     fontSize: 20,
//     marginBottom: 20,
//   },

//   grid: {
//     flexDirection: 'row',
//     flexWrap: 'wrap',
//     justifyContent: 'center',
//     width: '100%',
//   },

//   card: {
//     width: '22%',
//     aspectRatio: 1,
//     backgroundColor: '#8B5CF6',
//     justifyContent: 'center',
//     alignItems: 'center',
//     margin: '1.5%',
//     borderRadius: 12,
//   },

//   matchedCard: {
//     backgroundColor: '#16A34A',
//   },

//   cardText: {
//     fontSize: 30,
//   },

//   result: {
//     color: '#FDE68A',
//     fontSize: 25,
//     fontWeight: 'bold',
//     marginTop: 20,
//   },

//   button: {
//     backgroundColor: '#16A34A',
//     padding: 14,
//     borderRadius: 10,
//     marginTop: 20,
//   },

//   backButton: {
//     backgroundColor: '#8B5CF6',
//     padding: 14,
//     borderRadius: 10,
//     marginTop: 15,
//   },

//   buttonText: {
//     color: 'white',
//     fontWeight: 'bold',
//     fontSize: 16,
//   },

// });


// import React, { useState, useEffect } from 'react';

// import {
//   View,
//   Text,
//   TouchableOpacity,
//   StyleSheet,
// } from 'react-native';

// const emojis = [
//   '🍎', '🍌', '🍇','🥑',
//   '🍊', '🍓', '🍉','🥝'
// ];

// // Create and shuffle cards

// const createCards = () => {

//   const cards = [...emojis, ...emojis]
//     .map((emoji, index) => ({
//       id: index,
//       emoji: emoji,
//     }));

//   return cards.sort(() => Math.random() - 0.5);
// };

// export default function Game({ onBack }) {

//   const [cards, setCards] = useState(createCards());

//   const [flipped, setFlipped] = useState([]);

//   const [matched, setMatched] = useState([]);

//   const [player1Score, setPlayer1Score] = useState(0);

//   const [player2Score, setPlayer2Score] = useState(0);

//   const [turn, setTurn] = useState('player1');

//   const [gameOver, setGameOver] = useState(false);

//   // Player selects a card

//   const selectCard = (card) => {

//     if (
//       flipped.length === 2 ||
//       flipped.includes(card.id) ||
//       matched.includes(card.id) ||
//       gameOver
//     ) {
//       return;
//     }

//     setFlipped(prev => [...prev, card.id]);

//   };

//   // Check whether two cards match

//   useEffect(() => {

//     if (flipped.length !== 2) return;

//     const timer = setTimeout(() => {

//       const first = cards.find(
//         card => card.id === flipped[0]
//       );

//       const second = cards.find(
//         card => card.id === flipped[1]
//       );

//       if (first.emoji === second.emoji) {

//         setMatched(prev => [...prev, ...flipped]);

//         if (turn === 'player1') {

//           setPlayer1Score(prev => prev + 1);

//         } else {

//           setPlayer2Score(prev => prev + 1);

//         }

//         if (matched.length + 2 === cards.length) {

//           setGameOver(true);

//         }

//         // Same player gets another turn

//       } else {

//         // Change player turn

//         setTurn(prev =>
//           prev === 'player1' ? 'player2' : 'player1'
//         );

//       }

//       setFlipped([]);

//     }, 300);

//     return () => clearTimeout(timer);

//   }, [flipped, cards, matched, turn]);

//   // Restart game

//   const restartGame = () => {

//     setCards(createCards());

//     setFlipped([]);

//     setMatched([]);

//     setPlayer1Score(0);

//     setPlayer2Score(0);

//     setTurn('player1');

//     setGameOver(false);

//   };

//   return (

//     <View style={styles.container}>

//       <Text style={styles.title}>
//         MEMORY CARD GAME
//       </Text>

//       {/* Score Board */}

//       <View style={styles.scoreBox}>

//         <View style={styles.playerBox}>

//           <Text style={styles.score}>
//             PLAYER 1
//           </Text>

//           <Text style={styles.points}>
//             {player1Score}
//           </Text>

//         </View>

//         <View style={styles.playerBox}>

//           <Text style={styles.score}>
//             PLAYER 2
//           </Text>

//           <Text style={styles.points}>
//             {player2Score}
//           </Text>

//         </View>

//       </View>

//       {/* Current Turn */}

//       <Text style={styles.turn}>

//         {gameOver
//           ? 'GAME OVER'
//           : turn === 'player1'
//           ? "Player 1's Turn!"
//           : "Player 2's Turn!"}

//       </Text>

//       {/* Card Grid */}

//       <View style={styles.grid}>

//         {cards.map(card => {

//           const isVisible =
//             flipped.includes(card.id) ||
//             matched.includes(card.id);

//           return (

//             <TouchableOpacity
//               key={card.id}
//               style={[
//                 styles.card,
//                 matched.includes(card.id) && styles.matchedCard
//               ]}
//               onPress={() => selectCard(card)}
//               disabled={
//                 flipped.length === 2 ||
//                 matched.includes(card.id) ||
//                 gameOver
//               }
//             >

//               <Text style={styles.cardText}>
//                 {isVisible ? card.emoji : '❓'}
//               </Text>

//             </TouchableOpacity>

//           );

//         })}

//       </View>

//       {/* Game Result */}

//       {gameOver && (

//         <Text style={styles.result}>

//           {player1Score > player2Score
//             ? '🎉 PLAYER 1 WINS!'
//             : player2Score > player1Score
//             ? '🎉 PLAYER 2 WINS!'
//             : '🤝 IT IS A DRAW!'}

//         </Text>

//       )}

//       {/* Play Again */}

//       {gameOver && (

//         <TouchableOpacity
//           style={styles.button}
//           onPress={restartGame}
//         >

//           <Text style={styles.buttonText}>
//             PLAY AGAIN
//           </Text>

//         </TouchableOpacity>

//       )}

//       {/* Back Button */}

//       <TouchableOpacity
//         style={styles.backButton}
//         onPress={onBack}
//       >

//         <Text style={styles.buttonText}>
//           BACK TO HOME
//         </Text>

//       </TouchableOpacity>

//     </View>

//   );

// }

// const styles = StyleSheet.create({

//   container: {
//     flex: 1,
//     backgroundColor: '#1E1B4B',
//     alignItems: 'center',
//     justifyContent: 'center',
//     padding: 15,
//   },

//   title: {
//     color: 'white',
//     fontSize: 23,
//     fontWeight: 'bold',
//     marginBottom: 20,
//   },

//   scoreBox: {
//     flexDirection: 'row',
//     justifyContent: 'space-around',
//     width: '100%',
//     marginBottom: 20,
//   },

//   playerBox: {
//     alignItems: 'center',
//     backgroundColor: '#312E81',
//     padding: 15,
//     borderRadius: 12,
//     width: '45%',
//   },

//   score: {
//     color: '#FDE68A',
//     fontSize: 17,
//     fontWeight: 'bold',
//   },

//   points: {
//     color: 'white',
//     fontSize: 25,
//     fontWeight: 'bold',
//     marginTop: 5,
//   },

//   turn: {
//     color: '#C4B5FD',
//     fontSize: 20,
//     fontWeight: 'bold',
//     marginBottom: 20,
//   },

//   grid: {
//     flexDirection: 'row',
//     flexWrap: 'wrap',
//     justifyContent: 'center',
//     width: '100%',
//   },

//   card: {
//     width: '22%',
//     aspectRatio: 1,
//     backgroundColor: '#8B5CF6',
//     justifyContent: 'center',
//     alignItems: 'center',
//     margin: '1.5%',
//     borderRadius: 12,
//   },

//   matchedCard: {
//     backgroundColor: '#16A34A',
//   },

//   cardText: {
//     fontSize: 30,
//   },

//   result: {
//     color: '#FDE68A',
//     fontSize: 23,
//     fontWeight: 'bold',
//     marginTop: 20,
//     textAlign: 'center',
//   },

//   button: {
//     backgroundColor: '#16A34A',
//     padding: 14,
//     borderRadius: 10,
//     marginTop: 20,
//   },

//   backButton: {
//     backgroundColor: '#8B5CF6',
//     padding: 14,
//     borderRadius: 10,
//     marginTop: 15,
//   },

//   buttonText: {
//     color: 'white',
//     fontWeight: 'bold',
//     fontSize: 16,
//   },

// });


import React, { useState, useEffect } from 'react';

import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';

const emojis = [
  '🍎', '🍌', '🍇', '🍊',
  '🍓', '🍉', '🥝', '🍍'
];

const createCards = () => {

  const cards = [...emojis, ...emojis]
    .map((emoji, index) => ({
      id: index,
      emoji: emoji,
    }));

  return cards.sort(() => Math.random() - 0.5);
};

export default function Game({ onBack, mode }) {

  const [cards, setCards] = useState(createCards());
  const [flipped, setFlipped] = useState([]);
  const [matched, setMatched] = useState([]);

  const [player1Score, setPlayer1Score] = useState(0);
  const [player2Score, setPlayer2Score] = useState(0);

  const [turn, setTurn] = useState('player1');
  const [gameOver, setGameOver] = useState(false);

  const secondPlayer =
    mode === 'computer' ? 'computer' : 'player2';

  // Player selects card

  const selectCard = (card) => {

    if (
      (mode === 'computer' && turn === 'computer') ||
      flipped.length === 2 ||
      flipped.includes(card.id) ||
      matched.includes(card.id) ||
      gameOver
    ) {
      return;
    }

    setFlipped(prev => [...prev, card.id]);

  };

  // Check matching cards

  useEffect(() => {

    if (flipped.length !== 2) return;

    const timer = setTimeout(() => {

      const first = cards.find(
        card => card.id === flipped[0]
      );

      const second = cards.find(
        card => card.id === flipped[1]
      );

      if (first.emoji === second.emoji) {

        setMatched(prev => [...prev, ...flipped]);

        if (turn === 'player1') {
          setPlayer1Score(prev => prev + 1);
        } else {
          setPlayer2Score(prev => prev + 1);
        }

        if (matched.length + 2 === cards.length) {
          setGameOver(true);
        }

      } else {

        setTurn(
          turn === 'player1' ? secondPlayer : 'player1'
        );

      }

      setFlipped([]);

    }, 700);

    return () => clearTimeout(timer);

  }, [flipped, cards, matched, turn, secondPlayer]);

  // Computer automatically plays

  useEffect(() => {

    if (
      mode !== 'computer' ||
      turn !== 'computer' ||
      flipped.length !== 0 ||
      gameOver
    ) {
      return;
    }

    const timer = setTimeout(() => {

      const availableCards = cards.filter(
        card => !matched.includes(card.id)
      );

      if (availableCards.length < 2) return;

      const firstIndex = Math.floor(
        Math.random() * availableCards.length
      );

      const first = availableCards[firstIndex];

      const remainingCards = availableCards.filter(
        card => card.id !== first.id
      );

      const second = remainingCards[
        Math.floor(Math.random() * remainingCards.length)
      ];

      setFlipped([first.id, second.id]);

    }, 1000);

    return () => clearTimeout(timer);

  }, [mode, turn, flipped, matched, gameOver, cards]);

  // Restart game

  const restartGame = () => {

    setCards(createCards());
    setFlipped([]);
    setMatched([]);

    setPlayer1Score(0);
    setPlayer2Score(0);

    setTurn('player1');
    setGameOver(false);

  };

  return (

    <View style={styles.container}>

      <Text style={styles.title}>
        MEMORY CARD GAME
      </Text>

      <Text style={styles.mode}>
        {mode === 'computer'
          ? 'PLAYER VS COMPUTER'
          : 'PLAYER 1 VS PLAYER 2'}
      </Text>

      {/* Score Board */}

      <View style={styles.scoreBox}>

        <View style={styles.playerBox}>

          <Text style={styles.score}>
            PLAYER 1
          </Text>

          <Text style={styles.points}>
            {player1Score}
          </Text>

        </View>

        <View style={styles.playerBox}>

          <Text style={styles.score}>
            {mode === 'computer' ? 'COMPUTER' : 'PLAYER 2'}
          </Text>

          <Text style={styles.points}>
            {player2Score}
          </Text>

        </View>

      </View>

      {/* Turn Display */}

      <Text style={styles.turn}>

        {gameOver
          ? 'GAME OVER'
          : turn === 'player1'
          ? "Player 1's Turn!"
          : mode === 'computer'
          ? '🤖 Computer Thinking...'
          : "Player 2's Turn!"}

      </Text>

      {/* Cards */}

      <View style={styles.grid}>

        {cards.map(card => {

          const isVisible =
            flipped.includes(card.id) ||
            matched.includes(card.id);

          return (

            <TouchableOpacity
              key={card.id}

              style={[
                styles.card,
                matched.includes(card.id) &&
                styles.matchedCard
              ]}

              onPress={() => selectCard(card)}

              disabled={
                (mode === 'computer' && turn === 'computer') ||
                flipped.length === 2 ||
                matched.includes(card.id) ||
                gameOver
              }
            >

              <Text style={styles.cardText}>
                {isVisible ? card.emoji : '❓'}
              </Text>

            </TouchableOpacity>

          );

        })}

      </View>

      {/* Result */}

      {gameOver && (

        <Text style={styles.result}>

          {player1Score > player2Score
            ? '🎉 PLAYER 1 WINS!'
            : player2Score > player1Score
            ? mode === 'computer'
              ? '🤖 COMPUTER WINS!'
              : '🎉 PLAYER 2 WINS!'
            : '🤝 IT IS A DRAW!'}

        </Text>

      )}

      {/* Play Again */}

      {gameOver && (

        <TouchableOpacity
          style={styles.button}
          onPress={restartGame}
        >

          <Text style={styles.buttonText}>
            PLAY AGAIN
          </Text>

        </TouchableOpacity>

      )}

      {/* Back Home */}

      <TouchableOpacity
        style={styles.backButton}
        onPress={onBack}
      >

        <Text style={styles.buttonText}>
          BACK TO HOME
        </Text>

      </TouchableOpacity>

    </View>

  );

}

const styles = StyleSheet.create({

  container: {
    flex: 1,
    backgroundColor: '#1E1B4B',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 15,
  },

  title: {
    color: 'white',
    fontSize: 23,
    fontWeight: 'bold',
    marginBottom: 10,
  },

  mode: {
    color: '#C4B5FD',
    fontSize: 15,
    marginBottom: 20,
    fontWeight: 'bold',
  },

  scoreBox: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    width: '100%',
    marginBottom: 20,
  },

  playerBox: {
    alignItems: 'center',
    backgroundColor: '#312E81',
    padding: 15,
    borderRadius: 12,
    width: '45%',
  },

  score: {
    color: '#FDE68A',
    fontSize: 16,
    fontWeight: 'bold',
  },

  points: {
    color: 'white',
    fontSize: 25,
    fontWeight: 'bold',
    marginTop: 5,
  },

  turn: {
    color: '#C4B5FD',
    fontSize: 19,
    fontWeight: 'bold',
    marginBottom: 20,
  },

  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'center',
    width: '100%',
  },

  card: {
    width: '22%',
    aspectRatio: 1,
    backgroundColor: '#8B5CF6',
    justifyContent: 'center',
    alignItems: 'center',
    margin: '1.5%',
    borderRadius: 12,
  },

  matchedCard: {
    backgroundColor: '#16A34A',
  },

  cardText: {
    fontSize: 30,
  },

  result: {
    color: '#FDE68A',
    fontSize: 23,
    fontWeight: 'bold',
    marginTop: 20,
    textAlign: 'center',
  },

  button: {
    backgroundColor: '#16A34A',
    padding: 14,
    borderRadius: 10,
    marginTop: 20,
  },

  backButton: {
    backgroundColor: '#8B5CF6',
    padding: 14,
    borderRadius: 10,
    marginTop: 15,
  },

  buttonText: {
    color: 'white',
    fontWeight: 'bold',
    fontSize: 16,
  },

});