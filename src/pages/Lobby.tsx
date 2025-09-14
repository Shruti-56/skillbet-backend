import { useState } from "react";
import { GameCard } from "@/components/GameCard";
import { Navbar } from "@/components/Navbar";
import CreateCompetitionModal from "@/components/CreateCompetitionModal";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { ArrowLeft, Search, Filter } from "lucide-react";
import { useNavigate } from "react-router-dom";

const Lobby = () => {
  const navigate = useNavigate();
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedFilter, setSelectedFilter] = useState("All");
  const [competitions, setCompetitions] = useState([
    {
      id: "1",
      title: "JavaScript Mastery Quiz",
      type: "Quiz" as const,
      entryFee: 0.5,
      prizePool: 5.5,
      playersJoined: 8,
      maxPlayers: 10,
      timeRemaining: "5m 32s",
      difficulty: "Medium" as const,
    },
    {
      id: "2", 
      title: "Algorithm Challenge - Two Sum",
      type: "Code" as const,
      entryFee: 1.0,
      prizePool: 12.0,
      playersJoined: 10,
      maxPlayers: 15,
      timeRemaining: "2m 15s",
      difficulty: "Hard" as const,
    },
    {
      id: "3",
      title: "Sliding Puzzle Challenge",
      type: "Puzzle" as const,
      entryFee: 0.2,
      prizePool: 2.8,
      playersJoined: 12,
      maxPlayers: 20,
      timeRemaining: "8m 45s", 
      difficulty: "Easy" as const,
    },
    {
      id: "4",
      title: "React Hooks Deep Dive",
      type: "Quiz" as const,
      entryFee: 0.8,
      prizePool: 9.6,
      playersJoined: 6,
      maxPlayers: 12,
      timeRemaining: "12m 20s",
      difficulty: "Hard" as const,
    },
    {
      id: "5",
      title: "Binary Search Trees",
      type: "Code" as const,
      entryFee: 0.3,
      prizePool: 3.6,
      playersJoined: 15,
      maxPlayers: 25,
      timeRemaining: "1m 55s",
      difficulty: "Medium" as const,
    },
    {
      id: "6",
      title: "Pattern Matching Puzzle",
      type: "Puzzle" as const,
      entryFee: 0.1,
      prizePool: 1.2,
      playersJoined: 5,
      maxPlayers: 8,
      timeRemaining: "15m 10s",
      difficulty: "Easy" as const,
    },
  ]);

  const filters = ["All", "Quiz", "Code", "Puzzle", "Easy", "Medium", "Hard"];

  const filteredCompetitions = competitions.filter(comp => {
    const matchesSearch = comp.title.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesFilter = selectedFilter === "All" || 
                         comp.type === selectedFilter || 
                         comp.difficulty === selectedFilter;
    return matchesSearch && matchesFilter;
  });

  const handleJoinGame = (gameId: string) => {
    // Navigate to game interface (to be implemented)
    navigate(`/game/${gameId}`);
  };

  const handleCompetitionCreated = (newCompetition: any) => {
    setCompetitions(prev => [newCompetition, ...prev]);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-background/95">
      <Navbar />
      
      <main className="pt-20 pb-8">
        <div className="container mx-auto px-4">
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
              Competition Lobby
            </h1>
          </div>

          {/* Search and Filters */}
          <div className="flex flex-col sm:flex-row gap-4 mb-8">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search competitions..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10 bg-card border-border"
              />
            </div>
            
            <div className="flex gap-2 flex-wrap">
              {filters.map((filter) => (
                <Badge
                  key={filter}
                  variant={selectedFilter === filter ? "default" : "outline"}
                  className={`cursor-pointer transition-all duration-200 ${
                    selectedFilter === filter
                      ? "bg-primary text-primary-foreground"
                      : "hover:bg-muted"
                  }`}
                  onClick={() => setSelectedFilter(filter)}
                >
                  {filter}
                </Badge>
              ))}
            </div>
          </div>

          {/* Quick Actions */}
          <div className="flex gap-4 mb-8">
            <CreateCompetitionModal onCompetitionCreated={handleCompetitionCreated} />
            <Button variant="outline" className="border-accent text-accent hover:bg-accent/10">
              <Filter className="h-4 w-4 mr-2" />
              Advanced Filters
            </Button>
          </div>

          {/* Competition Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredCompetitions.map((competition) => (
              <GameCard
                key={competition.id}
                {...competition}
                onJoin={handleJoinGame}
              />
            ))}
          </div>

          {/* Empty State */}
          {filteredCompetitions.length === 0 && (
            <div className="text-center py-16">
              <div className="h-24 w-24 bg-muted rounded-full flex items-center justify-center mx-auto mb-4">
                <Search className="h-8 w-8 text-muted-foreground" />
              </div>
              <h3 className="text-xl font-semibold mb-2">No competitions found</h3>
              <p className="text-muted-foreground">
                Try adjusting your search or filters to find more competitions.
              </p>
            </div>
          )}
        </div>
      </main>
    </div>
  );
};

export default Lobby;