import React, { useState, useEffect } from "react";
import {
  Button,
  Card,
  CardContent,
  Typography,
  Grid,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
} from "@mui/material";

// Define 5 sets of questions
const questions1 = [
  // Aptitude Questions
  {
    question:
      "A man buys 5 pens for Rs. 100 and sells them at a profit of 20%. What is the selling price of each pen?",
    options: ["A. Rs. 20", "B. Rs. 22", "C. Rs. 24", "D. Rs. 25"],
    correctAnswer: "B. Rs. 22",
  },
  {
    question:
      "A tank can be filled by a pipe in 4 hours and emptied by another pipe in 6 hours. If both pipes are opened together, how long will it take to fill the tank?",
    options: ["A. 12 hours", "B. 8 hours", "C. 10 hours", "D. 24 hours"],
    correctAnswer: "B. 8 hours",
  },
  {
    question:
      "The simple interest on Rs. 2,000 for 3 years at 5% per annum is:",
    options: ["A. Rs. 300", "B. Rs. 250", "C. Rs. 350", "D. Rs. 400"],
    correctAnswer: "A. Rs. 300",
  },
  {
    question:
      "If a man travels 20 km at a speed of 4 km/h, how long will it take him to complete the journey?",
    options: ["A. 4 hours", "B. 5 hours", "C. 6 hours", "D. 7 hours"],
    correctAnswer: "C. 6 hours",
  },
  {
    question:
      "The average of 6 numbers is 8. If one of the numbers is removed, the average becomes 7.5. What is the number removed?",
    options: ["A. 8", "B. 9", "C. 10", "D. 12"],
    correctAnswer: "C. 10",
  },
  {
    question:
      "A sum of money triples itself in 12 years at simple interest. What is the rate of interest?",
    options: ["A. 15%", "B. 20%", "C. 25%", "D. 30%"],
    correctAnswer: "B. 20%",
  },
  {
    question:
      "A train running at 60 km/h crosses a pole in 9 seconds. What is the length of the train?",
    options: ["A. 120 m", "B. 150 m", "C. 180 m", "D. 200 m"],
    correctAnswer: "C. 150 m",
  },
  {
    question:
      "The ratio of ages of two people is 3:5. After 10 years, their ages will be in the ratio 5:7. What is the sum of their current ages?",
    options: ["A. 40", "B. 50", "C. 60", "D. 80"],
    correctAnswer: "B. 50",
  },
  {
    question:
      "A shopkeeper marks the price of an article 40% above the cost price and offers a discount of 25%. What is his profit percentage?",
    options: ["A. 10%", "B. 15%", "C. 20%", "D. 25%"],
    correctAnswer: "B. 15%",
  },
  {
    question:
      "The sum of three consecutive integers is 81. What are the integers?",
    options: ["A. 26, 27, 28", "B. 25, 26, 27", "C. 27, 28, 29", "D. 24, 25, 26"],
    correctAnswer: "B. 25, 26, 27",
  },

  // Verbal Reasoning
  {
    question:
      "In a certain code, 'STAR' is written as 'UVCP'. How will 'MOON' be written in the same code?",
    options: ["A. QOQP", "B. OQQR", "C. OQSR", "D. QQPR"],
    correctAnswer: "C. OQSR",
  },
  {
    question:
      "Find the odd one out: 'Tiger, Lion, Elephant, Whale, Leopard.'",
    options: ["A. Tiger", "B. Whale", "C. Elephant", "D. Leopard"],
    correctAnswer: "B. Whale",
  },
  {
    question:
      "Choose the word that is most similar in meaning to 'Candid': 'She gave a candid response to the question.'",
    options: ["A. Honest", "B. Rude", "C. Hesitant", "D. Clever"],
    correctAnswer: "A. Honest",
  },
  {
    question:
      "Complete the series: 'B, D, F, H, J, ___.'",
    options: ["A. K", "B. L", "C. M", "D. N"],
    correctAnswer: "B. L",
  },
  {
    question:
      "If 'TREE' is coded as 'UQFF', how will 'PLANT' be coded?",
    options: ["A. QMBOU", "B. QNBUO", "C. QOBMU", "D. QNBMU"],
    correctAnswer: "D. QNBMU",
  },
  {
    question:
      "In a certain code, 'PRISM' is written as 'QSKUN'. How will 'LIGHT' be written?",
    options: ["A. MJKIU", "B. MJKHV", "C. MIKHV", "D. NJKHV"],
    correctAnswer: "B. MJKHV",
  },
  {
    question:
      "Which of the following is the correct analogy? 'Pen is to Writer as Hammer is to ___.'",
    options: ["A. Carpenter", "B. Blacksmith", "C. Mason", "D. Plumber"],
    correctAnswer: "A. Carpenter",
  },
  {
    question:
      "Find the next term in the series: '1, 4, 9, 16, 25, ___.'",
    options: ["A. 30", "B. 35", "C. 36", "D. 49"],
    correctAnswer: "C. 36",
  },
  {
    question:
      "Choose the word that does not belong to the group: 'Table, Chair, Bench, Fan, Stool.'",
    options: ["A. Table", "B. Chair", "C. Fan", "D. Stool"],
    correctAnswer: "C. Fan",
  },
  {
    question:
      "Which of the following words is a synonym for 'Placid': 'The lake was calm and placid in the morning.'",
    options: ["A. Turbulent", "B. Quiet", "C. Rough", "D. Stormy"],
    correctAnswer: "B. Quiet",
  },
];

