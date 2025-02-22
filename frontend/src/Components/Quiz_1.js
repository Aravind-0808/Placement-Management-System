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
      "A train 240 meters long is running at a speed of 60 km/h. How long will it take to pass a platform 360 meters long?",
    options: ["A. 30 seconds", "B. 36 seconds", "C. 40 seconds", "D. 45 seconds"],
    correctAnswer: "C. 40 seconds",
  },
  {
    question:
      "Two numbers are in the ratio 3:4. If their sum is 56, find the larger number.",
    options: ["A. 21", "B. 24", "C. 32", "D. 36"],
    correctAnswer: "C. 32",
  },
  {
    question:
      "A shopkeeper buys an article for Rs. 500 and sells it for Rs. 600. What is the profit percentage?",
    options: ["A. 10%", "B. 15%", "C. 20%", "D. 25%"],
    correctAnswer: "D. 25%",
  },
  {
    question:
      "A boat travels 30 km upstream in 5 hours and returns the same distance downstream in 3 hours. What is the speed of the boat in still water?",
    options: ["A. 6 km/h", "B. 7 km/h", "C. 8 km/h", "D. 9 km/h"],
    correctAnswer: "C. 8 km/h",
  },
  {
    question:
      "The average age of a group of 5 people is 30 years. If one more person joins the group, increasing the average to 32 years, what is the age of the new person?",
    options: ["A. 35 years", "B. 38 years", "C. 40 years", "D. 42 years"],
    correctAnswer: "C. 40 years",
  },

  // Verbal Reasoning
  {
    question:
      "If 'DOG' is coded as 'EPI', what is the code for 'CAT'?",
    options: ["A. DBU", "B. DCB", "C. DBV", "D. DCU"],
    correctAnswer: "A. DBU",
  },
  {
    question:
      "Which of the following words does not belong to the group: 'Apple, Banana, Mango, Potato'?",
    options: ["A. Apple", "B. Banana", "C. Mango", "D. Potato"],
    correctAnswer: "D. Potato",
  },
  {
    question:
      "Find the next term in the series: '2, 6, 12, 20, 30, ___.'",
    options: ["A. 42", "B. 48", "C. 50", "D. 54"],
    correctAnswer: "A. 42",
  },
  {
    question:
      "Choose the correct analogy: 'Pen is to Write as Brush is to ___.'",
    options: ["A. Paint", "B. Erase", "C. Draw", "D. Color"],
    correctAnswer: "A. Paint",
  },
  {
    question:
      "Which of the following words is a synonym of 'Eminent': 'The scientist is eminent in his field of research.'",
    options: ["A. Unknown", "B. Famous", "C. Ordinary", "D. Lowly"],
    correctAnswer: "B. Famous",
  },

  // Coding
  {
    question:
      "What will the following Python code output?\npython\nx = [10, 20, 30]\nx.insert(1, 15)\nprint(x)\n",
    options: [
      "A. [10, 15, 20, 30]",
      "B. [15, 10, 20, 30]",
      "C. [10, 20, 15, 30]",
      "D. [10, 20, 30, 15]",
    ],
    correctAnswer: "A. [10, 15, 20, 30]",
  },
  {
    question:
      "What is the output of the following JavaScript code?\njavascript\nconsole.log(typeof NaN);\n",
    options: ["A. 'number'", "B. 'NaN'", "C. 'undefined'", "D. 'object'"],
    correctAnswer: "A. 'number'",
  },
  {
    question:
      "Which Python statement is used to stop a loop prematurely?",
    options: ["A. break", "B. continue", "C. pass", "D. exit"],
    correctAnswer: "A. break",
  },
  {
    question:
      "What will the following JavaScript code output?\njavascript\nconst a = [1, 2, 3];\na[3] = 4;\nconsole.log(a);\n",
    options: [
      "A. [1, 2, 3, 4]",
      "B. [1, 2, 3]",
      "C. Error",
      "D. Undefined",
    ],
    correctAnswer: "A. [1, 2, 3, 4]",
  },
  {
    question:
      "What is the output of this Python code?\npython\nx = [1, 2, 3]\nprint(x[::-1])\n",
    options: [
      "A. [1, 2, 3]",
      "B. [3, 2, 1]",
      "C. Error",
      "D. None of the above",
    ],
    correctAnswer: "B. [3, 2, 1]",
  },

  // Mixed Reasoning
  {
    question:
      "If 'PLANT' is written as 'QMBNU', how is 'TREE' written using the same rule?",
    options: ["A. USFF", "B. USGF", "C. USFG", "D. VSGF"],
    correctAnswer: "B. USGF",
  },
  {
    question:
      "Find the missing number in the series: 1, 4, 9, 16, 25, __.",
    options: ["A. 30", "B. 35", "C. 36", "D. 49"],
    correctAnswer: "C. 36",
  },
  {
    question:
      "Which of the following statements is logically equivalent to: 'If John studies, he will pass the exam.'?",
    options: [
      "A. If John does not study, he will pass the exam.",
      "B. If John does not pass the exam, he did not study.",
      "C. If John passes the exam, he did not study.",
      "D. If John studies, he will not pass the exam.",
    ],
    correctAnswer: "B. If John does not pass the exam, he did not study.",
  },
  {
    question:
      "A clock shows 3:15. What is the angle between the hour hand and the minute hand?",
    options: ["A. 7.5°", "B. 15°", "C. 22.5°", "D. 30°"],
    correctAnswer: "C. 22.5°",
  },
  {
    question:
      "Which number does not belong to the group: 3, 5, 7, 9, 11?",
    options: ["A. 3", "B. 5", "C. 7", "D. 9"],
    correctAnswer: "D. 9",
  },
];

