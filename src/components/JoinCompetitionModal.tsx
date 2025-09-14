import { useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { Wallet, Trophy, Users, Clock, Shield, ExternalLink } from "lucide-react";
import { useNavigate } from "react-router-dom";

interface Competition {
  id: string;
  title: string;
  type: "Quiz" | "Code" | "Puzzle";
  entryFee: number;
  prizePool: number;
  playersJoined: number;
  maxPlayers: number;
  timeRemaining: string;
  difficulty: "Easy" | "Medium" | "Hard";
}

interface JoinCompetitionModalProps {
  isOpen: boolean;
  onClose: () => void;
  competition: Competition | null;
}

export const JoinCompetitionModal = ({ isOpen, onClose, competition }: JoinCompetitionModalProps) => {
  const navigate = useNavigate();
  const [isConnected, setIsConnected] = useState(false);
  const [isConnecting, setIsConnecting] = useState(false);
  const [isJoining, setIsJoining] = useState(false);

  if (!competition) return null;

  const slotsLeft = competition.maxPlayers - competition.playersJoined;

  const handleConnectWallet = async () => {
    setIsConnecting(true);
    // Simulate wallet connection
    setTimeout(() => {
      setIsConnected(true);
      setIsConnecting(false);
    }, 2000);
  };

  const handleJoinCompetition = async () => {
    setIsJoining(true);
    // Simulate joining competition
    setTimeout(() => {
      setIsJoining(false);
      onClose();
      navigate(`/game/${competition.id}`);
    }, 3000);
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-md mx-auto bg-background border-2 border-primary/20">
        <DialogHeader>
          <DialogTitle className="text-xl font-bold bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
            Join Competition
          </DialogTitle>
          <DialogDescription>
            Review the details and stake your entry fee to join
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-6">
          {/* Competition Details */}
          <Card className="border-border bg-card/50">
            <CardContent className="p-4 space-y-3">
              <div className="flex items-center justify-between">
                <h3 className="font-semibold">{competition.title}</h3>
                <Badge
                  variant={
                    competition.difficulty === "Easy"
                      ? "default"
                      : competition.difficulty === "Medium"
                      ? "secondary"
                      : "destructive"
                  }
                >
                  {competition.difficulty}
                </Badge>
              </div>
              
              <div className="grid grid-cols-2 gap-4 text-sm">
                <div className="flex items-center gap-2">
                  <Trophy className="h-4 w-4 text-accent" />
                  <span className="text-muted-foreground">Prize Pool:</span>
                </div>
                <div className="font-semibold text-accent">
                  {competition.prizePool} AVAX
                </div>
                
                <div className="flex items-center gap-2">
                  <Users className="h-4 w-4 text-primary" />
                  <span className="text-muted-foreground">Players:</span>
                </div>
                <div className="font-semibold">
                  {competition.playersJoined}/{competition.maxPlayers}
                </div>
                
                <div className="flex items-center gap-2">
                  <Clock className="h-4 w-4 text-warning" />
                  <span className="text-muted-foreground">Time Left:</span>
                </div>
                <div className="font-semibold text-warning">
                  {competition.timeRemaining}
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Entry Fee */}
          <Card className="border-2 border-accent/20 bg-gradient-to-br from-accent/10 to-accent/5">
            <CardContent className="p-4 text-center">
              <p className="text-sm text-muted-foreground mb-1">Entry Fee</p>
              <p className="text-3xl font-bold text-accent mb-2">
                {competition.entryFee} AVAX
              </p>
              <p className="text-xs text-muted-foreground">
                {slotsLeft} slots remaining
              </p>
            </CardContent>
          </Card>

          <Separator />

          {/* Wallet Connection */}
          {!isConnected ? (
            <div className="space-y-4">
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <Shield className="h-4 w-4" />
                <span>Connect your wallet to join</span>
              </div>
              
              <div className="space-y-3">
                <Button
                  onClick={handleConnectWallet}
                  disabled={isConnecting}
                  className="w-full bg-gradient-to-r from-primary to-secondary hover:from-primary/90 hover:to-secondary/90"
                  size="lg"
                >
                  <Wallet className="h-4 w-4 mr-2" />
                  {isConnecting ? "Connecting..." : "Connect MetaMask"}
                </Button>
                
                <Button
                  onClick={handleConnectWallet}
                  disabled={isConnecting}
                  variant="outline"
                  className="w-full"
                  size="lg"
                >
                  <Wallet className="h-4 w-4 mr-2" />
                  {isConnecting ? "Connecting..." : "Avalanche Core Wallet"}
                </Button>
              </div>
            </div>
          ) : (
            <div className="space-y-4">
              {/* Connected Wallet */}
              <div className="flex items-center gap-3 p-3 rounded-lg bg-success/10 border border-success/20">
                <div className="h-3 w-3 rounded-full bg-success animate-pulse" />
                <div className="flex-1">
                  <p className="text-sm font-medium">Wallet Connected</p>
                  <p className="text-xs text-muted-foreground font-mono">
                    0x742d...9C4a
                  </p>
                </div>
                <Badge className="bg-success/20 text-success border-success/30">
                  Connected
                </Badge>
              </div>

              {/* Join Button */}
              <Button
                onClick={handleJoinCompetition}
                disabled={isJoining || slotsLeft === 0}
                className="w-full bg-gradient-to-r from-accent to-primary hover:from-accent/90 hover:to-primary/90 text-white font-bold py-6"
                size="lg"
              >
                {isJoining ? (
                  <>
                    <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2" />
                    Staking & Joining...
                  </>
                ) : slotsLeft === 0 ? (
                  "Competition Full"
                ) : (
                  <>
                    <Trophy className="h-4 w-4 mr-2" />
                    Stake {competition.entryFee} AVAX & Join
                  </>
                )}
              </Button>

              {/* Transaction Info */}
              <div className="text-xs text-muted-foreground text-center space-y-1">
                <p>This will create a transaction on Avalanche</p>
                <Button
                  variant="ghost"
                  size="sm"
                  className="text-xs text-primary hover:text-primary/80 p-0 h-auto"
                  onClick={() => window.open("https://snowtrace.io", "_blank")}
                >
                  View on Snowtrace
                  <ExternalLink className="h-3 w-3 ml-1" />
                </Button>
              </div>
            </div>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
};