import heroImage from "@/assets/hero-bg.jpg";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Navbar } from "@/components/Navbar";
import { StatsCard } from "@/components/StatsCard";
import { Trophy, Users, Zap, TrendingUp, Play, Star, Shield, Clock } from "lucide-react";
import { useNavigate } from "react-router-dom";

const Index = () => {
  const navigate = useNavigate();

  const stats = [
    { title: "Active Players", value: "12,847", icon: Users, trend: { value: 23, label: "this week" } },
    { title: "Total Prize Pool", value: "₿ 847.2", icon: Trophy, trend: { value: 15, label: "this month" } },
    { title: "Competitions Today", value: "156", icon: Zap, trend: { value: 8, label: "vs yesterday" } },
    { title: "Success Rate", value: "94.7%", icon: TrendingUp, trend: { value: 2, label: "this quarter" } },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-background/95">
      <Navbar />
      
      {/* Hero Section */}
      <section 
        className="relative min-h-screen flex items-center justify-center overflow-hidden"
        style={{
          backgroundImage: `linear-gradient(rgba(34, 40, 49, 0.8), rgba(34, 40, 49, 0.9)), url(${heroImage})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      >
        <div className="container mx-auto px-4 text-center relative z-10">
          <Badge className="mb-6 bg-primary/20 text-primary border-primary/30 animate-pulse-slow">
            🚀 Now Live on Avalanche Network
          </Badge>
          
          <h1 className="text-5xl md:text-7xl font-black mb-6 bg-gradient-to-r from-primary via-secondary to-accent bg-clip-text text-transparent animate-glow">
            SkillBet
          </h1>
          
          <p className="text-xl md:text-2xl text-muted-foreground mb-4 max-w-3xl mx-auto">
            Compete in skill-based challenges, stake your tokens, and win instant payouts
          </p>
          
          <p className="text-lg text-muted-foreground/80 mb-8 max-w-2xl mx-auto">
            Decentralized • Transparent • Fair • Instant Rewards
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-12">
            <Button 
              variant="hero"
              size="lg"
              onClick={() => navigate("/lobby")}
              className="text-lg px-8 py-6"
            >
              <Play className="h-5 w-5 mr-2" />
              Start Competing
            </Button>
            
            <Button 
              variant="gaming"
              size="lg"
              className="text-lg px-8 py-6"
            >
              <Trophy className="h-5 w-5 mr-2" />
              View Leaderboard
            </Button>
          </div>

          {/* Live Stats */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-16">
            {stats.map((stat, index) => (
              <StatsCard key={index} {...stat} />
            ))}
          </div>
        </div>

        {/* Animated Background Elements */}
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-1/4 left-1/4 w-72 h-72 bg-primary/20 rounded-full blur-3xl animate-pulse-slow" />
          <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-secondary/20 rounded-full blur-3xl animate-pulse-slow" />
          <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-accent/20 rounded-full blur-3xl animate-glow" />
        </div>
      </section>

      {/* How It Works */}
      <section className="py-24 bg-gradient-to-b from-background to-card/50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4 bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
              How SkillBet Works
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Simple, fair, and transparent competition platform powered by blockchain
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <Card className="text-center p-8 border-2 hover:border-primary/30 transition-all duration-300 bg-gradient-to-b from-card to-card/80">
              <CardContent className="space-y-4">
                <div className="h-16 w-16 bg-gradient-to-br from-primary/20 to-secondary/20 rounded-full flex items-center justify-center mx-auto">
                  <Zap className="h-8 w-8 text-primary" />
                </div>
                <h3 className="text-xl font-semibold">Choose & Stake</h3>
                <p className="text-muted-foreground">
                  Browse competitions, stake your tokens, and join the challenge that matches your skills.
                </p>
              </CardContent>
            </Card>

            <Card className="text-center p-8 border-2 hover:border-primary/30 transition-all duration-300 bg-gradient-to-b from-card to-card/80">
              <CardContent className="space-y-4">
                <div className="h-16 w-16 bg-gradient-to-br from-secondary/20 to-accent/20 rounded-full flex items-center justify-center mx-auto">
                  <Star className="h-8 w-8 text-secondary" />
                </div>
                <h3 className="text-xl font-semibold">Compete & Win</h3>
                <p className="text-muted-foreground">
                  Test your skills in quizzes, coding challenges, or puzzles. Best performers take the prize.
                </p>
              </CardContent>
            </Card>

            <Card className="text-center p-8 border-2 hover:border-primary/30 transition-all duration-300 bg-gradient-to-b from-card to-card/80">
              <CardContent className="space-y-4">
                <div className="h-16 w-16 bg-gradient-to-br from-accent/20 to-primary/20 rounded-full flex items-center justify-center mx-auto">
                  <Trophy className="h-8 w-8 text-accent" />
                </div>
                <h3 className="text-xl font-semibold">Instant Payout</h3>
                <p className="text-muted-foreground">
                  Winners receive automatic payouts directly to their wallet. No delays, no fees.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-24 bg-gradient-to-b from-card/50 to-background">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4 bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
              Why Choose SkillBet?
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Built for fairness, transparency, and the thrill of competition
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="text-center space-y-4">
              <div className="h-12 w-12 bg-gradient-to-br from-primary/20 to-secondary/20 rounded-lg flex items-center justify-center mx-auto">
                <Shield className="h-6 w-6 text-primary" />
              </div>
              <h3 className="text-lg font-semibold">Decentralized</h3>
              <p className="text-sm text-muted-foreground">
                Smart contracts ensure fair play and automatic payouts
              </p>
            </div>

            <div className="text-center space-y-4">
              <div className="h-12 w-12 bg-gradient-to-br from-secondary/20 to-accent/20 rounded-lg flex items-center justify-center mx-auto">
                <Clock className="h-6 w-6 text-secondary" />
              </div>
              <h3 className="text-lg font-semibold">Instant</h3>
              <p className="text-sm text-muted-foreground">
                Immediate payouts upon competition completion
              </p>
            </div>

            <div className="text-center space-y-4">
              <div className="h-12 w-12 bg-gradient-to-br from-accent/20 to-primary/20 rounded-lg flex items-center justify-center mx-auto">
                <Users className="h-6 w-6 text-accent" />
              </div>
              <h3 className="text-lg font-semibold">Global</h3>
              <p className="text-sm text-muted-foreground">
                Compete with players from around the world
              </p>
            </div>

            <div className="text-center space-y-4">
              <div className="h-12 w-12 bg-gradient-to-br from-primary/20 to-accent/20 rounded-lg flex items-center justify-center mx-auto">
                <Trophy className="h-6 w-6 text-primary" />
              </div>
              <h3 className="text-lg font-semibold">Rewarding</h3>
              <p className="text-sm text-muted-foreground">
                Earn real crypto rewards for your skills
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 bg-gradient-to-r from-primary/10 via-secondary/10 to-accent/10">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-4xl font-bold mb-6 bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
            Ready to Test Your Skills?
          </h2>
          <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
            Join thousands of players competing for crypto prizes every day
          </p>
          <Button 
            variant="hero"
            size="lg"
            onClick={() => navigate("/lobby")}
            className="text-xl px-12 py-8"
          >
            <Play className="h-6 w-6 mr-2" />
            Enter the Arena
          </Button>
        </div>
      </section>
    </div>
  );
};

export default Index;