const questions2 = [
  // Aptitude Questions
  {
    question:
      "A container has 60 liters of a solution, out of which 25% is alcohol. How much alcohol must be added to make it a 40% alcohol solution?",
    options: ["A. 15 liters", "B. 10 liters", "C. 12 liters", "D. 18 liters"],
    correctAnswer: "A. 15 liters",
  },
  {
    question:
      "A sum of Rs. 12,000 is invested at a simple interest rate of 8% per annum. What will be the total amount after 3 years?",
    options: ["A. Rs. 14,400", "B. Rs. 14,800", "C. Rs. 15,200", "D. Rs. 15,000"],
    correctAnswer: "A. Rs. 14,400",
  },
  {
    question:
      "A shopkeeper gives a 20% discount on an item marked at Rs. 1,200. If he still makes a profit of 20%, what was the cost price of the item?",
    options: ["A. Rs. 800", "B. Rs. 900", "C. Rs. 1,000", "D. Rs. 960"],
    correctAnswer: "B. Rs. 900",
  },
  {
    question:
      "Two pipes can fill a tank in 12 hours and 15 hours, respectively. If both pipes are opened together, how long will it take to fill the tank?",
    options: ["A. 6 hours", "B. 6.5 hours", "C. 6.67 hours", "D. 7 hours"],
    correctAnswer: "C. 6.67 hours",
  },
  {
    question:
      "A person bought 4 apples and 3 bananas for Rs. 60, and 2 apples and 5 bananas for Rs. 50. Find the cost of one apple.",
    options: ["A. Rs. 10", "B. Rs. 12", "C. Rs. 15", "D. Rs. 8"],
    correctAnswer: "B. Rs. 12",
  },

  // Verbal Reasoning
  {
    question:
      "In a certain code, 'FLOWER' is written as 'GKPXFS'. What is the code for 'GARDEN'?",
    options: ["A. HBSDFO", "B. HBSFEO", "C. HBSEFO", "D. HBSEFO"],
    correctAnswer: "C. HBSEFO",
  },
  {
    question:
      "Complete the series: 'DEF, GHI, JKL, ___, PQR'. Find the missing set by analyzing the sequence.",
    options: ["A. NOP", "B. MNO", "C. NMQ", "D. NQR"],
    correctAnswer: "B. MNO",
  },
  {
    question:
      "Find the odd one out: 'Dog, Cat, Tiger, Lion'. Analyze the category and behavior of the given options.",
    options: ["A. Dog", "B. Cat", "C. Tiger", "D. Lion"],
    correctAnswer: "A. Dog",
  },
  {
    question:
      "Choose the synonym for 'Eloquent': 'She was admired for her eloquent speech at the seminar.'",
    options: ["A. Fluent", "B. Harsh", "C. Silent", "D. Unclear"],
    correctAnswer: "A. Fluent",
  },
  {
    question:
      "Complete the analogy: 'Leg is to Walk as Wing is to ___.'",
    options: ["A. Fly", "B. Crawl", "C. Hop", "D. Swim"],
    correctAnswer: "A. Fly",
  },

  // Coding
  {
    question:
      "What will the following Python code output?\npython\nx = [1, 2, 3]\nx.append([4, 5])\nprint(len(x))\n",
    options: ["A. 4", "B. 5", "C. 6", "D. 3"],
    correctAnswer: "A. 4",
  },
  {
    question:
      "What will the following JavaScript code output?\njavascript\nlet a = 10;\nconsole.log(a++);\n",
    options: ["A. 10", "B. 11", "C. 9", "D. Error"],
    correctAnswer: "A. 10",
  },
  {
    question:
      "Which of the following Python statements will create a dictionary?",
    options: [
      "A. my_dict = {}",
      "B. my_dict = []",
      "C. my_dict = ()",
      "D. my_dict = ''",
    ],
    correctAnswer: "A. my_dict = {}",
  },
  {
    question:
      "What is the output of this Python snippet?\npython\nx = {1, 2, 3}\nx.remove(4)\n",
    options: [
      "A. {1, 2}",
      "B. {2, 3}",
      "C. Error",
      "D. {1, 2, 3}",
    ],
    correctAnswer: "C. Error",
  },
  {
    question:
      "What will the following JavaScript code snippet output?\njavascript\nconsole.log(typeof null);\n",
    options: ["A. 'object'", "B. 'null'", "C. 'undefined'", "D. 'number'"],
    correctAnswer: "A. 'object'",
  },

  // Mixed Reasoning
  {
    question:
      "If 'TABLE' is written as 'UBCMF', how is 'CHAIR' written using the same code?",
    options: ["A. DIBJS", "B. DHBJS", "C. DIBJR", "D. DICJR"],
    correctAnswer: "A. DIBJS",
  },
  {
    question:
      "Find the missing number in the series: 2, 6, 12, 20, 30, __, 56.",
    options: ["A. 36", "B. 42", "C. 44", "D. 48"],
    correctAnswer: "B. 42",
  },
  {
    question:
      "If 'LAMP' is written as 'NCPU', how is 'DESK' written?",
    options: ["A. FGUM", "B. FGVN", "C. FGUL", "D. FGUN"],
    correctAnswer: "D. FGUN",
  },
  {
    question:
      "A man walks 5 km south, then 3 km east, and finally 2 km north. How far is he from his starting point?",
    options: ["A. 5 km", "B. 6 km", "C. 4 km", "D. 7 km"],
    correctAnswer: "B. 6 km",
  },
  {
    question:
      "Which of the following numbers is not divisible by 3? A number is divisible by 3 if the sum of its digits is divisible by 3.",
    options: ["A. 123", "B. 234", "C. 345", "D. 456"],
    correctAnswer: "C. 345",
  },
];

