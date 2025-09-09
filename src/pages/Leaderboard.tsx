import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Navbar } from "@/components/Navbar";
import { Trophy, Medal, Award, ArrowLeft, Crown, Star } from "lucide-react";
import { useNavigate } from "react-router-dom";

const Leaderboard = () => {
  const navigate = useNavigate();
  const [selectedPeriod, setSelectedPeriod] = useState("All Time");

  // Mock leaderboard data
  const leaderboardData = [
    {
      rank: 1,
      address: "0x742d...9C4a",
      competitions: 15,
      earnings: 45.8,
      winRate: 87,
      badges: ["🏆", "🥇", "⚡"]
    },
    {
      rank: 2,
      address: "0x1a2b...7F3c",
      competitions: 12,
      earnings: 32.4,
      winRate: 75,
      badges: ["🥈", "💎", "🔥"]
    },
    {
      rank: 3,
      address: "0x9d8e...2A1b",
      competitions: 18,
      earnings: 28.9,
      winRate: 61,
      badges: ["🥉", "⭐", "🎯"]
    },
    {
      rank: 4,
      address: "0x4f5g...8H9i",
      competitions: 8,
      earnings: 19.2,
      winRate: 80,
      badges: ["🏅", "💫"]
    },
    {
      rank: 5,
      address: "0x6j7k...3L4m",
      competitions: 10,
      earnings: 15.7,
      winRate: 70,
      badges: ["🎖️", "✨"]
    }
  ];

  const periods = ["All Time", "This Month", "This Week", "Today"];

  const getRankIcon = (rank: number) => {
    switch (rank) {
      case 1:
        return <Crown className="h-6 w-6 text-accent" />;
      case 2:
        return <Medal className="h-6 w-6 text-warning" />;
      case 3:
        return <Award className="h-6 w-6 text-orange-500" />;
      default:
        return <Trophy className="h-5 w-5 text-muted-foreground" />;
    }
  };

  const getRankBg = (rank: number) => {
    switch (rank) {
      case 1:
        return "bg-gradient-to-r from-accent/20 to-primary/20 border-accent/30";
      case 2:
        return "bg-gradient-to-r from-warning/20 to-warning/10 border-warning/30";
      case 3:
        return "bg-gradient-to-r from-orange-500/20 to-orange-500/10 border-orange-500/30";
      default:
        return "bg-card border-border";
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-background/95">
      <Navbar />
      
      <main className="pt-20 pb-8">
        <div className="container mx-auto px-4 max-w-4xl">
          {/* Header */}
          <div className="flex items-center gap-4 mb-8">
            <Button
              variant="ghost"
              onClick={() => navigate("/")}
              className="flex items-center gap-2"
            >
              <ArrowLeft className="h-4 w-4" />
              Back to Home
            </Button>
            <div className="h-6 w-px bg-border" />
            <h1 className="text-3xl font-bold bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
              Leaderboard
            </h1>
          </div>

          {/* Period Filter */}
          <div className="flex gap-2 mb-8 overflow-x-auto">
            {periods.map((period) => (
              <Badge
                key={period}
                variant={selectedPeriod === period ? "default" : "outline"}
                className={`cursor-pointer transition-all duration-200 whitespace-nowrap ${
                  selectedPeriod === period
                    ? "bg-primary text-primary-foreground"
                    : "hover:bg-muted"
                }`}
                onClick={() => setSelectedPeriod(period)}
              >
                {period}
              </Badge>
            ))}
          </div>

          {/* Stats Overview */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            <Card className="border-primary/20 bg-gradient-to-br from-primary/10 to-primary/5">
              <CardContent className="p-6 text-center">
                <Star className="h-8 w-8 text-primary mx-auto mb-2" />
                <p className="text-2xl font-bold text-primary">156</p>
                <p className="text-sm text-muted-foreground">Total Competitors</p>
              </CardContent>
            </Card>
            
            <Card className="border-accent/20 bg-gradient-to-br from-accent/10 to-accent/5">
              <CardContent className="p-6 text-center">
                <Trophy className="h-8 w-8 text-accent mx-auto mb-2" />
                <p className="text-2xl font-bold text-accent">847.3 AVAX</p>
                <p className="text-sm text-muted-foreground">Total Winnings</p>
              </CardContent>
            </Card>
            
            <Card className="border-secondary/20 bg-gradient-to-br from-secondary/10 to-secondary/5">
              <CardContent className="p-6 text-center">
                <Award className="h-8 w-8 text-secondary mx-auto mb-2" />
                <p className="text-2xl font-bold text-secondary">92</p>
                <p className="text-sm text-muted-foreground">Competitions Held</p>
              </CardContent>
            </Card>
          </div>

          {/* Leaderboard Table */}
          <Card className="border-border">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Trophy className="h-5 w-5 text-accent" />
                Top Competitors - {selectedPeriod}
              </CardTitle>
            </CardHeader>
            <CardContent className="p-0">
              <div className="space-y-0">
                {leaderboardData.map((player, index) => (
                  <div
                    key={player.address}
                    className={`flex items-center gap-6 p-6 border-b border-border last:border-b-0 ${getRankBg(player.rank)} ${
                      index === 0 ? "rounded-t-lg" : ""
                    } ${index === leaderboardData.length - 1 ? "rounded-b-lg" : ""}`}
                  >
                    {/* Rank */}
                    <div className="flex items-center justify-center w-12 h-12 rounded-full bg-background/50">
                      {getRankIcon(player.rank)}
                    </div>

                    {/* Player Info */}
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-3 mb-1">
                        <p className="font-mono text-sm font-semibold truncate">
                          {player.address}
                        </p>
                        <div className="flex gap-1">
                          {player.badges.map((badge, idx) => (
                            <span key={idx} className="text-lg">
                              {badge}
                            </span>
                          ))}
                        </div>
                      </div>
                      <div className="flex items-center gap-4 text-xs text-muted-foreground">
                        <span>{player.competitions} competitions</span>
                        <span>•</span>
                        <span>{player.winRate}% win rate</span>
                      </div>
                    </div>

                    {/* Earnings */}
                    <div className="text-right">
                      <p className="text-lg font-bold text-accent">
                        {player.earnings} AVAX
                      </p>
                      <p className="text-xs text-muted-foreground">
                        Total Earned
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Join Competition CTA */}
          <Card className="mt-8 border-2 border-primary/20 bg-gradient-to-br from-primary/10 to-secondary/10">
            <CardContent className="p-8 text-center">
              <Trophy className="h-12 w-12 text-primary mx-auto mb-4" />
              <h3 className="text-xl font-bold mb-2">Ready to Compete?</h3>
              <p className="text-muted-foreground mb-6">
                Join a competition now and climb the leaderboard!
              </p>
              <Button
                onClick={() => navigate("/lobby")}
                className="bg-gradient-to-r from-primary to-secondary hover:from-primary/90 hover:to-secondary/90"
                size="lg"
              >
                Join Competition
              </Button>
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  );
};

export default Leaderboard;