const questions2 = [
  // Aptitude Questions
  {
    question:
      "A person bought 8 books for Rs. 240 and sold each book at a profit of Rs. 10. What was the selling price of each book, and what was his total profit from the sale?",
    options: ["A. Rs. 30, Rs. 80", "B. Rs. 40, Rs. 80", "C. Rs. 50, Rs. 100", "D. Rs. 40, Rs. 100"],
    correctAnswer: "B. Rs. 40, Rs. 80",
  },
  {
    question:
      "A train running at 90 km/h crosses a platform of length 150 meters in 30 seconds. What is the length of the train?",
    options: ["A. 200 m", "B. 225 m", "C. 250 m", "D. 300 m"],
    correctAnswer: "C. 250 m",
  },
  {
    question:
      "The ages of a father and son are in the ratio of 5:2. Four years ago, their age ratio was 7:3. What are their current ages?",
    options: ["A. 40, 16", "B. 45, 18", "C. 50, 20", "D. 35, 14"],
    correctAnswer: "B. 45, 18",
  },
  {
    question:
      "A man invests Rs. 20,000 at an annual simple interest rate of 6% for 5 years. How much interest will he earn at the end of the investment period?",
    options: ["A. Rs. 6,000", "B. Rs. 7,000", "C. Rs. 8,000", "D. Rs. 9,000"],
    correctAnswer: "A. Rs. 6,000",
  },
  {
    question:
      "Two numbers are in the ratio of 3:5, and their difference is 48. Find the two numbers.",
    options: ["A. 72, 120", "B. 60, 108", "C. 96, 144", "D. 36, 84"],
    correctAnswer: "C. 96, 144",
  },
  {
    question:
      "A car travels a certain distance at a speed of 60 km/h in 5 hours. If it increases its speed to 75 km/h, how much time will it save?",
    options: ["A. 60 minutes", "B. 75 minutes", "C. 80 minutes", "D. 90 minutes"],
    correctAnswer: "B. 75 minutes",
  },
  {
    question:
      "A sum of Rs. 12,000 is divided among A, B, and C in the ratio 2:3:5. What is C's share?",
    options: ["A. Rs. 4,000", "B. Rs. 6,000", "C. Rs. 3,600", "D. Rs. 4,800"],
    correctAnswer: "B. Rs. 6,000",
  },
  {
    question:
      "If a man can complete a task in 12 days working alone, and another man can complete the same task in 8 days, how many days will it take for them to complete the task together?",
    options: ["A. 5 days", "B. 4.8 days", "C. 4 days", "D. 3.5 days"],
    correctAnswer: "B. 4.8 days",
  },
  {
    question:
      "A man walks 10 km north, then 6 km west, and finally 8 km south. How far is he from his starting point?",
    options: ["A. 8 km", "B. 10 km", "C. 12 km", "D. 14 km"],
    correctAnswer: "C. 12 km",
  },
  {
    question:
      "A shopkeeper marks the price of an item 30% above the cost price and offers a 20% discount. What is his profit percentage?",
    options: ["A. 4%", "B. 6%", "C. 8%", "D. 10%"],
    correctAnswer: "B. 6%",
  },

  // Verbal Reasoning
  {
    question:
      "In a certain code language, 'WATER' is written as 'XBUFQ'. How will the word 'PLANT' be written in the same code?",
    options: ["A. QMBOS", "B. QMBNU", "C. QNBOU", "D. QMBPU"],
    correctAnswer: "C. QNBOU",
  },
  {
    question:
      "Choose the word that is most opposite in meaning to the word 'Opaque':\n'The glass was opaque, allowing no light to pass through.'",
    options: ["A. Transparent", "B. Translucent", "C. Dense", "D. Thick"],
    correctAnswer: "A. Transparent",
  },
  {
    question:
      "In a certain code, 'MANGO' is written as 'NBPHQ'. How will the word 'FRUIT' be written in the same code?",
    options: ["A. GSVOJ", "B. GSUPJ", "C. HSUPJ", "D. GSVOI"],
    correctAnswer: "B. GSUPJ",
  },
  {
    question:
      "Complete the series: '3, 9, 27, 81, ___.'\nWhich number comes next in this series?",
    options: ["A. 162", "B. 243", "C. 324", "D. 405"],
    correctAnswer: "B. 243",
  },
  {
    question:
      "In a group of five friends, Ravi is taller than Amit but shorter than Sameer. Kunal is shorter than Amit but taller than Rohit. Who is the shortest?",
    options: ["A. Rohit", "B. Kunal", "C. Ravi", "D. Sameer"],
    correctAnswer: "A. Rohit",
  },
  {
    question:
      "Find the missing number in the series: '2, 6, 12, 20, 30, ___, 56.'",
    options: ["A. 40", "B. 42", "C. 44", "D. 46"],
    correctAnswer: "B. 42",
  },
  {
    question:
      "If 'CAT' is written as '312020' in a certain code, how will 'DOG' be written?",
    options: ["A. 41507", "B. 41515", "C. 415021", "D. 413017"],
    correctAnswer: "B. 41515",
  },
  {
    question:
      "Find the next term in the series: 'A, C, F, J, O, ___.'",
    options: ["A. S", "B. T", "C. U", "D. V"],
    correctAnswer: "B. T",
  },
  {
    question:
      "Choose the word that is most similar in meaning to 'Eloquent':\n'The speaker was eloquent, captivating the audience with her words.'",
    options: ["A. Quiet", "B. Persuasive", "C. Hesitant", "D. Disinterested"],
    correctAnswer: "B. Persuasive",
  },
  {
    question:
      "Find the odd one out: 'Circle, Square, Triangle, Pentagon, Cylinder.'",
    options: ["A. Circle", "B. Square", "C. Triangle", "D. Cylinder"],
    correctAnswer: "D. Cylinder",
  },
];

