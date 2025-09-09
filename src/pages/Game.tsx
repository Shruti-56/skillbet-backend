import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { Navbar } from "@/components/Navbar";
import { Clock, Trophy, Users, CheckCircle, XCircle, ArrowLeft } from "lucide-react";

const Game = () => {
  const { gameId } = useParams();
  const navigate = useNavigate();
  
  const [timeLeft, setTimeLeft] = useState(30);
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const [isGameComplete, setIsGameComplete] = useState(false);
  const [showResult, setShowResult] = useState(false);

  // Mock quiz data
  const gameData = {
    id: gameId,
    title: "JavaScript Mastery Quiz",
    prizePool: 5.5,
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

  const currentQ = gameData.questions[currentQuestion];
  const isLastQuestion = currentQuestion === gameData.questions.length - 1;

  useEffect(() => {
    if (timeLeft > 0 && !showResult && !isGameComplete) {
      const timer = setTimeout(() => setTimeLeft(timeLeft - 1), 1000);
      return () => clearTimeout(timer);
    } else if (timeLeft === 0 && !showResult) {
      handleSubmitAnswer();
    }
  }, [timeLeft, showResult, isGameComplete]);

  const handleSubmitAnswer = () => {
    if (selectedAnswer === currentQ.correct) {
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

  const handleFinishGame = () => {
    // Navigate to winner screen (to be implemented)
    navigate("/winner", { 
      state: { 
        score, 
        totalQuestions: gameData.questions.length, 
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
                  {score}/{gameData.questions.length}
                </p>
              </div>
              
              <div className="space-y-2">
                <p className="text-muted-foreground">
                  Accuracy: {Math.round((score / gameData.questions.length) * 100)}%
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
                  Question {currentQuestion + 1}/{gameData.totalQuestions}
                </span>
              </div>
            </div>
          </div>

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

          {/* Question Card */}
          <Card className="mb-6 border-2 border-border">
            <CardHeader>
              <CardTitle className="text-xl">{currentQ.question}</CardTitle>
            </CardHeader>
            <CardContent>
              {!showResult ? (
                <div className="space-y-3">
                  {currentQ.options.map((option, index) => (
                    <Button
                      key={index}
                      variant={selectedAnswer === index ? "default" : "outline"}
                      className="w-full justify-start text-left h-auto py-4 px-6"
                      onClick={() => setSelectedAnswer(index)}
                    >
                      <span className="font-semibold mr-3">{String.fromCharCode(65 + index)}.</span>
                      {option}
                    </Button>
                  ))}
                  
                  <div className="pt-4">
                    <Button 
                      onClick={handleSubmitAnswer}
                      disabled={selectedAnswer === null}
                      className="w-full bg-gradient-to-r from-primary to-secondary"
                      size="lg"
                    >
                      Submit Answer
                    </Button>
                  </div>
                </div>
              ) : (
                <div className="space-y-4">
                  {/* Show Results */}
                  {currentQ.options.map((option, index) => (
                    <div
                      key={index}
                      className={`flex items-center gap-3 p-4 rounded-lg border-2 ${
                        index === currentQ.correct
                          ? "border-success bg-success/10"
                          : selectedAnswer === index
                          ? "border-destructive bg-destructive/10"
                          : "border-border bg-muted/30"
                      }`}
                    >
                      <span className="font-semibold">{String.fromCharCode(65 + index)}.</span>
                      <span className="flex-1">{option}</span>
                      {index === currentQ.correct && (
                        <CheckCircle className="h-5 w-5 text-success" />
                      )}
                      {selectedAnswer === index && index !== currentQ.correct && (
                        <XCircle className="h-5 w-5 text-destructive" />
                      )}
                    </div>
                  ))}
                  
                  <div className="bg-muted/50 p-4 rounded-lg">
                    <p className="text-sm text-muted-foreground mb-2">Explanation:</p>
                    <p className="text-sm">{currentQ.explanation}</p>
                  </div>
                  
                  <Button 
                    onClick={handleNextQuestion}
                    className="w-full bg-gradient-to-r from-primary to-secondary"
                    size="lg"
                  >
                    {isLastQuestion ? "Finish Quiz" : "Next Question"}
                  </Button>
                </div>
              )}
            </CardContent>
          </Card>

          {/* Score Display */}
          <Card className="border border-primary/20">
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <span className="text-sm text-muted-foreground">Current Score</span>
                <span className="text-lg font-bold text-primary">
                  {score}/{currentQuestion + (showResult ? 1 : 0)}
                </span>
              </div>
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  );
};

export default Game;