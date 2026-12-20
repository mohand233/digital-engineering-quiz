/* Digital Engineering - Lessons 7 to 11 - question bank (80 questions) */
window.QUESTIONS = [
 {
  "q": "Digital signals take how many levels?",
  "o": [
   "Infinitely many values",
   "Exactly ten levels",
   "Any value between 0 and 5 V",
   "Only two levels: 0 and 1"
  ],
  "a": 3,
  "e": "الإشارة الرقمية مستويين بس، صفر وواحد، مش مستمرة زي التناظرية."
 },
 {
  "q": "Which statement about analog signals is correct?",
  "o": [
   "They cannot be stored at all",
   "They are always more reliable than digital",
   "They are continuous in time and in value",
   "They only take 0 and 1"
  ],
  "a": 2,
  "e": "الإشارة التناظرية مستمرة في الوقت والقيمة، عكس الرقمية اللي مقسّمة."
 },
 {
  "q": "The output of a combinational logic circuit depends on…",
  "o": [
   "the clock pulses",
   "its stored state",
   "its previous inputs",
   "only its present inputs"
  ],
  "a": 3,
  "e": "الدايرة التركيبية مفيش فيها ذاكرة، فالخرج بيعتمد على المدخلات الحالية بس."
 },
 {
  "q": "The output of a sequential logic circuit depends on…",
  "o": [
   "the number of gates only",
   "only its present inputs",
   "its present inputs and its stored state",
   "the clock only"
  ],
  "a": 2,
  "e": "الحالة المخزنة هي تاريخ المدخلات القديمة، فالخرج = الحاضر + المخزّن."
 },
 {
  "q": "Which of the following is NOT a combinational circuit?",
  "o": [
   "Multiplexer",
   "Decoder",
   "Full adder",
   "Counter"
  ],
  "a": 3,
  "e": "العداد بيخزّن الرقم بتاعه، فهو متتابع مش تركيبي."
 },
 {
  "q": "A sequential logic circuit contains…",
  "o": [
   "Logic gates only",
   "Feedback only",
   "Logic gates, memory elements and feedback",
   "Memory elements only"
  ],
  "a": 2,
  "e": "الدايرة المتتابعة = بوابات + ذاكرة + feedback، يعني كل اللي فات."
 },
 {
  "q": "A circuit has flip-flops whose outputs are fed back to its gates. The circuit is…",
  "o": [
   "analog",
   "a decoder",
   "sequential",
   "combinational"
  ],
  "a": 2,
  "e": "فيها ذاكرة (flip-flop) وfeedback، يبقى متتابعة."
 },
 {
  "q": "What is the key characteristic of a sequential circuit?",
  "o": [
   "Memory elements",
   "Its output depends only on current input",
   "It has no clock",
   "It uses only AND gates"
  ],
  "a": 0,
  "e": "السمة الأساسية هي الذاكرة، والـ feedback والكلوك بيجوا معاها."
 },
 {
  "q": "What is the key characteristic of a combinational circuit?",
  "o": [
   "Clock pulses",
   "Memory elements",
   "Feedback loops",
   "Output depends only on the current input"
  ],
  "a": 3,
  "e": "مفيش حالة مخزّنة، فالخرج من المدخلات الحالية بس."
 },
 {
  "q": "Which of these is a combinational circuit?",
  "o": [
   "Full adder",
   "Counter",
   "Flip-flop",
   "Register"
  ],
  "a": 0,
  "e": "الجامع الكامل بوابات بس، مفيش ذاكرة، فده تركيبي."
 },
 {
  "q": "A sequential circuit is made of…",
  "o": [
   "memory only",
   "gates + memory elements + feedback",
   "gates + a decoder",
   "gates only"
  ],
  "a": 1,
  "e": "القاعدة: متتابعة = بوابات + ذاكرة + feedback."
 },
 {
  "q": "What is the role of the clock in a sequential circuit?",
  "o": [
   "It converts analog to digital",
   "It removes the feedback",
   "It stores the state",
   "It tells the circuit when to change state"
  ],
  "a": 3,
  "e": "الكلوك بيقول للدايرة المتتابعة إمتى تغيّر حالتها."
 },
 {
  "q": "A half adder has…",
  "o": [
   "2 inputs / 1 output",
   "2 inputs / 2 outputs",
   "3 inputs / 3 outputs",
   "3 inputs / 2 outputs"
  ],
  "a": 1,
  "e": "مدخلين x و y، ومخرجين S و C، الحجم 2 × 2."
 },
 {
  "q": "The size of a full adder is written as…",
  "o": [
   "3 × 3",
   "2 × 3",
   "2 × 2",
   "3 × 2"
  ],
  "a": 3,
  "e": "تلات مدخلات X و Y و Cin، ومخرجين S و Cout، يبقى 3 × 2."
 },
 {
  "q": "Which two gates build a half adder?",
  "o": [
   "XOR and OR",
   "Four NANDs only",
   "XOR and AND",
   "AND and NOR"
  ],
  "a": 2,
  "e": "S = x ⊕ y ببوابة XOR، و C = xy ببوابة AND."
 },
 {
  "q": "Half adder with x = 1, y = 1 gives…",
  "o": [
   "S = 0, C = 1",
   "S = 1, C = 0",
   "S = 0, C = 0",
   "S = 1, C = 1"
  ],
  "a": 0,
  "e": "واحد زائد واحد = 10₂، يعني S = 0 والكاري C = 1."
 },
 {
  "q": "Full adder with X = 1, Y = 1, Cin = 1 gives…",
  "o": [
   "S = 1, Cout = 0",
   "S = 0, Cout = 0",
   "S = 1, Cout = 1",
   "S = 0, Cout = 1"
  ],
  "a": 2,
  "e": "1 + 1 + 1 = 3 = 11₂، يعني S = 1 و Cout = 1."
 },
 {
  "q": "Full adder with X = 1, Y = 0, Cin = 1 gives…",
  "o": [
   "S = 1, Cout = 1",
   "S = 0, Cout = 0",
   "S = 0, Cout = 1",
   "S = 1, Cout = 0"
  ],
  "a": 2,
  "e": "1 + 0 + 1 = 2 = 10₂، يعني S = 0 و Cout = 1."
 },
 {
  "q": "Full adder with X = 0, Y = 1, Cin = 1 gives…",
  "o": [
   "S = 1, Cout = 1",
   "S = 0, Cout = 0",
   "S = 0, Cout = 1",
   "S = 1, Cout = 0"
  ],
  "a": 2,
  "e": "عدد الواحدات 2 (زوجي) فـ S = 0، واتنين أو أكتر فـ Cout = 1."
 },
 {
  "q": "Full adder with X = 1, Y = 1, Cin = 0 gives…",
  "o": [
   "S = 0, Cout = 1",
   "S = 0, Cout = 0",
   "S = 1, Cout = 1",
   "S = 1, Cout = 0"
  ],
  "a": 0,
  "e": "1 + 1 + 0 = 2 = 10₂، يعني S = 0 و Cout = 1."
 },
 {
  "q": "Full adder with X = 0, Y = 0, Cin = 1 gives…",
  "o": [
   "S = 1, Cout = 0",
   "S = 1, Cout = 1",
   "S = 0, Cout = 0",
   "S = 0, Cout = 1"
  ],
  "a": 0,
  "e": "0 + 0 + 1 = 1، يعني S = 1 ومفيش كاري."
 },
 {
  "q": "In a full adder, S = 1 when…",
  "o": [
   "an odd number of inputs are 1",
   "all inputs are 1",
   "an even number of inputs are 1",
   "two or more inputs are 1"
  ],
  "a": 0,
  "e": "قاعدة S: بيبقى 1 لو عدد الواحدات فردي (1 أو 3)."
 },
 {
  "q": "In a full adder, Cout = 1 when…",
  "o": [
   "two or more inputs are 1",
   "all three inputs are 0",
   "an odd number of inputs are 1",
   "any input is 1"
  ],
  "a": 0,
  "e": "قاعدة الكاري: اتنين واحد أو أكتر يطلع Cout = 1."
 },
 {
  "q": "A full adder can be built from…",
  "o": [
   "one half adder and an XOR gate",
   "two half adders and an OR gate",
   "two half adders and an AND gate",
   "three XOR gates"
  ],
  "a": 1,
  "e": "HA1 بيجمع X و Y، وHA2 بيزوّد Cin، والـ OR بيلم الكارّيين."
 },
 {
  "q": "In a full adder built from two half adders, the first half adder outputs are…",
  "o": [
   "S₁ = X ⊕ Y, C₁ = X + Y",
   "S₁ = X + Y, C₁ = XY",
   "S₁ = X ⊕ Y, C₁ = XY",
   "S₁ = XY, C₁ = X ⊕ Y"
  ],
  "a": 2,
  "e": "الجامع النصفي الأول بيجمع X و Y: S₁ = X ⊕ Y و C₁ = XY."
 },
 {
  "q": "Which expression gives Cout of a full adder?",
  "o": [
   "XY + Cin",
   "XY + XCin + YCin",
   "X ⊕ Y ⊕ Cin",
   "X + Y + Cin"
  ],
  "a": 1,
  "e": "Cout = XY + XCin + YCin، وبتتكتب كمان XY + Cin(X ⊕ Y)."
 },
 {
  "q": "Which expression gives S of a full adder?",
  "o": [
   "XY + XCin + YCin",
   "X + Y + Cin",
   "X ⊕ Y ⊕ Cin",
   "X′Y + XY′ + Cin"
  ],
  "a": 2,
  "e": "S = X ⊕ Y ⊕ Cin، ومش بتتبسّط أكتر."
 },
 {
  "q": "The minterm form of S in a full adder is…",
  "o": [
   "Σm(3, 5, 6, 7)",
   "Σm(0, 1, 2, 3)",
   "Σm(1, 2, 4, 7)",
   "Σm(0, 7)"
  ],
  "a": 2,
  "e": "S = Σm(1, 2, 4, 7)، و Cout = Σm(3, 5, 6, 7)."
 },
 {
  "q": "The minterm form of Cout in a full adder is…",
  "o": [
   "Σm(1, 2, 4, 7)",
   "Σm(3, 5, 6, 7)",
   "Σm(2, 3, 4, 5)",
   "Σm(0, 1, 6, 7)"
  ],
  "a": 1,
  "e": "Cout = Σm(3, 5, 6, 7)، الأربع سطور اللي فيهم اتنين واحد أو أكتر."
 },
 {
  "q": "Why can't S be simplified from its K-map?",
  "o": [
   "Because it has eight 1s",
   "Because no two 1s are adjacent (checkerboard)",
   "Because K-maps don't work for three variables",
   "Because it has only one 1"
  ],
  "a": 1,
  "e": "خريطة S مفيهاش واحدات جنب بعض، فمفيش تبسيط وبتفضل X ⊕ Y ⊕ Cin."
 },
 {
  "q": "In a full adder, Cin means…",
  "o": [
   "the sum bit",
   "the carry coming from the previous stage",
   "the carry going to the next stage",
   "the clock input"
  ],
  "a": 1,
  "e": "Cin هو الكاري الجاي من المرحلة اللي قبله، و Cout هو الخارج لللي بعدها."
 },
 {
  "q": "A 4-bit parallel adder is built from…",
  "o": [
   "two full adders and two half adders",
   "one full adder and four XOR gates",
   "four full adders in a chain",
   "four half adders"
  ],
  "a": 2,
  "e": "الجامع المتوازي 4 بت = أربع جوامع كاملة ورا بعض."
 },
 {
  "q": "Why is the parallel adder called a ripple-carry adder?",
  "o": [
   "Because the sum ripples on the output",
   "Because it uses ripple clocks",
   "Because it adds bits in parallel at once",
   "Because the carry out of a stage is the carry in of the next"
  ],
  "a": 3,
  "e": "الكاري بيعدّي من مرحلة للمرحلة اللي بعدها، زي الموجة."
 },
 {
  "q": "To turn a parallel adder into an adder-subtractor we add…",
  "o": [
   "an XOR gate before each B bit plus a mode line M",
   "a decoder on the inputs",
   "an OR gate before each A bit",
   "a NOT gate on the output"
  ],
  "a": 0,
  "e": "بوابة XOR قدام كل بت في B، ومعاها خط الوضع M."
 },
 {
  "q": "In the adder-subtractor, when M = 0 the circuit…",
  "o": [
   "subtracts: S = A − B",
   "adds: S = A + B with C₀ = 0",
   "gives S = 0",
   "inverts A"
  ],
  "a": 1,
  "e": "M = 0 يعني B ⊕ 0 = B و C₀ = 0، فالنتيجة جمع عادي."
 },
 {
  "q": "In the adder-subtractor, when M = 1 the circuit gives…",
  "o": [
   "S = A + B",
   "S = A − B − 1",
   "S = A′ + B + 1",
   "S = A + B′ + 1 = A − B"
  ],
  "a": 3,
  "e": "M = 1 بيقلب بتات B ويحط C₀ = 1، فبيبقى A + B′ + 1 = A − B."
 },
 {
  "q": "When M = 1, the initial carry C₀ equals…",
  "o": [
   "1",
   "0",
   "M itself",
   "B₀"
  ],
  "a": 0,
  "e": "C₀ = 1 عشان نكمل مكمل الاتنين: A + B′ + 1."
 },
 {
  "q": "In unsigned addition, C = 1 means…",
  "o": [
   "the sum needs a fifth bit",
   "A < B",
   "there is an error",
   "the result is negative"
  ],
  "a": 0,
  "e": "الكاري الخارج في الجمع معناه إن الناتج مش داخل في 4 بت ومحتاج بت خامس."
 },
 {
  "q": "In unsigned subtraction, C = 1 means…",
  "o": [
   "A < B",
   "A ≥ B (no borrow)",
   "the result is negative",
   "overflow happened"
  ],
  "a": 1,
  "e": "في الطرح C = 1 معناها A أكبر من أو يساوي B، مفيش استلاف."
 },
 {
  "q": "In unsigned subtraction, C = 0 means…",
  "o": [
   "the sum needs a fifth bit",
   "A < B and the result is the 2's complement of a negative number",
   "the result is zero",
   "A ≥ B"
  ],
  "a": 1,
  "e": "C = 0 يعني A أصغر من B والنتيجة سالبة مكتوبة بمكمل الاتنين."
 },
 {
  "q": "In signed numbers, overflow is signalled by…",
  "o": [
   "V = C₃ + C₄ = 1",
   "C = 1",
   "V = C₃ ⊕ C₄ = 1",
   "M = 1"
  ],
  "a": 2,
  "e": "V = C₃ ⊕ C₄، ولو طلعت 1 يبقى فيه overflow."
 },
 {
  "q": "M = 0, A = 0111, B = 0110. What are S and C?",
  "o": [
   "S = 1101, C = 0",
   "S = 0101, C = 0",
   "S = 1111, C = 0",
   "S = 1101, C = 1"
  ],
  "a": 0,
  "e": "7 + 6 = 13 = 1101، والناتج داخل في 4 بت فالكاري C = 0 (بس V = 1)."
 },
 {
  "q": "M = 1, A = 1100, B = 1000. What are S and C?",
  "o": [
   "S = 0100, C = 0",
   "S = 1011, C = 0",
   "S = 1100, C = 1",
   "S = 0100, C = 1"
  ],
  "a": 3,
  "e": "12 − 8 = 4 = 0100، و C = 1 لأن A ≥ B."
 },
 {
  "q": "M = 0, A = 1100, B = 1000. What are S and C?",
  "o": [
   "S = 0100, C = 1",
   "S = 0100, C = 0",
   "S = 1000, C = 0",
   "S = 1100, C = 1"
  ],
  "a": 0,
  "e": "12 + 8 = 20، مش داخل في 4 بت، فالناتج 0100 والكاري C = 1 هو البت الخامس."
 },
 {
  "q": "M = 1, A = 0110, B = 1001. What are S and C?",
  "o": [
   "S = 1101, C = 1",
   "S = 0011, C = 0",
   "S = 1111, C = 1",
   "S = 1101, C = 0"
  ],
  "a": 3,
  "e": "6 − 9 = −3، فـ C = 0 والنتيجة 1101 هي مكمل الاتنين لـ 3."
 },
 {
  "q": "M = 0, A = 1001, B = 0111. What are S and C?",
  "o": [
   "S = 0000, C = 1",
   "S = 0000, C = 0",
   "S = 0001, C = 1",
   "S = 1111, C = 0"
  ],
  "a": 0,
  "e": "9 + 7 = 16 = 10000، الناتج 0000 والكاري C = 1 هو البت الخامس."
 },
 {
  "q": "M = 1, A = 1110, B = 1001. What are S and C?",
  "o": [
   "S = 1010, C = 0",
   "S = 0101, C = 0",
   "S = 0111, C = 1",
   "S = 0101, C = 1"
  ],
  "a": 3,
  "e": "14 − 9 = 5 = 0101، و C = 1 لأن A ≥ B."
 },
 {
  "q": "M = 0, A = 1010, B = 0101. What are S and C?",
  "o": [
   "S = 1111, C = 1",
   "S = 0101, C = 0",
   "S = 1111, C = 0",
   "S = 0000, C = 1"
  ],
  "a": 2,
  "e": "10 + 5 = 15 = 1111، والناتج داخل في 4 بت فـ C = 0."
 },
 {
  "q": "A binary decoder with n inputs has…",
  "o": [
   "n² outputs",
   "2n outputs",
   "n outputs",
   "2ⁿ outputs"
  ],
  "a": 3,
  "e": "الديكودر n مدخل و 2ⁿ مخرج، لأن كل كود بيشغّل خط واحد."
 },
 {
  "q": "A 3 × 8 decoder has inputs ABC = 110. Which output is 1?",
  "o": [
   "D3",
   "D6",
   "D1",
   "D0 to D5"
  ],
  "a": 1,
  "e": "110₂ = 6، فالمخرج D6 بس هو اللي بيبقى 1."
 },
 {
  "q": "A 2 × 4 decoder has AB = 10. Which output is 1?",
  "o": [
   "D0",
   "D2",
   "D3",
   "D1"
  ],
  "a": 1,
  "e": "10₂ = 2، فالمخرج D2 = 1 والباقي صفر."
 },
 {
  "q": "Each output of a decoder equals…",
  "o": [
   "the carry of the inputs",
   "the inverse of the code",
   "one minterm of the inputs (Di = mi)",
   "the sum of all inputs"
  ],
  "a": 2,
  "e": "كل مخرج هو مينترم واحد من المدخلات: Di = mi."
 },
 {
  "q": "A binary decoder converts the input line decimal number into binary. (True / False)",
  "o": [
   "True",
   "False: that is an encoder",
   "True only for 3 × 8",
   "False: that is a multiplexer"
  ],
  "a": 1,
  "e": "اللي بيحوّل خط شغال لكود ثنائي هو الإنكودر، مش الديكودر."
 },
 {
  "q": "The device that converts 8 input lines (one active) into a 3-bit binary code is a/an…",
  "o": [
   "decoder",
   "demultiplexer",
   "multiplexer",
   "encoder"
  ],
  "a": 3,
  "e": "ده إنكودر 8 × 3: 8 مداخل و3 مخارج كود."
 },
 {
  "q": "The device which converts binary input data to decimal is a/an…",
  "o": [
   "demultiplexer",
   "encoder",
   "multiplexer",
   "decoder"
  ],
  "a": 3,
  "e": "الديكودر بياخد كود ثنائي ويشغّل المخرج اللي رقمه يساوي الكود."
 },
 {
  "q": "In a 4 × 2 encoder, the output x equals…",
  "o": [
   "D₁ + D₃",
   "D₀ + D₁",
   "D₂ + D₃",
   "D₀ + D₂"
  ],
  "a": 2,
  "e": "x = D₂ + D₃، لأن الخرج x بيبقى 1 في الحالتين D2 و D3."
 },
 {
  "q": "In a 4 × 2 encoder, the output y equals…",
  "o": [
   "D₁ + D₃",
   "D₁ + D₂",
   "D₂ + D₃",
   "D₀ + D₁"
  ],
  "a": 0,
  "e": "y = D₁ + D₃، وده البت الأصغر في الكود."
 },
 {
  "q": "In an 8 × 3 encoder, the most significant output x equals…",
  "o": [
   "D₄ + D₅ + D₆ + D₇",
   "D₀ + D₁ + D₂ + D₃",
   "D₂ + D₃ + D₆ + D₇",
   "D₁ + D₃ + D₅ + D₇"
  ],
  "a": 0,
  "e": "x = D₄ + D₅ + D₆ + D₇، و y = D₂ + D₃ + D₆ + D₇، و z = D₁ + D₃ + D₅ + D₇."
 },
 {
  "q": "An encoder with 8 input lines has how many outputs?",
  "o": [
   "3",
   "4",
   "8",
   "2"
  ],
  "a": 0,
  "e": "2ⁿ = 8 يعني n = 3 مخارج."
 },
 {
  "q": "A 2 × 4 decoder drives an OR gate connected to D₁ and D₂ only. F equals…",
  "o": [
   "A ⊕ B",
   "1",
   "AB",
   "A + B"
  ],
  "a": 0,
  "e": "F = D₁ + D₂ = A′B + AB′ = A ⊕ B، يعني بوابة XOR."
 },
 {
  "q": "If all outputs of a 2 × 4 decoder are OR-ed together, the result is…",
  "o": [
   "A + B",
   "1 always",
   "0 always",
   "A ⊕ B"
  ],
  "a": 1,
  "e": "كل حالة بتشغّل مخرج واحد، فالمجموع بيبقى 1 دايماً."
 },
 {
  "q": "A 2 × 4 decoder has an active-high enable E. When E = 0…",
  "o": [
   "the outputs follow A and B",
   "D0 = 1",
   "all outputs are 1",
   "all outputs are 0"
  ],
  "a": 3,
  "e": "لما الـ enable يبقى 0 الديكودر كله مقفول وكل المخارج صفر: D₀ = E·A′B′."
 },
 {
  "q": "A priority encoder with several inputs active at the same time codes…",
  "o": [
   "nothing",
   "the lowest-numbered active line",
   "all active lines together",
   "the highest-numbered active line"
  ],
  "a": 3,
  "e": "الإنكودر الأولوية بياخد أعلى خط شغال ويكوّده."
 },
 {
  "q": "A multiplexer with n select lines has…",
  "o": [
   "2n data inputs",
   "n data inputs",
   "n² data inputs",
   "2ⁿ data inputs"
  ],
  "a": 3,
  "e": "الموكس: n خط اختيار بيدّي 2ⁿ مدخل بيانات ومخرج واحد."
 },
 {
  "q": "An 8 × 1 MUX has how many select lines?",
  "o": [
   "3",
   "2",
   "8",
   "4"
  ],
  "a": 0,
  "e": "2ⁿ = 8 يعني n = 3 خطوط اختيار."
 },
 {
  "q": "A 16 × 1 multiplexer has… select lines.",
  "o": [
   "16",
   "2",
   "8",
   "4"
  ],
  "a": 3,
  "e": "2⁴ = 16، يبقى 4 خطوط اختيار."
 },
 {
  "q": "The number of control lines for a 32 × 1 MUX is…",
  "o": [
   "16",
   "5",
   "6",
   "4"
  ],
  "a": 1,
  "e": "2⁵ = 32، يبقى 5 خطوط."
 },
 {
  "q": "A MUX has 6 select lines. How many data inputs can it have?",
  "o": [
   "12",
   "64",
   "32",
   "36"
  ],
  "a": 1,
  "e": "2⁶ = 64 مدخل بيانات."
 },
 {
  "q": "The output of a 4 × 1 MUX with select lines A and B is…",
  "o": [
   "Z = A′B′I₀ + A′BI₁ + AB′I₂ + ABI₃",
   "Z = A + B + I₀",
   "Z = I₀I₁I₂I₃",
   "Z = A′B′I₀ + A′BI₂ + AB′I₁ + ABI₃"
  ],
  "a": 0,
  "e": "كل كود اختيار بيختار المدخل اللي رقمه بيساويه: 00→I0، 01→I1، 10→I2، 11→I3."
 },
 {
  "q": "In an 8 × 1 MUX, the select code 101 sends to the output…",
  "o": [
   "I₆",
   "I₅",
   "I₃",
   "I₇"
  ],
  "a": 1,
  "e": "101₂ = 5، فالداتا اللي بتوصل هي I5."
 },
 {
  "q": "The device which changes parallel data into serial data is a/an…",
  "o": [
   "decoder",
   "demultiplexer",
   "encoder",
   "multiplexer"
  ],
  "a": 3,
  "e": "الموكس بياخد خطوط كتير ويطلع خط واحد، يعني متوازي إلى متسلسل."
 },
 {
  "q": "The device which changes serial data into parallel data is a/an…",
  "o": [
   "counter",
   "demultiplexer",
   "decoder",
   "multiplexer"
  ],
  "a": 1,
  "e": "الديموكس بيوزّع داتا واحدة على خطوط كتير، يعني متسلسل إلى متوازي."
 },
 {
  "q": "A demultiplexer can be used as a…",
  "o": [
   "multiplexer",
   "half adder",
   "decoder",
   "encoder"
  ],
  "a": 2,
  "e": "لو دخل الداتا ثابت على 1، كل مخرج بيبقى مينترم للاختيار، يعني ديكودر."
 },
 {
  "q": "A 1 × 8 DEMUX with data input 1 and select 011 gives…",
  "o": [
   "D₆ = 1, others 0",
   "all outputs 1",
   "D₀ = 1",
   "D₃ = 1, others 0"
  ],
  "a": 3,
  "e": "011₂ = 3، فالداتا بتروح على D3 والباقي صفر."
 },
 {
  "q": "In a 2 × 1 MUX built from two tri-state buffers, when A = 1 the output is…",
  "o": [
   "I₁",
   "I₀",
   "A",
   "1"
  ],
  "a": 0,
  "e": "البوابة العلوية active-low فبتقفل عند A = 1، والسفلية بتفتح فـ Z = I1."
 },
 {
  "q": "In the same tri-state 2 × 1 MUX, I₀ = 1, I₁ = 0 and A = 1. Z equals…",
  "o": [
   "A′",
   "high impedance",
   "0",
   "1"
  ],
  "a": 2,
  "e": "A = 1 بيختار I1، و I1 = 0، فالخرج صفر."
 },
 {
  "q": "To make a 4 × 1 MUX output F = A ⊕ B, the data inputs must be…",
  "o": [
   "all inputs = 1",
   "I₀=I₁=I₂=I₃=A",
   "I₀=0, I₁=1, I₂=1, I₃=0",
   "I₀=1, I₁=0, I₂=0, I₃=1"
  ],
  "a": 2,
  "e": "A ⊕ B = 1 عند 01 و10 بس، فنحط 1 في I1 و I2 وصفر في الباقي."
 },
 {
  "q": "The output expression of a 2 × 1 MUX with select line S is…",
  "o": [
   "Z = I₀ + I₁",
   "Z = S′I₀ + SI₁",
   "Z = S(I₀ + I₁)",
   "Z = SI₀ + S′I₁"
  ],
  "a": 1,
  "e": "S = 0 بيختار I0، و S = 1 بيختار I1، فـ Z = S′I₀ + SI₁."
 },
 {
  "q": "A multiplexer is also called a…",
  "o": [
   "line decoder",
   "register",
   "data selector",
   "code converter"
  ],
  "a": 2,
  "e": "الموكس اسمه كمان data selector لأنه بيختار مدخل من كذا واحد."
 },
 {
  "q": "A demultiplexer has…",
  "o": [
   "2ⁿ inputs and one output",
   "one input and 2ⁿ outputs",
   "n inputs and n outputs",
   "one input and one output"
  ],
  "a": 1,
  "e": "الديموكس 1 × 2ⁿ: مدخل واحد ومخارج بعدد الحالات."
 }
];