const questions3 = [
  // Aptitude Questions
  {
    question:
      "A man spends 40% of his income on rent, 20% on food, and 10% on transportation. If he saves Rs. 9,000, which is 30% of his income, calculate his total income.",
    options: ["A. Rs. 25,000", "B. Rs. 30,000", "C. Rs. 35,000", "D. Rs. 40,000"],
    correctAnswer: "B. Rs. 30,000",
  },
  {
    question:
      "A cyclist covers a distance of 24 km in 2 hours. If he increases his speed by 4 km/h, how long will it take him to cover the same distance?",
    options: ["A. 1 hour", "B. 1.5 hours", "C. 2 hours", "D. 2.5 hours"],
    correctAnswer: "B. 1.5 hours",
  },
  {
    question:
      "A tank can be filled in 8 hours by one pipe and in 12 hours by another pipe. If both pipes are opened together, how long will it take to fill the tank?",
    options: ["A. 4.8 hours", "B. 5 hours", "C. 4 hours", "D. 6 hours"],
    correctAnswer: "A. 4.8 hours",
  },
  {
    question:
      "A shopkeeper sells two items for Rs. 1,500 each, making a profit of 25% on one item and a loss of 25% on the other. What is the overall profit or loss?",
    options: ["A. No profit, no loss", "B. 6.25% loss", "C. 6.25% profit", "D. 5% loss"],
    correctAnswer: "B. 6.25% loss",
  },
  {
    question:
      "The ratio of the ages of two people is 3:5. If the sum of their ages is 40 years, what is the age of the younger person?",
    options: ["A. 15 years", "B. 18 years", "C. 12 years", "D. 10 years"],
    correctAnswer: "A. 15 years",
  },

  // Verbal Reasoning
  {
    question:
      "In a certain code, 'GLASS' is written as 'FMBTT'. Using the same pattern, how is 'STONE' written?",
    options: ["A. RSNMF", "B. RMNBF", "C. RSMBF", "D. RSNBF"],
    correctAnswer: "D. RSNBF",
  },
  {
    question:
      "Find the next term in the series: 'ACE, BDF, CEG, DFH, ___'. Observe the alphabetical pattern to deduce the correct term.",
    options: ["A. EGI", "B. EGH", "C. EHI", "D. FGI"],
    correctAnswer: "A. EGI",
  },
  {
    question:
      "Complete the analogy: 'Bird is to Nest as Bee is to __'. Use the relationship between the first pair to find the correct answer.",
    options: ["A. Hive", "B. Honey", "C. Flower", "D. Swarm"],
    correctAnswer: "A. Hive",
  },
  {
    question:
      "Which word best fits the sentence: 'The __ forest was full of towering trees that blocked out the sunlight.'",
    options: ["A. Dense", "B. Sparse", "C. Arid", "D. Barren"],
    correctAnswer: "A. Dense",
  },
  {
    question:
      "Identify the statement that logically follows: 'If it rains, the ground will be wet. It is raining now.'",
    options: [
      "A. The ground might be wet.",
      "B. The ground is definitely wet.",
      "C. It is not raining.",
      "D. None of these.",
    ],
    correctAnswer: "B. The ground is definitely wet.",
  },

  // Coding
  {
    question:
      "What is the output of this Python code?\npython\nx = [1, 2, 3, 4]\nprint(x[1:3])\n",
    options: ["A. [1, 2]", "B. [2, 3]", "C. [3, 4]", "D. Error"],
    correctAnswer: "B. [2, 3]",
  },
  {
    question:
      "What will the following JavaScript code snippet output?\njavascript\nconsole.log(1 + '1');\n",
    options: ["A. '11'", "B. 2", "C. Error", "D. '1 1'"],
    correctAnswer: "A. '11'",
  },
  {
    question:
      "Which keyword is used in Python to handle exceptions?\nAnalyze how Python deals with runtime errors.",
    options: ["A. catch", "B. throw", "C. try", "D. except"],
    correctAnswer: "D. except",
  },
  {
    question:
      "What is the output of this Python code?\npython\nx = 5\ny = lambda a: a * x\nprint(y(3))\n",
    options: ["A. 5", "B. 15", "C. 10", "D. Error"],
    correctAnswer: "B. 15",
  },
  {
    question:
      "What will this JavaScript code print?\njavascript\nlet a = [1, 2, 3];\nlet b = [...a];\nb.push(4);\nconsole.log(a);\n",
    options: ["A. [1, 2, 3, 4]", "B. [1, 2, 3]", "C. Error", "D. None of the above"],
    correctAnswer: "B. [1, 2, 3]",
  },

  // Mixed Reasoning
  {
    question:
      "In a code language, 'HELLO' is written as 'JGNNQ'. Using the same logic, how is 'WORLD' written?",
    options: ["A. YQTNF", "B. YTPOE", "C. YQNLE", "D. YQTNF"],
    correctAnswer: "A. YQTNF",
  },
  {
    question:
      "Find the missing number in the sequence: 3, 9, 27, 81, __. Identify the pattern in the multiplication to find the next number.",
    options: ["A. 162", "B. 243", "C. 324", "D. 405"],
    correctAnswer: "B. 243",
  },
  {
    question:
      "If 'PAPER' is coded as 'QBQFS', how would 'PENCIL' be coded using the same rule?",
    options: ["A. QFOCMJ", "B. QFOCMK", "C. QFOEMK", "D. QFOBMK"],
    correctAnswer: "B. QFOCMK",
  },
  {
    question:
      "A woman walks 6 km east, 8 km north, and 6 km west. How far is she from her starting point? Use geometry to calculate.",
    options: ["A. 6 km", "B. 8 km", "C. 10 km", "D. 12 km"],
    correctAnswer: "B. 8 km",
  },
  {
    question:
      "Which of the following numbers is not a prime number? A prime number is only divisible by 1 and itself.",
    options: ["A. 23", "B. 29", "C. 33", "D. 37"],
    correctAnswer: "C. 33",
  },
];

