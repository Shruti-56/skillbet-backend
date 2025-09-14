import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Trophy, Users, Clock, Zap } from "lucide-react";
import { JoinCompetitionModal } from "@/components/JoinCompetitionModal";
import { useState } from "react";

interface GameCardProps {
  id: string;
  title: string;
  type: "Quiz" | "Code" | "Puzzle";
  entryFee: number;
  prizePool: number;
  playersJoined: number;
  maxPlayers: number;
  timeRemaining?: string;
  difficulty: "Easy" | "Medium" | "Hard";
  onJoin: (id: string) => void;
}

export const GameCard = ({
  id,
  title,
  type,
  entryFee,
  prizePool,
  playersJoined,
  maxPlayers,
  timeRemaining,
  difficulty,
  onJoin,
}: GameCardProps) => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  
  const competition = {
    id,
    title,
    type,
    entryFee,
    prizePool,
    playersJoined,
    maxPlayers,
    timeRemaining: timeRemaining || "Starting soon",
    difficulty,
  };
  const getDifficultyColor = (diff: string) => {
    switch (diff) {
      case "Easy":
        return "bg-success text-success-foreground";
      case "Medium":
        return "bg-warning text-warning-foreground";
      case "Hard":
        return "bg-destructive text-destructive-foreground";
      default:
        return "bg-muted text-muted-foreground";
    }
  };

  const getTypeIcon = (gameType: string) => {
    switch (gameType) {
      case "Quiz":
        return <Zap className="h-4 w-4" />;
      case "Code":
        return <Trophy className="h-4 w-4" />;
      case "Puzzle":
        return <Clock className="h-4 w-4" />;
      default:
        return <Trophy className="h-4 w-4" />;
    }
  };

  const isFull = playersJoined >= maxPlayers;

  return (
    <Card className="group cursor-pointer transition-all duration-300 hover:scale-105 hover:shadow-lg border-2 hover:border-primary/50 bg-gradient-to-br from-card to-card/80 backdrop-blur">
      <CardHeader className="pb-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            {getTypeIcon(type)}
            <Badge variant="outline" className={getDifficultyColor(difficulty)}>
              {difficulty}
            </Badge>
          </div>
          <Badge variant="secondary" className="bg-primary/20 text-primary">
            {type}
          </Badge>
        </div>
        <CardTitle className="text-lg font-bold group-hover:text-primary transition-colors">
          {title}
        </CardTitle>
      </CardHeader>
      
      <CardContent className="space-y-4">
        <div className="grid grid-cols-2 gap-4 text-sm">
          <div className="space-y-1">
            <div className="flex items-center gap-1 text-muted-foreground">
              <Trophy className="h-3 w-3" />
              <span>Prize Pool</span>
            </div>
            <div className="text-xl font-bold text-accent">
              {prizePool.toFixed(2)} AVAX
            </div>
          </div>
          
          <div className="space-y-1">
            <div className="flex items-center gap-1 text-muted-foreground">
              <Users className="h-3 w-3" />
              <span>Players</span>
            </div>
            <div className="text-xl font-bold">
              {playersJoined}/{maxPlayers}
            </div>
          </div>
        </div>
        
        <div className="space-y-2">
          <div className="flex justify-between text-sm">
            <span className="text-muted-foreground">Entry Fee</span>
            <span className="font-semibold">{entryFee} AVAX</span>
          </div>
          
          {timeRemaining && (
            <div className="flex justify-between text-sm">
              <span className="text-muted-foreground">Starts in</span>
              <span className="font-semibold text-warning">{timeRemaining}</span>
            </div>
          )}
        </div>

        <div className="w-full bg-muted rounded-full h-2 mb-4">
          <div
            className="bg-gradient-to-r from-primary to-accent h-2 rounded-full transition-all duration-300"
            style={{ width: `${(playersJoined / maxPlayers) * 100}%` }}
          />
        </div>

        <Button
          onClick={() => setIsModalOpen(true)}
          disabled={isFull}
          className="w-full bg-gradient-to-r from-primary to-secondary hover:from-primary/90 hover:to-secondary/90 text-primary-foreground font-semibold"
          size="lg"
        >
          {isFull ? "Competition Full" : `Join for ${entryFee} AVAX`}
        </Button>
      </CardContent>
      
      <JoinCompetitionModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        competition={competition}
      />
    </Card>
  );
};