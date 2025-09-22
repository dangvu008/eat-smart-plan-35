import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Clock, DollarSign, Users, RefreshCw } from "lucide-react";

interface MenuSuggestionProps {
  title: string;
  description: string;
  dishes: string[];
  cookTime: string;
  cost: string;
  serves: number;
  difficulty: "Dễ" | "Trung bình" | "Khó";
}

export const MenuSuggestion = ({
  title,
  description,
  dishes,
  cookTime,
  cost,
  serves,
  difficulty
}: MenuSuggestionProps) => {
  const getDifficultyColor = (diff: string) => {
    switch (diff) {
      case "Dễ":
        return "bg-accent/20 text-accent-foreground";
      case "Trung bình":
        return "bg-primary/20 text-primary-foreground";
      case "Khó":
        return "bg-destructive/20 text-destructive-foreground";
      default:
        return "bg-muted";
    }
  };

  return (
    <Card className="transition-smooth hover:shadow-medium bg-gradient-warm">
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle className="text-lg">{title}</CardTitle>
          <Button variant="ghost" size="icon">
            <RefreshCw className="h-4 w-4" />
          </Button>
        </div>
        <p className="text-sm text-muted-foreground">{description}</p>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          <div className="grid gap-2">
            <h4 className="font-medium text-sm">Món ăn:</h4>
            <div className="flex flex-wrap gap-2">
              {dishes.map((dish, index) => (
                <Badge key={index} variant="secondary" className="text-xs">
                  {dish}
                </Badge>
              ))}
            </div>
          </div>
          
          <div className="flex items-center justify-between text-sm">
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-1 text-muted-foreground">
                <Clock className="h-4 w-4" />
                <span>{cookTime}</span>
              </div>
              <div className="flex items-center gap-1 text-muted-foreground">
                <DollarSign className="h-4 w-4" />
                <span>{cost}</span>
              </div>
              <div className="flex items-center gap-1 text-muted-foreground">
                <Users className="h-4 w-4" />
                <span>{serves} người</span>
              </div>
            </div>
            <Badge className={getDifficultyColor(difficulty)}>
              {difficulty}
            </Badge>
          </div>
          
          <div className="flex gap-2">
            <Button variant="hero" size="sm" className="flex-1">
              Chọn thực đơn này
            </Button>
            <Button variant="outline" size="sm">
              Xem chi tiết
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};