const questions4 = [
  // Aptitude Questions
  {
    question:
      "A train covers a distance of 360 km at a uniform speed. If the speed of the train is increased by 5 km/h, it takes one hour less to cover the same distance. What is the original speed of the train?",
    options: ["A. 30 km/h", "B. 36 km/h", "C. 40 km/h", "D. 45 km/h"],
    correctAnswer: "C. 40 km/h",
  },
  {
    question:
      "A man invests Rs. 15,000 in a business. At the end of the year, he receives Rs. 18,000. What is the percentage of profit earned by the man?",
    options: ["A. 15%", "B. 18%", "C. 20%", "D. 25%"],
    correctAnswer: "C. 20%",
  },
  {
    question:
      "If the sum of three consecutive even numbers is 54, what is the smallest of these numbers?",
    options: ["A. 16", "B. 18", "C. 20", "D. 22"],
    correctAnswer: "B. 18",
  },
  {
    question:
      "A car is moving at a speed of 72 km/h. How many meters does it cover in 5 seconds?",
    options: ["A. 100 m", "B. 150 m", "C. 200 m", "D. 250 m"],
    correctAnswer: "C. 200 m",
  },
  {
    question:
      "A person borrows Rs. 5,000 at an annual interest rate of 10%. What is the simple interest to be paid after 3 years?",
    options: ["A. Rs. 1,000", "B. Rs. 1,500", "C. Rs. 2,000", "D. Rs. 2,500"],
    correctAnswer: "B. Rs. 1,500",
  },

  // Verbal Reasoning
  {
    question:
      "In a certain code language, 'SCHOOL' is written as 'UEMQMN'. How is 'TEACHER' written in the same code?",
    options: ["A. VGCEJGT", "B. VGDGJGR", "C. VGCFJGR", "D. VGDEJGR"],
    correctAnswer: "D. VGDEJGR",
  },
  {
    question:
      "Complete the series: 'BDF, CFI, DHL, ___'. Analyze the alphabetical pattern in each set to find the next term.",
    options: ["A. EGK", "B. EIM", "C. EHL", "D. FJM"],
    correctAnswer: "B. EIM",
  },
  {
    question:
      "Find the odd one out from the given words: 'Triangle, Rectangle, Circle, Cube'. Look for the unique characteristic of one of the options.",
    options: ["A. Triangle", "B. Rectangle", "C. Circle", "D. Cube"],
    correctAnswer: "D. Cube",
  },
  {
    question:
      "Choose the word that is most opposite in meaning to the word 'Amicable'.",
    options: ["A. Hostile", "B. Peaceful", "C. Kind", "D. Polite"],
    correctAnswer: "A. Hostile",
  },
  {
    question:
      "Complete the analogy: 'Pen is to Writer as Brush is to __'.",
    options: ["A. Painter", "B. Sculptor", "C. Artist", "D. Engineer"],
    correctAnswer: "A. Painter",
  },

  // Coding
  {
    question:
      "What will be the output of this Python code?\npython\nx = 5\ndef multiply():\n    global x\n    x *= 2\nmultiply()\nprint(x)\n",
    options: ["A. 10", "B. 5", "C. Error", "D. None of the above"],
    correctAnswer: "A. 10",
  },
  {
    question:
      "What is the output of the following JavaScript code?\njavascript\nfunction test() {\n  return typeof arguments;\n}\nconsole.log(test());\n",
    options: ["A. 'array'", "B. 'object'", "C. 'undefined'", "D. 'function'"],
    correctAnswer: "B. 'object'",
  },
  {
    question:
      "Which of the following options correctly demonstrates a way to create a class in Python?",
    options: [
      "A. class MyClass {}",
      "B. def class MyClass:",
      "C. class MyClass:",
      "D. function MyClass()",
    ],
    correctAnswer: "C. class MyClass:",
  },
  {
    question:
      "What is the output of this JavaScript code?\njavascript\nconsole.log(2 + '2');\n",
    options: ["A. 4", "B. '22'", "C. Error", "D. '4'"],
    correctAnswer: "B. '22'",
  },
  {
    question:
      "What will the following Python code snippet print?\npython\nx = {1, 2, 3}\nx.add(4)\nx.add(2)\nprint(len(x))\n",
    options: ["A. 3", "B. 4", "C. 5", "D. Error"],
    correctAnswer: "B. 4",
  },

  // Mixed Reasoning
  {
    question:
      "In a coded language, 'HOUSE' is written as 'IPVTF'. Identify the pattern used and determine how 'TABLE' would be written.",
    options: ["A. UBCMF", "B. UACLF", "C. UBCLE", "D. UCALF"],
    correctAnswer: "A. UBCMF",
  },
  {
    question:
      "Find the missing number in the series: 1, 4, 9, 16, 25, __, 49. Identify the relationship between the numbers in the series to determine the missing term.",
    options: ["A. 36", "B. 42", "C. 40", "D. 50"],
    correctAnswer: "A. 36",
  },
  {
    question:
      "If 'TREE' is written as 'USFF' by shifting each letter forward in the alphabet by 1, how is 'PLANT' written?",
    options: ["A. QMBOU", "B. QNBOU", "C. QMBOU", "D. QMBNT"],
    correctAnswer: "A. QMBOU",
  },
  {
    question:
      "A woman walks 4 km north, 3 km west, and then 4 km south. How far is she from her starting point? Use the Pythagoras theorem to find the distance.",
    options: ["A. 2 km", "B. 3 km", "C. 4 km", "D. 5 km"],
    correctAnswer: "B. 3 km",
  },
  {
    question:
      "Which of the following is a prime number? Analyze the divisors of the options to determine the correct answer.",
    options: ["A. 21", "B. 31", "C. 39", "D. 49"],
    correctAnswer: "B. 31",
  },
];