const questions3 = [
  // Aptitude Questions
  {
    question:
      "A car covers a distance of 540 km in 6 hours. If the speed of the car is increased by 15 km/h, how much time will it take to cover the same distance?",
    options: ["A. 4.5 hours", "B. 5 hours", "C. 5.5 hours", "D. 6 hours"],
    correctAnswer: "B. 5 hours",
  },
  {
    question:
      "The difference between the compound interest and simple interest on Rs. 10,000 for 2 years at 5% per annum is:",
    options: ["A. Rs. 25", "B. Rs. 50", "C. Rs. 100", "D. Rs. 75"],
    correctAnswer: "B. Rs. 50",
  },
  {
    question:
      "A and B together can complete a task in 12 days, while B and C can do it in 15 days. If A, B, and C work together, they can complete the task in 10 days. How many days will A and C take together to complete the task?",
    options: ["A. 10 days", "B. 12 days", "C. 15 days", "D. 18 days"],
    correctAnswer: "B. 12 days",
  },
  {
    question:
      "The average of 5 consecutive even numbers is 24. Find the largest of these numbers.",
    options: ["A. 24", "B. 26", "C. 28", "D. 30"],
    correctAnswer: "C. 28",
  },
  {
    question:
      "A shopkeeper sells two items for Rs. 990 each. On one, he gains 10%, and on the other, he loses 10%. What is his overall gain or loss?",
    options: ["A. No profit or loss", "B. 1% gain", "C. 1% loss", "D. 2% loss"],
    correctAnswer: "C. 1% loss",
  },
  {
    question:
      "A train running at a speed of 72 km/h crosses a bridge of 200 meters in 25 seconds. Find the length of the train.",
    options: ["A. 100 m", "B. 200 m", "C. 300 m", "D. 400 m"],
    correctAnswer: "C. 300 m",
  },
  {
    question:
      "A student scored 75, 80, 85, and 90 marks in four subjects. How much should they score in the fifth subject to achieve an average of 85?",
    options: ["A. 85", "B. 90", "C. 95", "D. 100"],
    correctAnswer: "D. 100",
  },
  {
    question:
      "Two pipes can fill a tank in 12 hours and 15 hours, respectively. A third pipe can empty the tank in 6 hours. If all three are opened together, how long will it take to fill the tank?",
    options: ["A. 30 hours", "B. 24 hours", "C. 20 hours", "D. 18 hours"],
    correctAnswer: "B. 24 hours",
  },
  {
    question:
      "The perimeter of a rectangular field is 180 m, and its length is twice its breadth. Find the area of the field.",
    options: ["A. 1200 sq.m", "B. 1800 sq.m", "C. 2400 sq.m", "D. 3600 sq.m"],
    correctAnswer: "B. 1800 sq.m",
  },
  {
    question:
      "A man spends 80% of his income. If his income increases by 20% and his expenditure increases by 10%, what will be the percentage increase in his savings?",
    options: ["A. 25%", "B. 50%", "C. 75%", "D. 100%"],
    correctAnswer: "B. 50%",
  },

  // Verbal Reasoning Questions
  {
    question:
      "In a certain code, 'APPLE' is written as 'EQQPI'. How will the word 'ORANGE' be written in the same code?",
    options: ["A. ERNQIG", "B. ESPOQI", "C. EQPOTI", "D. ERNQPI"],
    correctAnswer: "D. ERNQPI",
  },
  {
    question:
      "Choose the word most similar in meaning to 'Meticulous':\n'The researcher was meticulous in her experiments, ensuring every detail was accurate.'",
    options: ["A. Careless", "B. Thorough", "C. Fast", "D. Lazy"],
    correctAnswer: "B. Thorough",
  },
  {
    question:
      "Find the next term in the series: '5, 10, 20, 40, ___.'\nWhich number comes next in this series?",
    options: ["A. 60", "B. 80", "C. 100", "D. 120"],
    correctAnswer: "B. 80",
  },
  {
    question:
      "Complete the analogy: 'Book is to Author as Song is to ___.'",
    options: ["A. Poet", "B. Singer", "C. Composer", "D. Lyricist"],
    correctAnswer: "C. Composer",
  },
  {
    question:
      "In a group of friends, Aman is shorter than Ravi but taller than Priya. Priya is taller than Riya but shorter than Sameer. Who is the tallest?",
    options: ["A. Aman", "B. Ravi", "C. Priya", "D. Sameer"],
    correctAnswer: "D. Sameer",
  },
  {
    question:
      "Choose the word that does not belong to the group: 'Dog, Cat, Cow, Crow, Elephant.'",
    options: ["A. Dog", "B. Cat", "C. Crow", "D. Elephant"],
    correctAnswer: "C. Crow",
  },
  {
    question:
      "If 'SUMMER' is coded as 'VTQQIT', how will 'WINTER' be coded in the same way?",
    options: ["A. ZKPVIT", "B. YJNVIT", "C. ZJNVIT", "D. YKPVIU"],
    correctAnswer: "C. ZJNVIT",
  },
  {
    question:
      "Find the odd one out: 'Circle, Sphere, Triangle, Cube, Rectangle.'",
    options: ["A. Circle", "B. Sphere", "C. Triangle", "D. Cube"],
    correctAnswer: "B. Sphere",
  },
  {
    question:
      "Choose the word that is most opposite in meaning to the word 'Vivid':\n'The vivid colors of the painting made it stand out.'",
    options: ["A. Dull", "B. Bright", "C. Faint", "D. Lively"],
    correctAnswer: "A. Dull",
  },
  {
    question:
      "Find the missing number in the series: '2, 5, 10, 17, 26, ___.'",
    options: ["A. 35", "B. 36", "C. 37", "D. 38"],
    correctAnswer: "C. 37",
  },
];


