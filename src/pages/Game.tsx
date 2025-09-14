import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { Navbar } from "@/components/Navbar";
import { CodingGameInterface } from "@/components/games/CodingGameInterface";
import { QuizGameInterface } from "@/components/games/QuizGameInterface";
import { PuzzleGameInterface } from "@/components/games/PuzzleGameInterface";
import { Clock, Trophy, Users, CheckCircle, XCircle, ArrowLeft } from "lucide-react";

type GameType = "quiz" | "coding" | "puzzle";

interface QuizQuestion {
  question: string;
  options: string[];
  correct: number;
  explanation: string;
}

interface CodingQuestion {
  title: string;
  description: string;
  examples: { input: string; output: string }[];
  testCases: { input: string; expectedOutput: string; hidden?: boolean }[];
  starterCode: Record<string, string>;
}

interface PuzzleData {
  type: "sliding" | "matching" | "pattern";
  title: string;
  description: string;
  target: any;
  initialState: any;
}

interface BaseGameData {
  id: string;
  prizePool: number;
  gameType: GameType;
  title: string;
}

interface QuizGameData extends BaseGameData {
  gameType: "quiz";
  totalQuestions: number;
  questions: QuizQuestion[];
}

interface CodingGameData extends BaseGameData {
  gameType: "coding";
  question: CodingQuestion;
}

interface PuzzleGameData extends BaseGameData {
  gameType: "puzzle";
  puzzle: PuzzleData;
}

type GameData = QuizGameData | CodingGameData | PuzzleGameData;

