import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Clock, CheckCircle, XCircle, Brain } from "lucide-react";

interface QuizGameInterfaceProps {
  question: {
    question: string;
    options: string[];
    correct: number;
    explanation: string;
  };
  currentQuestion: number;
  totalQuestions: number;
  timeLeft: number;
  score: number;
  showResult: boolean;
  selectedAnswer: number | null;
  onSelectAnswer: (index: number) => void;
  onSubmitAnswer: () => void;
  onNextQuestion: () => void;
}

export const QuizGameInterface = ({
  question,
  currentQuestion,
  totalQuestions,
  timeLeft,
  score,
  showResult,
  selectedAnswer,
  onSelectAnswer,
  onSubmitAnswer,
  onNextQuestion,
}: QuizGameInterfaceProps) => {
  const isLastQuestion = currentQuestion === totalQuestions - 1;

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      {/* Timer and Progress */}
      <Card className="border-2 border-primary/20">
        <CardContent className="p-6">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2">
              <Brain className="h-5 w-5 text-primary" />
              <span className="font-semibold">Quiz Progress</span>
            </div>
            <div className="flex items-center gap-4">
              <Badge variant="outline" className="text-sm">
                Question {currentQuestion + 1}/{totalQuestions}
              </Badge>
              <Badge variant={timeLeft <= 10 ? "destructive" : "outline"} className="text-lg px-3">
                <Clock className="h-4 w-4 mr-1" />
                {timeLeft}s
              </Badge>
            </div>
          </div>
          <Progress 
            value={(timeLeft / 30) * 100} 
            className="h-3 mb-2"
          />
          <div className="flex justify-between text-sm text-muted-foreground">
            <span>Time Remaining</span>
            <span>Score: {score}/{currentQuestion + (showResult ? 1 : 0)}</span>
          </div>
        </CardContent>
      </Card>

      {/* Question Card */}
      <Card className="border-2 border-border">
        <CardHeader>
          <CardTitle className="text-xl flex items-center gap-2">
            <Brain className="h-6 w-6 text-primary" />
            {question.question}
          </CardTitle>
        </CardHeader>
        <CardContent>
          {!showResult ? (
            <div className="space-y-3">
              {question.options.map((option, index) => (
                <Button
                  key={index}
                  variant={selectedAnswer === index ? "default" : "outline"}
                  className="w-full justify-start text-left h-auto py-4 px-6 transition-all duration-200 hover:scale-[1.02]"
                  onClick={() => onSelectAnswer(index)}
                >
                  <span className="font-semibold mr-3 flex-shrink-0">
                    {String.fromCharCode(65 + index)}.
                  </span>
                  <span className="flex-1">{option}</span>
                </Button>
              ))}
              
              <div className="pt-4">
                <Button 
                  onClick={onSubmitAnswer}
                  disabled={selectedAnswer === null}
                  className="w-full bg-gradient-to-r from-primary to-secondary hover:from-primary/90 hover:to-secondary/90"
                  size="lg"
                >
                  Submit Answer
                </Button>
              </div>
            </div>
          ) : (
            <div className="space-y-4">
              {/* Show Results */}
              {question.options.map((option, index) => (
                <div
                  key={index}
                  className={`flex items-center gap-3 p-4 rounded-lg border-2 transition-all duration-200 ${
                    index === question.correct
                      ? "border-success bg-success/10 shadow-lg"
                      : selectedAnswer === index
                      ? "border-destructive bg-destructive/10"
                      : "border-border bg-muted/30"
                  }`}
                >
                  <span className="font-semibold flex-shrink-0">
                    {String.fromCharCode(65 + index)}.
                  </span>
                  <span className="flex-1">{option}</span>
                  {index === question.correct && (
                    <CheckCircle className="h-5 w-5 text-success flex-shrink-0" />
                  )}
                  {selectedAnswer === index && index !== question.correct && (
                    <XCircle className="h-5 w-5 text-destructive flex-shrink-0" />
                  )}
                </div>
              ))}
              
              <div className="bg-gradient-to-r from-muted/50 to-muted/30 p-4 rounded-lg border">
                <h4 className="font-semibold mb-2 flex items-center gap-2">
                  <Brain className="h-4 w-4" />
                  Explanation:
                </h4>
                <p className="text-sm text-muted-foreground">{question.explanation}</p>
              </div>
              
              <Button 
                onClick={onNextQuestion}
                className="w-full bg-gradient-to-r from-primary to-secondary hover:from-primary/90 hover:to-secondary/90"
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
            <div className="flex items-center gap-2">
              <Badge variant="outline" className="bg-primary/10">
                {Math.round((score / Math.max(currentQuestion + (showResult ? 1 : 0), 1)) * 100)}% Accuracy
              </Badge>
              <span className="text-lg font-bold text-primary">
                {score}/{currentQuestion + (showResult ? 1 : 0)}
              </span>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};