const questions4 = [
  // Aptitude Questions
  {
    question:
      "A cyclist covers a distance of 60 km in 4 hours. If he increases his speed by 5 km/h, how long will he take to cover the same distance?",
    options: ["A. 3 hours", "B. 3.5 hours", "C. 4 hours", "D. 2.5 hours"],
    correctAnswer: "B. 3.5 hours",
  },
  {
    question:
      "A farmer sells 20 kg of rice for Rs. 800, making a 25% profit. What was the cost price per kilogram of the rice?",
    options: ["A. Rs. 30", "B. Rs. 32", "C. Rs. 35", "D. Rs. 40"],
    correctAnswer: "B. Rs. 32",
  },
  {
    question:
      "A boat travels downstream 36 km in 3 hours and upstream 30 km in 5 hours. Find the speed of the stream.",
    options: ["A. 1 km/h", "B. 2 km/h", "C. 3 km/h", "D. 4 km/h"],
    correctAnswer: "B. 2 km/h",
  },
  {
    question:
      "The ratio of the ages of two brothers is 5:7. Four years later, their ages will be in the ratio of 3:4. What are their current ages?",
    options: ["A. 10, 14", "B. 20, 28", "C. 15, 21", "D. 25, 35"],
    correctAnswer: "C. 15, 21",
  },
  {
    question:
      "A man borrows Rs. 12,000 at an annual interest rate of 8%. He repays the amount after 3 years. What is the total interest he has to pay?",
    options: ["A. Rs. 2,880", "B. Rs. 3,600", "C. Rs. 4,000", "D. Rs. 3,200"],
    correctAnswer: "A. Rs. 2,880",
  },
  {
    question:
      "Two trains of lengths 150 m and 100 m are traveling at speeds of 72 km/h and 54 km/h, respectively. How long will it take for them to cross each other when traveling in opposite directions?",
    options: ["A. 10 seconds", "B. 12 seconds", "C. 15 seconds", "D. 18 seconds"],
    correctAnswer: "C. 15 seconds",
  },
  {
    question:
      "A shopkeeper gives two successive discounts of 20% and 10% on a product marked at Rs. 1,000. What is the final price of the product?",
    options: ["A. Rs. 720", "B. Rs. 800", "C. Rs. 700", "D. Rs. 750"],
    correctAnswer: "A. Rs. 720",
  },
  {
    question:
      "A cube of side 10 cm is melted to form smaller cubes of side 5 cm. How many smaller cubes can be formed?",
    options: ["A. 4", "B. 6", "C. 8", "D. 16"],
    correctAnswer: "C. 8",
  },
  {
    question:
      "A man covers 2/3 of a journey at a speed of 60 km/h and the remaining part at 90 km/h. What is his average speed for the entire journey?",
    options: ["A. 72 km/h", "B. 75 km/h", "C. 70 km/h", "D. 65 km/h"],
    correctAnswer: "A. 72 km/h",
  },
  {
    question:
      "A tank can be filled by one pipe in 20 minutes and emptied by another in 30 minutes. If both pipes are opened simultaneously, how long will it take to fill the tank?",
    options: ["A. 40 minutes", "B. 60 minutes", "C. 120 minutes", "D. 50 minutes"],
    correctAnswer: "B. 60 minutes",
  },

  // Verbal Reasoning Questions
  {
    question:
      "In a certain code, 'PENCIL' is written as 'QFODJM'. How will 'ERASER' be written in the same code?",
    options: ["A. FTBTFQ", "B. FSBTFR", "C. FTBTSF", "D. FSBUTQ"],
    correctAnswer: "A. FTBTFQ",
  },
  {
    question:
      "Choose the word most similar in meaning to 'Pragmatic':\n'The manager took a pragmatic approach to solving the company’s issues.'",
    options: ["A. Realistic", "B. Optimistic", "C. Theoretical", "D. Dreamy"],
    correctAnswer: "A. Realistic",
  },
  {
    question:
      "Find the missing term in the series: '7, 14, 28, 56, ___.'\nWhich number comes next?",
    options: ["A. 72", "B. 90", "C. 112", "D. 120"],
    correctAnswer: "C. 112",
  },
  {
    question:
      "In a group of people, Ravi is taller than Sam, who is shorter than Priya. Priya is taller than Rahul, who is shorter than Ravi. Who is the tallest?",
    options: ["A. Ravi", "B. Priya", "C. Sam", "D. Rahul"],
    correctAnswer: "B. Priya",
  },
  {
    question:
      "Find the odd one out: 'Red, Green, Blue, Circle, Yellow.'",
    options: ["A. Red", "B. Green", "C. Blue", "D. Circle"],
    correctAnswer: "D. Circle",
  },
  {
    question:
      "If 'GLASS' is coded as 'HMBTT', how will 'PLATE' be coded in the same way?",
    options: ["A. QMBUF", "B. QKBUF", "C. QMAVF", "D. QMBTF"],
    correctAnswer: "D. QMBTF",
  },
  {
    question:
      "Find the next term in the series: 'A, D, H, M, ___.'",
    options: ["A. Q", "B. R", "C. S", "D. T"],
    correctAnswer: "A. Q",
  },
  {
    question:
      "Choose the word most opposite in meaning to 'Ambiguous':\n'The statement was ambiguous, leaving everyone confused.'",
    options: ["A. Clear", "B. Confusing", "C. Vague", "D. Obscure"],
    correctAnswer: "A. Clear",
  },
  {
    question:
      "Complete the analogy: 'Fish is to Water as Bird is to ___.'",
    options: ["A. Land", "B. Sky", "C. Tree", "D. Nest"],
    correctAnswer: "B. Sky",
  },
  {
    question:
      "Find the missing term in the series: '1, 4, 9, 16, 25, ___.'\nWhich number comes next?",
    options: ["A. 30", "B. 36", "C. 40", "D. 42"],
    correctAnswer: "B. 36",
  },
];

