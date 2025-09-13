import { Question, Category } from '../types/quiz';

export const categories: Category[] = [
  {
    id: 'arithmetic',
    name: 'Arithmetic Aptitude',
    description: 'Basic arithmetic operations and number problems',
    icon: '🧮',
    color: 'bg-blue-500',
    totalQuestions: 10
  },
  {
    id: 'data-interpretation',
    name: 'Data Interpretation',
    description: 'Charts, graphs, tables and data analysis',
    icon: '📊',
    color: 'bg-indigo-500',
    totalQuestions: 10
  },
  {
    id: 'verbal-ability',
    name: 'Verbal Ability',
    description: 'Grammar, vocabulary and language skills',
    icon: '📝',
    color: 'bg-green-500',
    totalQuestions: 10
  },
  {
    id: 'logical-reasoning',
    name: 'Logical Reasoning',
    description: 'Analytical and logical problem solving',
    icon: '🧠',
    color: 'bg-purple-500',
    totalQuestions: 10
  },
  {
    id: 'verbal-reasoning',
    name: 'Verbal Reasoning',
    description: 'Critical thinking with verbal information',
    icon: '💭',
    color: 'bg-teal-500',
    totalQuestions: 10
  },
  {
    id: 'nonverbal-reasoning',
    name: 'Nonverbal Reasoning',
    description: 'Visual patterns and spatial reasoning',
    icon: '🔷',
    color: 'bg-orange-500',
    totalQuestions: 10
  }
];