const questions5 = [
  // Aptitude Questions
  {
    question:
      "A person travels 3 km north and then takes a right turn to travel 4 km east. Calculate the straight-line distance between the person's current position and the starting point using the Pythagoras theorem.",
    options: ["A. 5 km", "B. 6 km", "C. 7 km", "D. 8 km"],
    correctAnswer: "A. 5 km",
  },
  {
    question:
      "The cost price of an article is Rs. 450, and it is sold at a profit of 10%. Find the selling price of the article by calculating 10% of the cost price and adding it to the cost price.",
    options: ["A. Rs. 500", "B. Rs. 495", "C. Rs. 540", "D. Rs. 470"],
    correctAnswer: "B. Rs. 495",
  },
  {
    question:
      "Two dice are rolled together. Calculate the probability of getting a sum of 7 by listing all the possible combinations of numbers on the two dice that add up to 7.",
    options: ["A. 1/6", "B. 1/12", "C. 1/9", "D. 1/8"],
    correctAnswer: "A. 1/6",
  },
  {
    question:
      "The average of four numbers is 35. One of these numbers is 45. Calculate the sum of the remaining three numbers and find their average.",
    options: ["A. 30", "B. 32", "C. 33", "D. 34"],
    correctAnswer: "A. 30",
  },
  {
    question:
      "A shopkeeper marks an item at a certain price and offers a discount of 20% while still making a profit of 25%. If the cost price of the item is Rs. 240, calculate the marked price.",
    options: ["A. Rs. 300", "B. Rs. 360", "C. Rs. 400", "D. Rs. 450"],
    correctAnswer: "C. Rs. 400",
  },

  // Verbal Reasoning
  {
    question:
      "In a certain code, the word 'BOOK' is written as 'NPLL' by applying a specific pattern to each letter. Using the same pattern, determine how the word 'PEN' will be written.",
    options: ["A. QFO", "B. OLM", "C. NLL", "D. NFN"],
    correctAnswer: "B. OLM",
  },
  {
    question:
      "Find the missing term in the series: 'AZ, BY, CX, __'. Observe the relationship between letters and their positions in the alphabet to identify the next term.",
    options: ["A. DU", "B. EV", "C. DW", "D. DZ"],
    correctAnswer: "C. DW",
  },
  {
    question:
      "Complete the analogy: 'Water is to Thirst as Food is to __'. Analyze the relationship between the first pair to deduce the corresponding word for the second pair.",
    options: ["A. Hunger", "B. Taste", "C. Eat", "D. Flavor"],
    correctAnswer: "A. Hunger",
  },
  {
    question:
      "Which of the following is a synonym for the word 'Plausible'? It refers to something that appears logical or believable.",
    options: ["A. Believable", "B. Unlikely", "C. Questionable", "D. False"],
    correctAnswer: "A. Believable",
  },
  {
    question:
      "Consider the statements: 'All cats are animals. All animals are living beings.' Based on these statements, identify the conclusion that logically follows.",
    options: [
      "A. All cats are living beings.",
      "B. Some cats are not living beings.",
      "C. All living beings are cats.",
      "D. None of these.",
    ],
    correctAnswer: "A. All cats are living beings.",
  },

  // Coding
  {
    question:
      "What will be the output of the following JavaScript code snippet?\njavascript\nlet x = 10;\nlet y = x++;\nconsole.log(x, y);\n\nObserve how the post-increment operator affects the variables.",
    options: ["A. 10, 11", "B. 11, 11", "C. 11, 10", "D. 10, 10"],
    correctAnswer: "C. 11, 10",
  },
  {
    question:
      "What does the following Python function do?\npython\ndef reverse_string(s):\n    return s[::-1]\nprint(reverse_string('Python'))\n\nAnalyze how the slicing operation [::] modifies the input string.",
    options: [
      "A. Reverses the string 'Python'",
      "B. Replaces each character in 'Python'",
      "C. Outputs the original string",
      "D. Produces an error",
    ],
    correctAnswer: "A. Reverses the string 'Python'",
  },
  {
    question:
      "Which of the following is the correct syntax for defining a function in Python? Functions allow code reuse and logical structuring.",
    options: [
      "A. function myFunction() {}",
      "B. def my_function():",
      "C. function: myFunction()",
      "D. def: my_function()",
    ],
    correctAnswer: "B. def my_function():",
  },
  {
    question:
      "What will be the output of this Python code?\npython\nx = [1, 2, 3]\ny = x\nx.append(4)\nprint(y)\n\nUnderstand how mutable objects behave when assigned to another variable.",
    options: ["A. [1, 2, 3]", "B. [1, 2, 3, 4]", "C. [4]", "D. Error"],
    correctAnswer: "B. [1, 2, 3, 4]",
  },
  {
    question:
      "What will the following JavaScript code print?\njavascript\nconsole.log(typeof null);\n\nIdentify how JavaScript interprets the type of the null value.",
    options: ["A. 'null'", "B. 'undefined'", "C. 'object'", "D. 'boolean'"],
    correctAnswer: "C. 'object'",
  },

  // Mixed Reasoning
  {
    question:
      "If 'DOCTOR' is coded as 'FQEVQT' by shifting each letter forward in the alphabet by a fixed number, how would the word 'LAWYER' be coded using the same logic?",
    options: ["A. NCZYGT", "B. NBXGYN", "C. NCXZGT", "D. NAYGXT"],
    correctAnswer: "A. NCZYGT",
  },
  {
    question:
      "In a certain code, the word 'MANGO' is written as 'OBPMG'. Analyze the pattern of letter shifts to determine how the word 'APPLE' would be coded.",
    options: ["A. CQRMG", "B. CMRPQ", "C. CPRMG", "D. CRPMG"],
    correctAnswer: "D. CRPMG",
  },
  {
    question:
      "Find the missing term in the number sequence: 2, 6, 12, 20, __, 42. Identify the pattern in the differences between consecutive terms to calculate the next number.",
    options: ["A. 30", "B. 32", "C. 36", "D. 38"],
    correctAnswer: "C. 36",
  },
  {
    question:
      "A man walks 5 km south, 3 km east, and then 5 km north. Using geometry, calculate his straight-line distance from the starting point.",
    options: ["A. 2 km", "B. 3 km", "C. 5 km", "D. 4 km"],
    correctAnswer: "B. 3 km",
  },
  {
    question:
      "Which of the following numbers is a perfect square? A number is a perfect square if it can be expressed as the square of an integer. Consider: 144, 150, 157, 162.",
    options: ["A. 144", "B. 150", "C. 157", "D. 162"],
    correctAnswer: "A. 144",
  },
];
// Combine all sets into one array
const allQuestionSets = [questions1, questions2, questions3, questions4, questions5];

const Quiz1 = () => {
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

export default Quiz1;