const questions5 = [
  // Aptitude Questions
  {
    question:
      "A sum of Rs. 1,000 is invested at a simple interest rate of 5% per annum. What will be the total amount after 4 years?",
    options: ["A. Rs. 1,200", "B. Rs. 1,400", "C. Rs. 1,500", "D. Rs. 1,600"],
    correctAnswer: "B. Rs. 1,400",
  },
  {
    question:
      "Two numbers have a ratio of 3:5, and their sum is 80. What is the smaller number?",
    options: ["A. 24", "B. 30", "C. 32", "D. 36"],
    correctAnswer: "C. 32",
  },
  {
    question:
      "A train running at a speed of 90 km/h crosses a pole in 10 seconds. What is the length of the train?",
    options: ["A. 250 m", "B. 300 m", "C. 350 m", "D. 400 m"],
    correctAnswer: "B. 300 m",
  },
  {
    question:
      "The population of a city increases by 10% every year. If the current population is 50,000, what will it be after 2 years?",
    options: ["A. 55,000", "B. 60,000", "C. 60,500", "D. 60,750"],
    correctAnswer: "D. 60,750",
  },
  {
    question:
      "If a person walks 4 km in 1 hour and cycles 16 km in 1 hour, how long will it take him to cover 40 km if he alternates between walking and cycling every hour?",
    options: ["A. 4 hours", "B. 5 hours", "C. 6 hours", "D. 7 hours"],
    correctAnswer: "C. 6 hours",
  },
  {
    question:
      "A mixture contains milk and water in the ratio of 3:2. If the total quantity is 50 liters, how much milk is present in the mixture?",
    options: ["A. 20 liters", "B. 25 liters", "C. 30 liters", "D. 35 liters"],
    correctAnswer: "C. 30 liters",
  },
  {
    question:
      "A person bought 15 apples for Rs. 90 and sold them for Rs. 120. What was his profit percentage?",
    options: ["A. 20%", "B. 25%", "C. 30%", "D. 33.33%"],
    correctAnswer: "D. 33.33%",
  },
  {
    question:
      "A clock strikes once at 1 o’clock, twice at 2 o’clock, and so on. How many times will it strike in total during the course of a day?",
    options: ["A. 78", "B. 132", "C. 156", "D. 168"],
    correctAnswer: "C. 156",
  },
  {
    question:
      "A can complete a task in 12 days, and B can complete the same task in 16 days. How many days will it take for them to complete the task if they work together?",
    options: ["A. 6.5 days", "B. 6.85 days", "C. 6.9 days", "D. 7 days"],
    correctAnswer: "C. 6.9 days",
  },
  {
    question:
      "The sum of the ages of a father and his son is 60 years. If the father is 4 times older than his son, what is the son’s age?",
    options: ["A. 10 years", "B. 12 years", "C. 15 years", "D. 20 years"],
    correctAnswer: "C. 15 years",
  },

  // Verbal Reasoning Questions
  {
    question:
      "In a certain code, 'TABLE' is written as 'GZOVI'. How will the word 'CHAIR' be written in that code?",
    options: ["A. XNZSV", "B. YNZWU", "C. XMZSU", "D. XMZSV"],
    correctAnswer: "D. XMZSV",
  },
  {
    question:
      "Complete the analogy: 'Doctor is to Patient as Teacher is to ___.'",
    options: ["A. School", "B. Principal", "C. Student", "D. Subject"],
    correctAnswer: "C. Student",
  },
  {
    question:
      "Choose the word most similar in meaning to 'Eloquent':\n'The speaker was eloquent, captivating the audience with her words.'",
    options: ["A. Quiet", "B. Persuasive", "C. Hesitant", "D. Awkward"],
    correctAnswer: "B. Persuasive",
  },
  {
    question:
      "Find the odd one out: 'Mango, Apple, Banana, Potato, Orange.'",
    options: ["A. Mango", "B. Potato", "C. Apple", "D. Orange"],
    correctAnswer: "B. Potato",
  },
  {
    question:
      "A series is given as: '3, 6, 18, 72, ___.'\nFind the next term in the series.",
    options: ["A. 120", "B. 144", "C. 360", "D. 3600"],
    correctAnswer: "C. 360",
  },
  {
    question:
      "In a group of friends, Neha is taller than Priya, who is shorter than Sameer. Ravi is taller than Sameer but shorter than Neha. Who is the shortest?",
    options: ["A. Neha", "B. Priya", "C. Sameer", "D. Ravi"],
    correctAnswer: "B. Priya",
  },
  {
    question:
      "If 'FUTURE' is coded as 'HVWXVG', how will 'PRESENT' be coded in the same way?",
    options: ["A. QTGUFO", "B. QTGVGO", "C. QTGVHP", "D. QTGVFO"],
    correctAnswer: "D. QTGVFO",
  },
  {
    question:
      "Choose the word most opposite in meaning to 'Generous':\n'The host was generous, offering everyone plenty of food.'",
    options: ["A. Selfish", "B. Kind", "C. Wealthy", "D. Friendly"],
    correctAnswer: "A. Selfish",
  },
  {
    question:
      "Find the missing term in the series: '2, 6, 12, 20, ___.'\nWhich number comes next?",
    options: ["A. 28", "B. 30", "C. 32", "D. 36"],
    correctAnswer: "A. 28",
  },
  {
    question:
      "Complete the analogy: 'Eye is to Vision as Ear is to ___.'",
    options: ["A. Sound", "B. Music", "C. Hearing", "D. Noise"],
    correctAnswer: "C. Hearing",
  },
];

