import { useLocation, useNavigate } from "react-router-dom";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Navbar } from "@/components/Navbar";
import { Trophy, ExternalLink, Home, RotateCcw, Star } from "lucide-react";
import { useEffect, useState } from "react";

const Winner = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const [showConfetti, setShowConfetti] = useState(false);
  
  // Get game results from navigation state
  const { score, totalQuestions, prizePool, gameTitle } = location.state || {
    score: 0,
    totalQuestions: 5,
    prizePool: 5.5,
    gameTitle: "JavaScript Mastery Quiz"
  };

  const accuracy = Math.round((score / totalQuestions) * 100);
  const isWinner = accuracy >= 80; // Mock win condition
  const prizeWon = isWinner ? prizePool * 0.6 : 0; // Winner gets 60% of pool

  // Mock transaction data
  const mockTxHash = "0x742d35cc6361c4632c99bc2324596b452c2a94dc8b7b1a1e2e4e8a5b9c1f4a5d";
  const explorerUrl = `https://snowtrace.io/tx/${mockTxHash}`;

  useEffect(() => {
    if (isWinner) {
      setShowConfetti(true);
      const timer = setTimeout(() => setShowConfetti(false), 5000);
      return () => clearTimeout(timer);
    }
  }, [isWinner]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-background/95 relative overflow-hidden">
      <Navbar />
      
      {/* Confetti Animation */}
      {showConfetti && (
        <div className="fixed inset-0 pointer-events-none z-10">
          <div className="absolute inset-0 bg-gradient-to-r from-primary/20 via-secondary/20 to-accent/20 animate-pulse" />
          {Array.from({ length: 50 }).map((_, i) => (
            <div
              key={i}
              className="absolute w-2 h-2 bg-accent rounded animate-bounce"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
                animationDelay: `${Math.random() * 2}s`,
                animationDuration: `${2 + Math.random() * 2}s`
              }}
            />
          ))}
        </div>
      )}

      <main className="pt-20 pb-8 relative z-20">
        <div className="container mx-auto px-4 max-w-2xl">
          {/* Results Card */}
          <Card className={`mb-8 border-2 ${isWinner ? 'border-accent/50 bg-gradient-to-br from-accent/10 to-primary/10' : 'border-border'}`}>
            <CardHeader className="text-center">
              <div className="flex justify-center mb-4">
                {isWinner ? (
                  <Trophy className="h-16 w-16 text-accent animate-bounce" />
                ) : (
                  <Star className="h-16 w-16 text-muted-foreground" />
                )}
              </div>
              <CardTitle className="text-3xl mb-2">
                {isWinner ? "🎉 Congratulations! 🎉" : "Good Effort!"}
              </CardTitle>
              <p className="text-muted-foreground">
                {isWinner 
                  ? "You've won this competition!" 
                  : "Keep practicing to improve your score!"
                }
              </p>
            </CardHeader>
            
            <CardContent className="space-y-6">
              {/* Game Info */}
              <div className="text-center space-y-2">
                <h3 className="text-xl font-semibold">{gameTitle}</h3>
                <div className="flex justify-center gap-4 text-sm text-muted-foreground">
                  <span>Score: {score}/{totalQuestions}</span>
                  <span>•</span>
                  <span>Accuracy: {accuracy}%</span>
                </div>
              </div>

              {/* Prize Information */}
              <div className="bg-card/50 rounded-lg p-6 text-center">
                <p className="text-sm text-muted-foreground mb-2">
                  {isWinner ? "Prize Won" : "Total Prize Pool"}
                </p>
                <p className="text-4xl font-bold text-accent mb-2">
                  {isWinner ? prizeWon.toFixed(2) : prizePool.toFixed(2)} AVAX
                </p>
                {isWinner ? (
                  <Badge className="bg-success/20 text-success border-success/30">
                    Winner!
                  </Badge>
                ) : (
                  <Badge variant="outline" className="text-muted-foreground">
                    Better luck next time
                  </Badge>
                )}
              </div>

              {/* Transaction Details (if winner) */}
              {isWinner && (
                <div className="bg-muted/30 rounded-lg p-4">
                  <h4 className="font-semibold mb-3 flex items-center gap-2">
                    <ExternalLink className="h-4 w-4" />
                    Transaction Details
                  </h4>
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Status:</span>
                      <Badge className="bg-success/20 text-success border-success/30">
                        Confirmed
                      </Badge>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Amount:</span>
                      <span className="font-semibold">{prizeWon.toFixed(4)} AVAX</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-muted-foreground">Transaction:</span>
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => window.open(explorerUrl, '_blank')}
                        className="text-primary hover:text-primary/80 p-0 h-auto"
                      >
                        View on Explorer
                        <ExternalLink className="h-3 w-3 ml-1" />
                      </Button>
                    </div>
                  </div>
                </div>
              )}

              {/* Performance Breakdown */}
              <div className="bg-muted/30 rounded-lg p-4">
                <h4 className="font-semibold mb-3">Performance Breakdown</h4>
                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div>
                    <p className="text-muted-foreground">Correct Answers</p>
                    <p className="text-lg font-bold text-success">{score}</p>
                  </div>
                  <div>
                    <p className="text-muted-foreground">Wrong Answers</p>
                    <p className="text-lg font-bold text-destructive">{totalQuestions - score}</p>
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="space-y-3">
                <Button 
                  onClick={() => navigate("/lobby")}
                  className="w-full bg-gradient-to-r from-primary to-secondary"
                  size="lg"
                >
                  <RotateCcw className="h-4 w-4 mr-2" />
                  Play Again
                </Button>
                
                <div className="grid grid-cols-2 gap-3">
                  <Button 
                    variant="outline" 
                    onClick={() => navigate("/")}
                  >
                    <Home className="h-4 w-4 mr-2" />
                    Home
                  </Button>
                  <Button 
                    variant="outline"
                    onClick={() => navigate("/leaderboard")}
                  >
                    <Trophy className="h-4 w-4 mr-2" />
                    Leaderboard
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Tips for improvement */}
          {!isWinner && (
            <Card className="border border-border">
              <CardHeader>
                <CardTitle className="text-lg">💡 Tips for Next Time</CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  <li>• Review JavaScript fundamentals and syntax</li>
                  <li>• Practice more coding challenges daily</li>
                  <li>• Join easier competitions to build confidence</li>
                  <li>• Study the explanations from this quiz</li>
                </ul>
              </CardContent>
            </Card>
          )}
        </div>
      </main>
    </div>
  );
};

export default Winner;