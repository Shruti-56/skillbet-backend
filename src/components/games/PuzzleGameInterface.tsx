import { useState, useCallback } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Clock, RotateCcw, CheckCircle, Puzzle, Shuffle } from "lucide-react";

interface PuzzleGameInterfaceProps {
  puzzle: {
    type: "sliding" | "matching" | "pattern";
    title: string;
    description: string;
    target: any;
    initialState: any;
  };
  timeLeft: number;
  onComplete: (solution: any) => void;
}

export const PuzzleGameInterface = ({ puzzle, timeLeft, onComplete }: PuzzleGameInterfaceProps) => {
  const [currentState, setCurrentState] = useState(puzzle.initialState);
  const [moves, setMoves] = useState(0);
  const [isComplete, setIsComplete] = useState(false);

  // Sliding Puzzle Logic (3x3 grid with one empty space)
  const initializeSlidingPuzzle = () => {
    return [
      [1, 2, 3],
      [4, 5, 6], 
      [7, 8, null] // null represents empty space
    ];
  };

  const [slidingGrid, setSlidingGrid] = useState(() => {
    if (puzzle.type === "sliding") {
      // Shuffle the puzzle
      const grid = initializeSlidingPuzzle();
      // Simple shuffle by swapping random positions
      for (let i = 0; i < 50; i++) {
        const row1 = Math.floor(Math.random() * 3);
        const col1 = Math.floor(Math.random() * 3);
        const row2 = Math.floor(Math.random() * 3);
        const col2 = Math.floor(Math.random() * 3);
        const temp = grid[row1][col1];
        grid[row1][col1] = grid[row2][col2];
        grid[row2][col2] = temp;
      }
      return grid;
    }
    return [];
  });

  // Pattern Matching State (color sequence)
  const [patternSequence, setPatternSequence] = useState([]);
  const [userSequence, setUserSequence] = useState([]);
  const colors = ["red", "blue", "green", "yellow", "purple", "orange"];

  const generatePattern = useCallback(() => {
    if (puzzle.type === "pattern") {
      const length = 6;
      const pattern = Array.from({ length }, () => colors[Math.floor(Math.random() * colors.length)]);
      setPatternSequence(pattern);
      return pattern;
    }
    return [];
  }, [puzzle.type]);

  useState(() => {
    if (puzzle.type === "pattern") {
      generatePattern();
    }
  });

  const handleSlidingPuzzleClick = (row: number, col: number) => {
    const newGrid = slidingGrid.map(r => [...r]);
    
    // Find empty space
    let emptyRow = -1, emptyCol = -1;
    for (let i = 0; i < 3; i++) {
      for (let j = 0; j < 3; j++) {
        if (newGrid[i][j] === null) {
          emptyRow = i;
          emptyCol = j;
          break;
        }
      }
    }

    // Check if clicked tile is adjacent to empty space
    const isAdjacent = 
      (Math.abs(row - emptyRow) === 1 && col === emptyCol) ||
      (Math.abs(col - emptyCol) === 1 && row === emptyRow);

    if (isAdjacent) {
      // Swap with empty space
      newGrid[emptyRow][emptyCol] = newGrid[row][col];
      newGrid[row][col] = null;
      setSlidingGrid(newGrid);
      setMoves(moves + 1);

      // Check if solved
      const target = [[1, 2, 3], [4, 5, 6], [7, 8, null]];
      const isSolved = JSON.stringify(newGrid) === JSON.stringify(target);
      if (isSolved) {
        setIsComplete(true);
        onComplete({ moves: moves + 1, time: 600 - timeLeft });
      }
    }
  };

  const handlePatternColorClick = (color: string) => {
    const newSequence = [...userSequence, color];
    setUserSequence(newSequence);

    if (newSequence.length === patternSequence.length) {
      const isCorrect = JSON.stringify(newSequence) === JSON.stringify(patternSequence);
      if (isCorrect) {
        setIsComplete(true);
        onComplete({ attempts: moves + 1, time: 600 - timeLeft });
      } else {
        // Reset and try again
        setUserSequence([]);
        setMoves(moves + 1);
      }
    }
  };

  const resetPuzzle = () => {
    if (puzzle.type === "sliding") {
      setSlidingGrid(initializeSlidingPuzzle());
    } else if (puzzle.type === "pattern") {
      setUserSequence([]);
      generatePattern();
    }
    setMoves(0);
    setIsComplete(false);
  };

  const renderSlidingPuzzle = () => (
    <div className="grid grid-cols-3 gap-2 max-w-xs mx-auto">
      {slidingGrid.map((row, rowIndex) =>
        row.map((cell, colIndex) => (
          <Button
            key={`${rowIndex}-${colIndex}`}
            variant={cell === null ? "ghost" : "outline"}
            className={`aspect-square h-20 text-lg font-bold transition-all duration-200 ${
              cell === null 
                ? "bg-transparent border-dashed cursor-default" 
                : "hover:scale-105 bg-gradient-to-br from-primary/20 to-secondary/20"
            }`}
            onClick={() => handleSlidingPuzzleClick(rowIndex, colIndex)}
            disabled={cell === null || isComplete}
          >
            {cell}
          </Button>
        ))
      )}
    </div>
  );

  const renderPatternPuzzle = () => (
    <div className="space-y-6">
      {/* Target Pattern */}
      <div className="text-center">
        <h4 className="font-semibold mb-3">Memorize this pattern:</h4>
        <div className="flex justify-center gap-2 mb-4">
          {patternSequence.map((color, index) => (
            <div
              key={index}
              className="w-8 h-8 rounded-lg border-2 border-border"
              style={{ backgroundColor: color }}
            />
          ))}
        </div>
      </div>

      {/* User Input */}
      <div className="text-center">
        <h4 className="font-semibold mb-3">Recreate the pattern:</h4>
        <div className="flex justify-center gap-2 mb-4 min-h-[2rem]">
          {userSequence.map((color, index) => (
            <div
              key={index}
              className="w-8 h-8 rounded-lg border-2 border-border"
              style={{ backgroundColor: color }}
            />
          ))}
        </div>
      </div>

      {/* Color Palette */}
      <div className="grid grid-cols-3 gap-3 max-w-xs mx-auto">
        {colors.map((color) => (
          <Button
            key={color}
            className="aspect-square h-12 border-2"
            style={{ backgroundColor: color }}
            onClick={() => handlePatternColorClick(color)}
            disabled={isComplete}
          />
        ))}
      </div>
    </div>
  );

  return (
    <div className="max-w-2xl mx-auto space-y-6">
      {/* Header */}
      <Card className="border-2 border-primary/20">
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle className="flex items-center gap-2">
              <Puzzle className="h-5 w-5" />
              {puzzle.title}
            </CardTitle>
            <Badge variant={timeLeft <= 60 ? "destructive" : "outline"} className="text-lg px-3">
              <Clock className="h-4 w-4 mr-1" />
              {Math.floor(timeLeft / 60)}:{(timeLeft % 60).toString().padStart(2, '0')}
            </Badge>
          </div>
        </CardHeader>
        <CardContent>
          <p className="text-muted-foreground mb-4">{puzzle.description}</p>
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <Badge variant="outline">Moves: {moves}</Badge>
              {isComplete && (
                <Badge variant="default" className="bg-success text-success-foreground">
                  <CheckCircle className="h-4 w-4 mr-1" />
                  Completed!
                </Badge>
              )}
            </div>
            <Button
              variant="outline"
              size="sm"
              onClick={resetPuzzle}
              className="flex items-center gap-2"
            >
              <RotateCcw className="h-4 w-4" />
              Reset
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Puzzle Content */}
      <Card className="border-2 border-border">
        <CardContent className="p-8">
          {puzzle.type === "sliding" && renderSlidingPuzzle()}
          {puzzle.type === "pattern" && renderPatternPuzzle()}
          {puzzle.type === "matching" && (
            <div className="text-center">
              <p className="text-muted-foreground">Matching puzzle coming soon...</p>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Progress */}
      <Card className="border border-primary/20">
        <CardContent className="p-4">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm text-muted-foreground">Time Progress</span>
            <span className="text-sm font-medium">{Math.floor((600 - timeLeft) / 6)}%</span>
          </div>
          <Progress value={(600 - timeLeft) / 6} className="h-2" />
        </CardContent>
      </Card>

      {/* Submit Button */}
      {isComplete && (
        <Button
          onClick={() => onComplete({ moves, time: 600 - timeLeft })}
          className="w-full bg-gradient-to-r from-primary to-secondary"
          size="lg"
        >
          Submit Solution
        </Button>
      )}
    </div>
  );
};