// Combine all sets into one array
const allQuestionSets = [questions1, questions2, questions3, questions4, questions5];

const Quiz2 = () => {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [selectedAnswers, setSelectedAnswers] = useState({});
  const [timeLeft, setTimeLeft] = useState(300); // 5 minutes
  const [quizFinished, setQuizFinished] = useState(false);
  const [score, setScore] = useState(0);
  const [warningCount, setWarningCount] = useState(0);
  const [openWarningDialog, setOpenWarningDialog] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(true);

  // Randomly select a set of questions
  const [questions, setQuestions] = useState([]);

  useEffect(() => {
    // Select a random set of questions when the component mounts
    const randomSet = allQuestionSets[Math.floor(Math.random() * allQuestionSets.length)];
    setQuestions(randomSet);
  }, []);

  // Timer effect
  useEffect(() => {
    if (timeLeft > 0) {
      const timer = setTimeout(() => setTimeLeft(timeLeft - 1), 1000);
      return () => clearTimeout(timer);
    }
    if (timeLeft === 0) finishQuiz();
  }, [timeLeft]);

  // Disable text selection and copying
  useEffect(() => {
    document.body.style.userSelect = "none";
    document.body.style.webkitUserSelect = "none";
    document.body.style.msUserSelect = "none";
    document.body.style.mozUserSelect = "none";

    const handleCopy = (e) => {
      e.preventDefault();
    };
    document.addEventListener("copy", handleCopy);

    return () => {
      document.body.style.userSelect = "";
      document.body.style.webkitUserSelect = "";
      document.body.style.msUserSelect = "";
      document.body.style.mozUserSelect = "";
      document.removeEventListener("copy", handleCopy);
    };
  }, []);

  // Prevent right-click and other actions
  useEffect(() => {
    const handleContextMenu = (e) => {
      e.preventDefault();
    };
    document.addEventListener("contextmenu", handleContextMenu);

    return () => {
      document.removeEventListener("contextmenu", handleContextMenu);
    };
  }, []);

  // Detect tab switching or minimizing
  useEffect(() => {
    const handleVisibilityChange = () => {
      if (document.visibilityState === "hidden") {
        setWarningCount((prev) => prev + 1);
        setOpenWarningDialog(true);
      }
    };
    document.addEventListener("visibilitychange", handleVisibilityChange);

    return () => {
      document.removeEventListener("visibilitychange", handleVisibilityChange);
    };
  }, []);

  // Handle fullscreen change
  useEffect(() => {
    const handleFullscreenChange = () => {
      setIsFullscreen(document.fullscreenElement !== null);
    };
    document.addEventListener("fullscreenchange", handleFullscreenChange);

    return () => {
      document.removeEventListener("fullscreenchange", handleFullscreenChange);
    };
  }, []);

  // Trigger fullscreen automatically
  useEffect(() => {
    const element = document.documentElement;
    if (element.requestFullscreen) {
      element.requestFullscreen().catch((err) => {
        console.error("Error attempting to enable fullscreen mode:", err);
      });
    }
  }, []);

  const handleAnswerClick = (option) => {
    setSelectedAnswers({ ...selectedAnswers, [currentQuestion]: option });
  };

  const handleNext = () => {
    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
    }
  };

  const handlePrev = () => {
    if (currentQuestion > 0) {
      setCurrentQuestion(currentQuestion - 1);
    }
  };

  const finishQuiz = () => {
    let scoreCount = 0;
    questions.forEach((q, index) => {
      if (selectedAnswers[index] === q.correctAnswer) {
        scoreCount++;
      }
    });
    setScore(scoreCount);
    setQuizFinished(true);
  };

  const handleCloseWarningDialog = () => {
    setOpenWarningDialog(false);
    if (warningCount >= 3) {
      finishQuiz();
    }
  };

  return (
    <Grid
      container
      spacing={2}
      sx={{
        height: "100vh",
        padding: 4,
        backgroundColor: "#f5f5f5",
      }}
    >
      {quizFinished ? (
        <Grid item xs={12}>
          <Card
            sx={{
              padding: 4,
              textAlign: "center",
              backgroundColor: "#008080",
              color: "#fff",
              boxShadow: 3,
            }}
          >
            <CardContent>
              <Typography variant="h3" fontWeight="bold">
                Quiz Completed!
              </Typography>
              <Typography variant="h4" sx={{ marginTop: 3 }}>
                Your Score: {score} / {questions.length}
              </Typography>
              <Typography variant="h5" sx={{ marginTop: 2 }}>
                Thank you for participating!
              </Typography>
            </CardContent>
          </Card>
        </Grid>
      ) : (
        <>
          {/* Main Quiz Area */}
          <Grid item xs={12} md={8}>
            <Card sx={{ padding: 3, boxShadow: 3 }}>
              <CardContent>
                <Typography variant="h4" fontWeight="bold" sx={{ marginBottom: 2 }}>
                  Question {currentQuestion + 1} / {questions.length}
                </Typography>
                <Typography variant="h5">{questions[currentQuestion]?.question}</Typography>
              </CardContent>
            </Card>
            <Grid container spacing={2} sx={{ marginTop: 3 }}>
              {questions[currentQuestion]?.options.map((option, index) => (
                <Grid item xs={12} key={index}>
                  <Button
                    variant={selectedAnswers[currentQuestion] === option ? "contained" : "outlined"}
                    fullWidth
                    onClick={() => handleAnswerClick(option)}
                    sx={{
                      fontSize: "1.1rem",
                      padding: "15px",
                      backgroundColor:
                        selectedAnswers[currentQuestion] === option ? "#008080" : "inherit",
                      color: selectedAnswers[currentQuestion] === option ? "#fff" : "inherit",
                      "&:hover": {
                        backgroundColor:
                          selectedAnswers[currentQuestion] === option ? "#006666" : "#f5f5f5",
                      },
                    }}
                  >
                    {option}
                  </Button>
                </Grid>
              ))}
            </Grid>
            <Grid container justifyContent="space-between" sx={{ marginTop: 3 }}>
              <Button
                variant="contained"
                onClick={handlePrev}
                disabled={currentQuestion === 0}
                sx={{ fontSize: "1.1rem", padding: "10px 20px", backgroundColor: "#008080" }}
              >
                Prev
              </Button>
              {currentQuestion === questions.length - 1 ? (
                <Button
                  variant="contained"
                  color="success"
                  onClick={finishQuiz}
                  sx={{ fontSize: "1.1rem", padding: "10px 20px", backgroundColor: "#008080" }}
                >
                  Submit
                </Button>
              ) : (
                <Button
                  variant="contained"
                  onClick={handleNext}
                  sx={{ fontSize: "1.1rem", padding: "10px 20px", backgroundColor: "#008080" }}
                >
                  Next
                </Button>
              )}
            </Grid>
          </Grid>

          {/* Sidebar with Question Navigation and Timer */}
          <Grid item xs={12} md={4}>
            <Card sx={{ padding: 3, boxShadow: 3 }}>
              <Typography variant="h4" fontWeight="bold">
                Time Left: {Math.floor(timeLeft / 60)}:{timeLeft % 60 < 10 ? "0" : ""}
                {timeLeft % 60}
              </Typography>
              <Typography variant="h4" fontWeight="bold" sx={{ marginTop: 3 }}>
                Question Navigation
              </Typography>
              <Grid container spacing={1} sx={{ marginTop: 2 }}>
                {questions.map((_, index) => (
                  <Grid item xs={3} key={index}>
                    <Button
                      variant={currentQuestion === index ? "contained" : "outlined"}
                      onClick={() => setCurrentQuestion(index)}
                      sx={{
                        minWidth: 50,
                        fontSize: "1.1rem",
                        backgroundColor:
                          currentQuestion === index ? "#008080" : "inherit",
                        color: currentQuestion === index ? "#fff" : "inherit",
                      }}
                    >
                      {index + 1}
                    </Button>
                  </Grid>
                ))}
              </Grid>
            </Card>
          </Grid>
        </>
      )}

      {/* Warning Dialog */}
      <Dialog open={openWarningDialog} onClose={handleCloseWarningDialog}>
        <DialogTitle>Warning</DialogTitle>
        <DialogContent>
          <Typography>
            You are not allowed to leave the test. This is warning {warningCount} of 3.
          </Typography>
        </DialogContent>
        <DialogActions>
          <Button onClick={handleCloseWarningDialog} color="primary">
            OK
          </Button>
        </DialogActions>
      </Dialog>
    </Grid>
  );
};

export default Quiz2;