const Game = () => {
  const { gameId } = useParams();
  const navigate = useNavigate();
  
  const [timeLeft, setTimeLeft] = useState(30);
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const [isGameComplete, setIsGameComplete] = useState(false);
  const [showResult, setShowResult] = useState(false);

  // Mock game data - determine type based on gameId or route
  const getGameData = (id: string): GameData => {
    const gameTypes: Record<string, GameType> = {
      "1": "quiz",
      "2": "coding", 
      "3": "puzzle",
      "4": "quiz",
      "5": "coding"
    };

    const gameType = gameTypes[id] || "quiz";

    if (gameType === "quiz") {
      return {
        id,
        prizePool: 5.5,
        gameType: "quiz",
        title: "JavaScript Mastery Quiz",
        totalQuestions: 5,
        questions: [
          {
            question: "What is the output of 'console.log(typeof null)' in JavaScript?",
            options: ["null", "undefined", "object", "boolean"],
            correct: 2,
            explanation: "'null' is a primitive value that represents the intentional absence of any object value, but typeof null returns 'object' due to a historical bug in JavaScript."
          },
          {
            question: "Which method is used to add an element to the end of an array?",
            options: ["push()", "pop()", "shift()", "unshift()"],
            correct: 0,
            explanation: "The push() method adds one or more elements to the end of an array and returns the new length of the array."
          },
          {
            question: "What does the '===' operator do in JavaScript?",
            options: ["Assignment", "Loose equality", "Strict equality", "Not equal"],
            correct: 2,
            explanation: "The '===' operator checks for strict equality, comparing both value and type without type coercion."
          },
          {
            question: "Which of the following is NOT a JavaScript data type?",
            options: ["String", "Boolean", "Float", "Symbol"],
            correct: 2,
            explanation: "JavaScript has number type for all numeric values. There's no separate 'Float' data type - numbers can be integers or floating-point."
          },
          {
            question: "What is a closure in JavaScript?",
            options: [
              "A function inside another function", 
              "A way to close a program", 
              "A function with access to outer scope", 
              "A method to end a loop"
            ],
            correct: 2,
            explanation: "A closure is a function that has access to variables in its outer (enclosing) lexical scope even after the outer function has returned."
          }
        ]
      };
    } else if (gameType === "coding") {
      return {
        id,
        prizePool: 5.5,
        gameType: "coding",
        title: "Algorithm Challenge",
        question: {
          title: "Two Sum Problem",
          description: "Given an array of integers nums and an integer target, return indices of the two numbers such that they add up to target. You may assume that each input would have exactly one solution, and you may not use the same element twice.",
          examples: [
            { input: "nums = [2,7,11,15], target = 9", output: "[0,1]" },
            { input: "nums = [3,2,4], target = 6", output: "[1,2]" }
          ],
          testCases: [
            { input: "[2,7,11,15], 9", expectedOutput: "[0,1]" },
            { input: "[3,2,4], 6", expectedOutput: "[1,2]" },
            { input: "[3,3], 6", expectedOutput: "[0,1]", hidden: true }
          ],
          starterCode: {
            javascript: `function twoSum(nums, target) {
    // Your code here
    
}`,
            python: `def two_sum(nums, target):
    # Your code here
    pass`,
            java: `public int[] twoSum(int[] nums, int target) {
    // Your code here
    
}`,
            cpp: `vector<int> twoSum(vector<int>& nums, int target) {
    // Your code here
    
}`
          }
        }
      };
    } else {
      return {
        id,
        prizePool: 5.5,
        gameType: "puzzle",
        title: "Logic Puzzle Sprint",
        puzzle: {
          type: "sliding" as const,
          title: "Sliding Number Puzzle",
          description: "Arrange the numbers in order from 1-8 by sliding tiles into the empty space.",
          target: [[1, 2, 3], [4, 5, 6], [7, 8, null]],
          initialState: [[1, 2, 3], [4, 5, 6], [7, 8, null]]
        }
      };
    }
  };

  const gameData = getGameData(gameId || "1");

  const currentQ = gameData.gameType === "quiz" ? gameData.questions[currentQuestion] : null;
  const isLastQuestion = gameData.gameType === "quiz" ? currentQuestion === gameData.questions.length - 1 : false;

  useEffect(() => {
    if (timeLeft > 0 && !showResult && !isGameComplete) {
      const timer = setTimeout(() => setTimeLeft(timeLeft - 1), 1000);
      return () => clearTimeout(timer);
    } else if (timeLeft === 0 && !showResult) {
      handleSubmitAnswer();
    }
  }, [timeLeft, showResult, isGameComplete]);

  const handleSubmitAnswer = () => {
    if (gameData.gameType === "quiz" && currentQ && selectedAnswer === currentQ.correct) {
      setScore(score + 1);
    }
    setShowResult(true);
  };

  const handleNextQuestion = () => {
    if (isLastQuestion) {
      setIsGameComplete(true);
    } else {
      setCurrentQuestion(currentQuestion + 1);
      setSelectedAnswer(null);
      setShowResult(false);
      setTimeLeft(30);
    }
  };

  const handleCodingSubmit = (code: string, language: string) => {
    // Simulate code submission
    setScore(score + 1);
    setIsGameComplete(true);
  };

  const handlePuzzleComplete = (solution: any) => {
    setScore(score + 1);
    setIsGameComplete(true);
  };

  const handleFinishGame = () => {
    // Navigate to winner screen (to be implemented)
    navigate("/winner", { 
      state: { 
        score, 
        totalQuestions: gameData.gameType === "quiz" ? gameData.questions.length : 1, 
        prizePool: gameData.prizePool,
        gameTitle: gameData.title 
      }
    });
  };

  if (isGameComplete) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-background via-background to-background/95">
        <Navbar />
        <div className="pt-20 flex items-center justify-center min-h-screen">
          <Card className="max-w-md w-full mx-4 border-2 border-primary/20 bg-gradient-to-br from-card to-card/80">
            <CardHeader className="text-center">
              <Trophy className="h-12 w-12 text-accent mx-auto mb-4" />
              <CardTitle className="text-2xl">Quiz Complete!</CardTitle>
            </CardHeader>
            <CardContent className="space-y-6 text-center">
              <div>
                <p className="text-lg mb-2">Your Score</p>
                <p className="text-4xl font-bold text-primary">
                  {score}/{gameData.gameType === "quiz" ? gameData.questions.length : 1}
                </p>
              </div>
              
              <div className="space-y-2">
                <p className="text-muted-foreground">
                  Accuracy: {Math.round((score / (gameData.gameType === "quiz" ? gameData.questions.length : 1)) * 100)}%
                </p>
                <p className="text-muted-foreground">
                  Prize Pool: {gameData.prizePool} AVAX
                </p>
              </div>

              <Button 
                onClick={handleFinishGame}
                className="w-full bg-gradient-to-r from-primary to-secondary"
                size="lg"
              >
                View Results & Winners
              </Button>
              
              <Button 
                variant="ghost" 
                onClick={() => navigate("/lobby")}
                className="w-full"
              >
                Back to Lobby
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-background/95">
      <Navbar />
      
      <main className="pt-20 pb-8">
        <div className="container mx-auto px-4 max-w-4xl">
          {/* Game Header */}
          <div className="flex items-center gap-4 mb-8">
            <Button
              variant="ghost"
              onClick={() => navigate("/lobby")}
              className="flex items-center gap-2"
            >
              <ArrowLeft className="h-4 w-4" />
              Exit Game
            </Button>
            <div className="flex-1">
              <h1 className="text-2xl font-bold text-foreground">{gameData.title}</h1>
              <div className="flex items-center gap-4 text-sm text-muted-foreground mt-1">
                <span className="flex items-center gap-1">
                  <Trophy className="h-4 w-4" />
                  {gameData.prizePool} AVAX
                </span>
                <span className="flex items-center gap-1">
                  <Users className="h-4 w-4" />
                  {gameData.gameType === "quiz" ? `Question ${currentQuestion + 1}/${gameData.questions.length}` : "Challenge"}
                </span>
              </div>
            </div>
          </div>

          {/* Game Interface - Route based on game type */}
          {gameData.gameType === "quiz" && currentQ && (
            <>
              {/* Timer and Progress */}
              <Card className="mb-6 border-2 border-primary/20">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center gap-2">
                      <Clock className="h-5 w-5 text-warning" />
                      <span className="font-semibold">Time Remaining</span>
                    </div>
                    <Badge variant={timeLeft <= 10 ? "destructive" : "outline"} className="text-lg px-3">
                      {timeLeft}s
                    </Badge>
                  </div>
                  <Progress 
                    value={(timeLeft / 30) * 100} 
                    className="h-3"
                  />
                </CardContent>
              </Card>

              <QuizGameInterface
                question={currentQ}
                currentQuestion={currentQuestion}
                totalQuestions={gameData.questions.length}
                timeLeft={timeLeft}
                score={score}
                showResult={showResult}
                selectedAnswer={selectedAnswer}
                onSelectAnswer={setSelectedAnswer}
                onSubmitAnswer={handleSubmitAnswer}
                onNextQuestion={handleNextQuestion}
              />
            </>
          )}

          {gameData.gameType === "coding" && (
            <CodingGameInterface
              question={gameData.question}
              timeLeft={timeLeft}
              onSubmit={handleCodingSubmit}
            />
          )}

          {gameData.gameType === "puzzle" && (
            <PuzzleGameInterface
              puzzle={gameData.puzzle}
              timeLeft={timeLeft}
              onComplete={handlePuzzleComplete}
            />
          )}
        </div>
      </main>
    </div>
  );
};

export default Game;