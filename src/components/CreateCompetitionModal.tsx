import { useState } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { Plus, Calendar, Clock, DollarSign } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

interface CreateCompetitionModalProps {
  onCompetitionCreated: (competition: any) => void;
}

const CreateCompetitionModal = ({ onCompetitionCreated }: CreateCompetitionModalProps) => {
  const { toast } = useToast();
  const [open, setOpen] = useState(false);
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    gameType: "",
    entryFee: "",
    prizePool: "",
    startTime: "",
    duration: "",
    maxPlayers: "",
  });

  const gameTypes = [
    { value: "quiz", label: "Quiz" },
    { value: "coding", label: "Coding Challenge" },
    { value: "puzzle", label: "Puzzle" },
    { value: "ai-vs-human", label: "AI vs Human" },
    { value: "ai-jailbreaker", label: "AI Jailbreaker" },
  ];

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));

    // Auto-calculate prize pool based on entry fee and max players
    if (field === "entryFee" || field === "maxPlayers") {
      const entryFee = field === "entryFee" ? parseFloat(value) || 0 : parseFloat(formData.entryFee) || 0;
      const maxPlayers = field === "maxPlayers" ? parseInt(value) || 0 : parseInt(formData.maxPlayers) || 0;
      
      if (entryFee > 0 && maxPlayers > 0) {
        const calculatedPrize = (entryFee * maxPlayers * 0.95).toFixed(2); // 5% platform fee
        setFormData(prev => ({
          ...prev,
          prizePool: calculatedPrize
        }));
      }
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!formData.title || !formData.gameType || !formData.maxPlayers) {
      toast({
        title: "Missing Fields",
        description: "Please fill in all required fields.",
        variant: "destructive",
      });
      return;
    }

    // Mock competition creation (replace with actual API call later)
    const newCompetition = {
      id: Date.now().toString(),
      title: formData.title,
      description: formData.description,
      type: formData.gameType,
      entryFee: parseFloat(formData.entryFee) || 0,
      prizePool: parseFloat(formData.prizePool) || 0,
      playersJoined: 0,
      maxPlayers: parseInt(formData.maxPlayers) || 10,
      timeRemaining: formData.duration || "30m 00s",
      difficulty: "Medium" as const,
      startTime: formData.startTime,
    };

    try {
      // TODO: Replace with actual backend call
      // await fetch('/api/competitions/create', {
      //   method: 'POST',
      //   headers: { 'Content-Type': 'application/json' },
      //   body: JSON.stringify(newCompetition)
      // });

      onCompetitionCreated(newCompetition);
      
      toast({
        title: "Competition Created!",
        description: `"${formData.title}" has been created successfully.`,
      });

      // Reset form and close modal
      setFormData({
        title: "",
        description: "",
        gameType: "",
        entryFee: "",
        prizePool: "",
        startTime: "",
        duration: "",
        maxPlayers: "",
      });
      setOpen(false);
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to create competition. Please try again.",
        variant: "destructive",
      });
    }
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button className="bg-gradient-to-r from-primary to-secondary hover:from-primary/90 hover:to-secondary/90">
          <Plus className="h-4 w-4 mr-2" />
          Create Competition
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-[600px] max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="text-2xl font-bold bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
            Create New Competition
          </DialogTitle>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid grid-cols-1 gap-4">
            {/* Competition Title */}
            <div className="space-y-2">
              <Label htmlFor="title" className="text-sm font-medium">
                Competition Title *
              </Label>
              <Input
                id="title"
                placeholder="e.g., JavaScript Mastery Quiz"
                value={formData.title}
                onChange={(e) => handleInputChange("title", e.target.value)}
                className="bg-card border-border"
                required
              />
            </div>

            {/* Description */}
            <div className="space-y-2">
              <Label htmlFor="description" className="text-sm font-medium">
                Description
              </Label>
              <Textarea
                id="description"
                placeholder="Brief description of the competition..."
                value={formData.description}
                onChange={(e) => handleInputChange("description", e.target.value)}
                className="bg-card border-border min-h-[80px]"
              />
            </div>

            {/* Game Type */}
            <div className="space-y-2">
              <Label htmlFor="gameType" className="text-sm font-medium">
                Game Type *
              </Label>
              <Select value={formData.gameType} onValueChange={(value) => handleInputChange("gameType", value)}>
                <SelectTrigger className="bg-card border-border">
                  <SelectValue placeholder="Select game type" />
                </SelectTrigger>
                <SelectContent>
                  {gameTypes.map((type) => (
                    <SelectItem key={type.value} value={type.value}>
                      {type.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            {/* Entry Fee and Max Players */}
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="entryFee" className="text-sm font-medium flex items-center gap-1">
                  <DollarSign className="h-3 w-3" />
                  Entry Fee (AVAX)
                </Label>
                <Input
                  id="entryFee"
                  type="number"
                  step="0.1"
                  min="0"
                  placeholder="0.5"
                  value={formData.entryFee}
                  onChange={(e) => handleInputChange("entryFee", e.target.value)}
                  className="bg-card border-border"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="maxPlayers" className="text-sm font-medium">
                  Max Players *
                </Label>
                <Input
                  id="maxPlayers"
                  type="number"
                  min="2"
                  max="100"
                  placeholder="10"
                  value={formData.maxPlayers}
                  onChange={(e) => handleInputChange("maxPlayers", e.target.value)}
                  className="bg-card border-border"
                  required
                />
              </div>
            </div>

            {/* Prize Pool */}
            <div className="space-y-2">
              <Label htmlFor="prizePool" className="text-sm font-medium">
                Prize Pool (AVAX) - Auto-calculated
              </Label>
              <Input
                id="prizePool"
                type="number"
                step="0.01"
                min="0"
                placeholder="Auto-calculated from entry fee"
                value={formData.prizePool}
                onChange={(e) => handleInputChange("prizePool", e.target.value)}
                className="bg-card border-border"
              />
              <p className="text-xs text-muted-foreground">
                Automatically calculated as (Entry Fee × Max Players × 0.95) - 5% platform fee
              </p>
            </div>

            {/* Start Time and Duration */}
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="startTime" className="text-sm font-medium flex items-center gap-1">
                  <Calendar className="h-3 w-3" />
                  Start Time
                </Label>
                <Input
                  id="startTime"
                  type="datetime-local"
                  value={formData.startTime}
                  onChange={(e) => handleInputChange("startTime", e.target.value)}
                  className="bg-card border-border"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="duration" className="text-sm font-medium flex items-center gap-1">
                  <Clock className="h-3 w-3" />
                  Duration
                </Label>
                <Select value={formData.duration} onValueChange={(value) => handleInputChange("duration", value)}>
                  <SelectTrigger className="bg-card border-border">
                    <SelectValue placeholder="Select duration" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="5m 00s">5 minutes</SelectItem>
                    <SelectItem value="10m 00s">10 minutes</SelectItem>
                    <SelectItem value="15m 00s">15 minutes</SelectItem>
                    <SelectItem value="30m 00s">30 minutes</SelectItem>
                    <SelectItem value="60m 00s">1 hour</SelectItem>
                    <SelectItem value="120m 00s">2 hours</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
          </div>

          {/* Form Actions */}
          <div className="flex gap-3 pt-4">
            <Button
              type="button"
              variant="outline"
              onClick={() => setOpen(false)}
              className="flex-1"
            >
              Cancel
            </Button>
            <Button
              type="submit"
              className="flex-1 bg-gradient-to-r from-primary to-secondary hover:from-primary/90 hover:to-secondary/90"
            >
              Create Competition
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
};

export default CreateCompetitionModal;