export const questions: Question[] = [
  // Arithmetic Aptitude
  {
    id: 1,
    category: 'arithmetic',
    question: 'If the sum of three consecutive odd numbers is 63, what is the middle number?',
    options: ['19', '21', '23', '25'],
    correctAnswer: 1,
    explanation: 'Let the three consecutive odd numbers be x, x+2, x+4. Sum = x + (x+2) + (x+4) = 3x + 6 = 63. So x = 19, and the middle number is 21.',
    difficulty: 'medium'
  },
  {
    id: 2,
    category: 'arithmetic',
    question: 'A train 240m long passes a pole in 24 seconds. What is the speed of the train?',
    options: ['36 km/hr', '40 km/hr', '42 km/hr', '44 km/hr'],
    correctAnswer: 0,
    explanation: 'Speed = Distance/Time = 240m/24s = 10 m/s = 10 × 3.6 = 36 km/hr',
    difficulty: 'easy'
  },
  {
    id: 3,
    category: 'arithmetic',
    question: 'What is the compound interest on Rs. 8000 for 2 years at 5% per annum?',
    options: ['Rs. 820', 'Rs. 800', 'Rs. 840', 'Rs. 860'],
    correctAnswer: 0,
    explanation: 'CI = P(1+r/100)^n - P = 8000(1.05)^2 - 8000 = 8820 - 8000 = 820',
    difficulty: 'medium'
  },
  
  // Data Interpretation
  {
    id: 4,
    category: 'data-interpretation',
    question: 'A company\'s sales data shows: Q1: 100 units, Q2: 150 units, Q3: 120 units, Q4: 180 units. What is the percentage increase from Q1 to Q4?',
    options: ['60%', '70%', '80%', '90%'],
    correctAnswer: 2,
    explanation: 'Percentage increase = ((180-100)/100) × 100 = 80/100 × 100 = 80%',
    difficulty: 'medium'
  },
  {
    id: 5,
    category: 'data-interpretation',
    question: 'In a pie chart, if a sector represents 72°, what percentage of the total does it represent?',
    options: ['15%', '18%', '20%', '25%'],
    correctAnswer: 2,
    explanation: 'Percentage = (72°/360°) × 100 = 20%',
    difficulty: 'easy'
  },
  
  // Verbal Ability
  {
    id: 6,
    category: 'verbal-ability',
    question: 'Choose the word that is most nearly opposite to "ABUNDANT"',
    options: ['Scarce', 'Plenty', 'Sufficient', 'Adequate'],
    correctAnswer: 0,
    explanation: 'Abundant means plentiful or existing in large quantities. Scarce means insufficient or in short supply.',
    difficulty: 'easy'
  },
  {
    id: 7,
    category: 'verbal-ability',
    question: 'Choose the correct sentence:',
    options: [
      'Neither of the students have completed their assignment',
      'Neither of the students has completed their assignment',
      'Neither of the students have completed his assignment',
      'Neither of the students has completed his assignment'
    ],
    correctAnswer: 3,
    explanation: '"Neither" is singular and takes singular verb "has". Since we don\'t know the gender, "his" is grammatically correct in formal English.',
    difficulty: 'hard'
  },
  
  // Logical Reasoning
  {
    id: 8,
    category: 'logical-reasoning',
    question: 'In a certain code, FLOWER is written as EKNVDQ. How is GARDEN written in that code?',
    options: ['FZQCDK', 'FZQCDM', 'FZQCDE', 'FZQCDN'],
    correctAnswer: 1,
    explanation: 'Each letter is shifted one position backward in the alphabet. G→F, A→Z, R→Q, D→C, E→D, N→M',
    difficulty: 'medium'
  },
  {
    id: 9,
    category: 'logical-reasoning',
    question: 'Find the missing number in the series: 2, 6, 12, 20, 30, ?',
    options: ['40', '42', '45', '48'],
    correctAnswer: 1,
    explanation: 'Pattern: n(n+1). 1×2=2, 2×3=6, 3×4=12, 4×5=20, 5×6=30, 6×7=42',
    difficulty: 'easy'
  },
  
  // Verbal Reasoning
  {
    id: 10,
    category: 'verbal-reasoning',
    question: 'If all roses are flowers and some flowers are red, which conclusion is definitely true?',
    options: ['All roses are red', 'Some roses are red', 'No roses are red', 'Some roses may be red'],
    correctAnswer: 3,
    explanation: 'From the given statements, we cannot definitively conclude about roses being red, but it\'s possible that some roses may be red.',
    difficulty: 'medium'
  },
  {
    id: 11,
    category: 'verbal-reasoning',
    question: 'Statement: "All students who study hard pass the exam." Which of the following can be concluded?',
    options: [
      'All students pass the exam',
      'Students who don\'t study hard fail the exam',
      'If John passed, he studied hard',
      'If Mary didn\'t study hard, she failed'
    ],
    correctAnswer: 1,
    explanation: 'This is a valid logical conclusion. If studying hard is necessary to pass, then not studying hard leads to failure.',
    difficulty: 'hard'
  },
  
  // Nonverbal Reasoning
  {
    id: 12,
    category: 'nonverbal-reasoning',
    question: 'In a sequence of shapes: Circle, Square, Triangle, Circle, Square, ?, what comes next?',
    options: ['Circle', 'Square', 'Triangle', 'Pentagon'],
    correctAnswer: 2,
    explanation: 'The pattern repeats every 3 shapes: Circle, Square, Triangle. After Square comes Triangle.',
    difficulty: 'easy'
  },
  {
    id: 13,
    category: 'nonverbal-reasoning',
    question: 'If a cube is painted red on all faces and then cut into 27 smaller cubes, how many small cubes will have exactly 2 faces painted?',
    options: ['8', '12', '6', '4'],
    correctAnswer: 1,
    explanation: 'The cubes with exactly 2 faces painted are located on the edges but not at corners. A 3×3×3 cube has 12 such edge cubes.',
    difficulty: 'hard'
  },
  
  // Additional questions for better coverage
  {
    id: 14,
    category: 'arithmetic',
    question: 'A shopkeeper marks his goods 40% above cost price and gives a discount of 25%. What is his profit percentage?',
    options: ['5%', '10%', '15%', '20%'],
    correctAnswer: 0,
    explanation: 'Let CP = 100. MP = 140. SP = 140 × 0.75 = 105. Profit% = (105-100)/100 × 100 = 5%',
    difficulty: 'medium'
  },
  {
    id: 15,
    category: 'data-interpretation',
    question: 'A bar chart shows production: Jan-50, Feb-60, Mar-40, Apr-70. What is the average monthly production?',
    options: ['50', '55', '60', '65'],
    correctAnswer: 1,
    explanation: 'Average = (50+60+40+70)/4 = 220/4 = 55',
    difficulty: 'easy'
  },
  {
    id: 16,
    category: 'verbal-ability',
    question: 'Find the synonym of "METICULOUS":',
    options: ['Careless', 'Careful', 'Quick', 'Slow'],
    correctAnswer: 1,
    explanation: 'Meticulous means showing great attention to detail; very careful and precise.',
    difficulty: 'easy'
  },
  {
    id: 17,
    category: 'logical-reasoning',
    question: 'If A is taller than B, B is taller than C, and C is taller than D, who is the shortest?',
    options: ['A', 'B', 'C', 'D'],
    correctAnswer: 3,
    explanation: 'From the given relationships: A > B > C > D, so D is the shortest.',
    difficulty: 'easy'
  },
  {
    id: 18,
    category: 'verbal-reasoning',
    question: 'Premise: "If it rains, the ground gets wet." It is raining. What can you conclude?',
    options: ['The ground might get wet', 'The ground will not get wet', 'The ground gets wet', 'Cannot determine'],
    correctAnswer: 2,
    explanation: 'This is a valid deductive argument (modus ponens). If the premise is true and it\'s raining, then the ground gets wet.',
    difficulty: 'medium'
  },
  {
    id: 19,
    category: 'nonverbal-reasoning',
    question: 'In a mirror image, how would the letter "R" appear?',
    options: ['R', 'Я', 'ᴿ', 'ɿ'],
    correctAnswer: 1,
    explanation: 'In a mirror image, the letter R would appear reversed, similar to the Cyrillic letter Я.',
    difficulty: 'medium'
  },
  {
    id: 20,
    category: 'arithmetic',
    question: 'What is 15% of 240?',
    options: ['30', '36', '40', '45'],
    correctAnswer: 1,
    explanation: '15% of 240 = (15/100) × 240 = 0.15 × 240 = 36',
    difficulty: 'easy'
  },
  {
    id: 21,
    category: 'arithmetic',
    question: 'The least perfect square, which is divisible by each of 21, 36 and 66 is:',
    options: ['213444','214344','214434','231444'],
    correctAnswer: 0,
    explanation: 'L.C.M. of 21, 36, 66 = 2772 Now, 2772 = 2 x 2 x 3 x 3 x 7 x 11 To make it a perfect square, it must be multiplied by 7 x 11. So, required number = 2**2 x 3**2 x 7**2 x 11**2 = 213444',
    difficulty: 'hard'
  },
    {
    id: 22,
    category: 'arithmetic',
    question: 'If one-third of one-fourth of a number is 15, then three-tenth of that number is:',
    options: ['35', '36', '45', '54'],
    correctAnswer: 3,
    explanation: 'Let the number be x. Then,	1/3	1/4	of x = 15      x = 15 x 3 x 4 = 180. So, required number =	(3/10 x 180) = 54',
    difficulty: 'medium'
  },
  {
    id: 23,
    category: 'arithmetic',
    question: 'The sum of ages of 5 children born at the intervals of 3 years each is 50 years. What is the age of the youngest child?',
    options: ['4 years','8 years','10 years','none of these'],
    correctAnswer: 0,
    explanation: 'Let the ages of children be x, (x + 3), (x + 6), (x + 9) and (x + 12) years.Then, x + (x + 3) + (x + 6) + (x + 9) + (x + 12) = 50  5x = 20  x = 4. Age of the youngest child = x = 4 years.',
    difficulty: 'medium'
  },
  {
    id: 24,
    category: 'arithmetic',
    question: ' A is two years older than B who is twice as old as C. If the total of the ages of A, B and C be 27, then how old is B?',
    options: ['7', '8', '9', '11'],
    correctAnswer: 3,
    explanation:'Let C s age be x years. Then, B is age = 2x years. A is age = (2x + 2) years. (2x + 2) + 2x + x = 27 5x = 25 x = 5.Hence, B is age = 2x = 10 years.',
    difficulty: 'hard'
  },
  {
    id: 25,
    category: 'arithmetic',
    question: 'An accurate clock shows 8 o clock in the morning. Through how may degrees will the hour hand rotate when the clock shows 2 o clock in the afternoon?',
    options: ['144°', '150°', '168°', '180°'],
    correctAnswer: 3,
    explanation: 'Angle traced by the hour hand in 6 hours = (360/12	x 6)°	= 180°.',
    difficulty: 'easy'
  },
  {
    id: 26,
    category: 'data-interpretation',
    question: 'What is the ratio of the total sales of branch B2 for both years to the total sales of branch B4 for both years?',
    options: ['2:3', '3:5', '4:5', '7:9'],
    correctAnswer: 3,
    explanation: 'Required ratio =(75 + 65)	/(85 + 95)=140/180=7/9',
    difficulty: 'easy'
  },
  {
    id: 27,
    category: 'data-interpretation',
    question: 'What is the average sales of all the branches (in thousand numbers) for the year 2000?',
    options: ['73','80', '83', '88'],
    correctAnswer: 1,
    explanation: 'Average sales of all the six branches (in thousand numbers) for the year 2000 =	1/6*[80 + 75 + 95 + 85 + 75 + 70]=80',
    difficulty: 'easy'
  },
    {
    id: 28,
    category: 'data-interpretation',
    question: 'Total sales of branches B1, B3 and B5 together for both the years (in thousand numbers) is?',
    options: ['250','310', '435', '560'],
    correctAnswer: 3,
    explanation: 'Total sales of branches B1, B3 and B5 for both the years (in thousand numbers)=(80 + 105) + (95 + 110) + (75 + 95) = 560.',
    difficulty: 'medium'
  },
  {
    id: 29,
    category: 'data-interpretation',
    question: 'The foreign exchange reserves in 1997-98 was how many times that in 1994-95?',
    options: ['0.7','1.2', '1.4', '1.5'],
    correctAnswer: 3,
    explanation: 'Required ratio =	5040/3360=1.5.',
    difficulty: 'hard'
  },
   {
    id: 30,
    category: 'data-interpretation',
    question: 'What is the percentage increase in the production of Company Y from 1996 to 1999?',
    options: ['60%','45%', '50%', '30%'],
    correctAnswer: 0,
    explanation: 'Percentage increase in the production of Company Y from 1996 to 1999=[((40-25)/25)*100]% =[(15/25)*100]% =60%',
    difficulty: 'hard'
  },
   {
    id: 31,
    category: 'data-interpretation',
    question: 'The value of sales of finished goods in 1999 was approximately what percent of the sum of amount invested in Raw materials in the years 1997, 1998 and 1999?',
    options: ['33%','49%', '45%', '37%'],
    correctAnswer: 1,
    explanation: 'Required percentage	=[(600/(375+330+525))*100]% =48.78 ~49%',
    difficulty: 'hard'
  },
  {
    id: 32,
    category: 'data-interpretation',
    question: 'What was the percentage increase in production of fertilizers in 2002 compared to that in 1995?',
    options: ['320%','300%', '220%', '200%'],
    correctAnswer: 2,
    explanation: 'Required percentage	=[((80-25)/25)*100]% =220%',
    difficulty: 'hard'
  },
  {
    id: 33,
    category: 'verbal-ability',
    question: 'To make clean breast of',
    options: ['To gain prominence', 'To praise oneself', 'To confess without of reserve', 'To destroy before it blooms'],
    correctAnswer: 2,
    explanation:'When someone makes a clean breast of something, they reveal the truth openly and honestly, especially by confessing a mistake, guilt, or wrongdoing', 
    difficulty: 'easy'
  },
    {
    id: 34,
    category: 'verbal-ability',
    question: 'The word (Command Module) used twice in the given passage indicates perhaps that it deals with',
    options: ['an alarming journey', 'a journey into outer space', 'a frightful battle.', 'a commanding situation'],
    correctAnswer: 1,
    explanation:'The repeated use of the word Command Module clearly suggests that the passage is about space exploration or space travel, since that’s where this term is relevant.', 
    difficulty: 'easy'
  },
    {
    id: 35,
    category: 'verbal-ability',
    question: 'Fate smiles ...... those who untiringly grapple with stark realities of life',
    options: ['with', 'over', 'on', 'round'],
    correctAnswer: 2,
    explanation: 'The phrase “smile on” is an idiomatic expression meaning to show favor, to be kind, or to bless someone. Here, fate is personified as smiling on people who bravely face life.',
    difficulty: 'easy'
  },
   {
    id: 36,
    category: 'verbal-ability',
    question: 'Catching the earlier train will give us the ...... to do some shopping.',
    options: ['chance', 'luck', 'possibility', 'occasion'],
    correctAnswer: 0,
    explanation: 'The most idiomatic and natural phrase is “give us the chance to do some shopping.”It means catching the earlier train creates an opportunity (extra time) for shopping.',
    difficulty: 'easy'
  },
     {
    id: 37,
    category: 'verbal-ability',
    question: 'Extreme old age when a man behaves like a fool',
    options: ['imbecility', 'senility', 'dotage', 'Superannuation'],
    correctAnswer: 2,
    explanation: 'Dotage = extreme old age + foolish behavior (childlike state).Senility = old age + weakness (especially mental).Imbecility = general stupidity.Superannuation = retirement.',
    difficulty: 'easy'
  },
  {
    id: 38,
    category: 'verbal-ability',
    question: 'That which cannot be corrected',
    options: ['Unintelligible', 'Indelible', 'Illegible', 'Incorrigible'],
    correctAnswer: 3,
    explanation: 'Incorrigible (Adjective): (of a person or their tendencies) Not able to be corrected, improved, or reformed.',
    difficulty: 'easy'
  },
  {
    id: 39,
    category: 'verbal-ability',
    question: 'The workers are (hell bent at getting) what is due to them.',
    options: ['hell bent on getting', 'hell bent upon getting', 'No improvement', 'hell bent for getting'],
    correctAnswer: 0,
    explanation: 'The idom "hell-bent on"is followed by a gerund(the-ing form of a verb used as a noun). Therfore,"hell-bent on getting" accurately conveys the workers strong commitement to obtaining what is rightfully theirs',
    difficulty: 'easy'
  },
    {
    id: 40,
    category: 'logical-reasoning',
    question: 'Odometer is to mileage as compass is to',
    options: ['speed', 'hiking', 'needle', 'direction'],
    correctAnswer: 3,
    explanation: 'An odometer is an instrument used to measure mileage. A compass is an instrument used to determine direction. Choices a, b, and c are incorrect because none is an instrument.',
    difficulty: 'medium'
  },
  {
    id: 41,
    category: 'logical-reasoning',
    question: 'Yard is to inch as quart is to',
    options: ['gallon', 'ounce', 'milk', 'liquid'],
    correctAnswer: 1,
    explanation: 'A yard is a larger measure than an inch (a yard contains 36 inches). A quart is a larger measure than an ounce (a quart contains 32 ounces). Gallon (choice a) is incorrect because it is larger than a quart. Choices c and d are incorrect because they are not units of measurement',
    difficulty: 'medium'
  },
  {
    id: 42,
    category: 'logical-reasoning',
    question: 'Applying for Seasonal Employment occurs when a person requests to be considered for a job that is dependent on a particular season or time of year. Which situation below is the best example of Applying for Seasonal Employment?',
    options: ['The ski instructors at Top of the Peak Ski School work from December through March.', 
              'Matthew prefers jobs that allow him to work outdoors.', 
              'Doug is ice cream shop stays open until 11 p.m. during the summer months.',
              'Lucinda makes an appointment with the beach resort restaurant manager to interview for the summer waitressing position that was advertised in the newspaper.'],
    correctAnswer: 3,
    explanation: 'Although the ski instructors at Top of the Peak Ski School do work seasonally, choice a does not describe anyone applying for seasonal employment. In choice b, the statement that Matthew likes to work outdoors tells us nothing about seasonal employment or someone applying for it. And although choice d describes a business with seasonal hours, it does not describe a person applying for seasonal work. Choice c, on the other hand, very specifically depicts a person, Lucinda, who is applying for a job as a summer waitress at a beach resort, which is dependent upon a particular season of the year',
    difficulty: 'medium'
  },
  {
    id: 43,
    category: 'logical-reasoning',
    question: 'Blueberries cost more than strawberries.Blueberries cost less than raspberries.Raspberries cost more than strawberries and blueberries.If the first two statements are true, the third statement is',
    options: ['true', 'false', 'uncertain',],
    correctAnswer: 0,
    explanation: 'Because the first two statements are true, raspberries are the most expensive of the three.',
    difficulty: 'medium'
  },
   {
    id: 44,
    category: 'logical-reasoning',
    question: 'Statements: All bags are cakes. All lamps are cakes.Conclusions:Some lamps are bags.No lamp is bag.',
    options: ['Either I or II follows', 'Neither I nor II follows', 'Both I and II follow', 'None of these'],
    correctAnswer: 0,
    explanation: 'Since the middle term (cakes) is not distributed even once in the premises, no definite conclusion follows. However, I and II involve only the extreme terms and form a complementary pair. So, either I or II follows',
    difficulty: 'medium'
  },
  {
    id: 45,
    category: 'logical-reasoning',
    question: 'desert',
    options: ['cactus', 'arid', 'oasis', 'flat'],
    correctAnswer: 1,
    explanation: 'A desert is an arid tract of land. Not all deserts are flat (choice d). Not all deserts have cacti or oases (choices a and c).',
    difficulty: 'medium'
  },
  {
    id: 46,
    category: 'logical-reasoning',
    question: 'Vincent has a paper route. Each morning, he delivers 37 newspapers to customers in his neighborhood. It takes Vincent 50 minutes to deliver all the papers. If Vincent is sick or has other plans, his friend Thomas, who lives on the same street, will sometimes deliver the papers for him.',
    options: ['It takes Thomas more than 50 minutes to deliver the papers.', 
      'It is dark outside when Vincent begins his deliveries.',
       'Vincent and Thomas live in the same neighborhood.',
        'Thomas would like to have his own paper route.'],
    correctAnswer: 2,
    explanation: 'The fact that Vincent and Thomas live on the same street indicates that they live in the same neighborhood. There is no support for any of the other choices.',
    difficulty: 'medium'
  },
  {
    id: 47,
    category: 'verbal-reasoning',
    question: 'An Informal Gathering occurs when a group of people get together in a casual, relaxed manner. Which situation below is the best example of an Informal Gathering?',
    options: ['The book club meets on the first Thursday evening of every month.', 
      'Mary sends out 25 invitations for the bridal shower she is giving for her sister.', 
      'After finding out about his promotion, Jeremy and a few coworkers decide to go out for a quick drink after work.',
       'Whenever she eats at the Mexican restaurant, Clara seems to run into Peter'],
    correctAnswer: 2,
    explanation: 'After getting some good news, Jeremy and a few friends casually get together for a drink after work, thereby having an informal gathering. Choices a and c describe more formal types of gatherings. Choice d describes a chance or coincidental kind of meeting',
    difficulty: 'medium'
  },
    {
    id: 48,
    category: 'verbal-reasoning',
    question: 'CMM, EOO, GQQ, _____, KUU',
    options: ['GRR','GSS','ISS','ITT'],
    correctAnswer: 2,
    explanation: 'The first letters are in alphabetical order with a letter skipped in between each segment: C, E, G, I, K. The second and third letters are repeated; they are also in order with a skipped letter: M, O, Q, S, U.',
    difficulty: 'medium'
  },
  {
    id: 49,
    category: 'verbal-reasoning',
    question: 'BINDING:BOOK',
    options: ['criminal : gang','display : museum','frame : picture','nail : hammer'],
    correctAnswer: 2,
    explanation: 'A binding surrounds a book; a frame surrounds a picture.',
    difficulty: 'medium'
  },
  {
    id: 50,
    category: 'verbal-reasoning',
    question: 'MONK : DEVOTION',
    options: ['rover : wanderlust','philistine : culture','explorer : contentment','maniac : pacifism'],
    correctAnswer: 0,
    explanation: 'Devotion is characteristic of a monk; wanderlust is characteristic of a rover.',
    difficulty: 'medium'
  },
  {
    id: 51,
    category: 'verbal-reasoning',
    question: 'If the legislature decides to fund the agricultural subsidy program, national radio, and the small business loan program, the only other single program that can be funded is',
    options: ['hurricane preparedness.','harbor improvements.','school music program.','senate office building remodeling.'],
    correctAnswer: 3,
    explanation: 'The total of the three programs (2 million + 0.5 million + 3 million) is 5.5 million. That leaves 1.5 million (7 million - 5.5 million), and the only single program needing that amount is the senate office building remodeling.',
    difficulty: 'medium'
  },
   {
    id: 52,
    category: 'verbal-reasoning',
    question: 'When they heard news of the hurricane, Maya and Julian decided to change their vacation plans. Instead of traveling to the island beach resort, they booked a room at a fancy new spa in the mountains. Their plans were a bit more expensive, but they did heard wonderful things about the spa and they were relieved to find availability on such short notice.',
    options: ['Maya and Julian take beach vacations every year.','It is usually necessary to book at least six months in advance at the spa.','Maya and Julian decided to change their vacation plans because of the hurricane.','The spa is overpriced.'],
    correctAnswer: 2,
    explanation: 'The first sentence makes this statement true. There is no support for choice a. The passage tells us that the spa vacation is more expensive than the island beach resort vacation, but that does not necessarily mean that the spa is overpriced; therefore, choice b cannot be supported. And even though the paragraph says that the couple was relieved to find a room on short notice, there is no information to support choice c, which says that it is usually necessary to book at the spa at least six months in advance.',
    difficulty: 'medium'
  },
   {
    id: 53,
    category: 'verbal-reasoning',
    question: 'Look at this series: V, VIII, XI, XIV, __, XX, ... What number should fill the blank?',
    options: ['XVII','XV','XXIII','XI'],
    correctAnswer: 0,
    explanation: 'This is a simple addition series; each number is 3 more than the previous number.',
    difficulty: 'medium'
  },
  {
    id: 54,
    category: 'nonverbal-reasoning',
    question: 'Which figure comes next?🔺 🔻 🔺 🔻 ?',
    options: ['🔺', '🔻', '▪️', '◼️'],
    correctAnswer: 1,
    explanation: 'The pattern alternates between upward and downward triangles, so after 🔺 comes 🔻',
    difficulty: 'easy'
  },
  {
    id: 55,
    category: 'nonverbal-reasoning',
    question: 'How many triangles in a star formed by two overlapping triangles?',
    options: ['4', '6', '8', '10'],
    correctAnswer: 3,
    explanation:'All subdivisions ensure 10 triangles total',
    difficulty: 'easy'
  },
    {
    id: 56,
    category: 'nonverbal-reasoning',
    question: 'If a folded sheet is cut on the edge, how many holes appear when opened?',
    options: ['1', '2', '3', '4'],
    correctAnswer: 1,
    explanation:'Edger cuts yield symmetry when unfolded',
    difficulty: 'easy'
  },
  {
    id: 57,
    category: 'nonverbal-reasoning',
    question: 'Complete the right half of a butterfly shape',
    options: ['Mirrored right half', 'Left half again', 'cicle', 'Triangle'],
    correctAnswer: 0,
    explanation:'The butterflys wings are symmetric,so the answer is a mirror image',
    difficulty: 'easy'
  },
  {
    id: 58,
    category: 'nonverbal-reasoning',
    question: 'A square rotated 90° clockwise four times returns to which position?',
    options: ['Roatated 180°', 'Roatated 270°', 'Roatated 90°', 'Same as start'],
    correctAnswer: 0,
    explanation:'Total rotation = 360°, so it returns to initial position.',
    difficulty: 'easy'
  },
  {
    id: 59,
    category: 'nonverbal-reasoning',
    question: 'Find the figure that does not belong to the group.● ▲ ■ ★ □',
    options: ['●',' ▲','■','□'],
    correctAnswer: 1,
    explanation:'Except the circle (●), all other shapes have straight sides.',
    difficulty: 'easy'
  },
    {
    id: 60,
    category: 'nonverbal-reasoning',
    question: 'Which shape is hidden inside the given complex figure?',
    options: ['Triangle','Pentagon','Square','Circle'],
    correctAnswer: 0,
    explanation:'By closely observing, a triangle is embedded in the larger figure.',
    difficulty: 'easy'
  }
]