import { Header } from "@/components/layout/Header";
import { StatsCard } from "@/components/dashboard/StatsCard";
import { MenuSuggestion } from "@/components/dashboard/MenuSuggestion";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { 
  DollarSign, 
  Calendar, 
  Activity, 
  ShoppingCart, 
  Plus, 
  TrendingUp,
  Clock,
  ChefHat
} from "lucide-react";
import heroImage from "@/assets/hero-food.jpg";

const Index = () => {
  return (
    <div className="min-h-screen bg-gradient-warm">
      <Header />
      
      {/* Hero Section */}
      <section className="relative py-20 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-background/90 to-background/70 z-10" />
        <div 
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: `url(${heroImage})` }}
        />
        <div className="container relative z-20">
          <div className="max-w-2xl">
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-6">
              Không còn phải
              <span className="bg-gradient-primary bg-clip-text text-transparent"> băn khoăn </span>
              hôm nay ăn gì
            </h1>
            <p className="text-lg text-muted-foreground mb-8 max-w-lg">
              Ứng dụng thông minh giúp bạn lập kế hoạch thực đơn, quản lý dinh dưỡng và chi tiêu một cách dễ dàng.
            </p>
            <div className="flex gap-4">
              <Button variant="hero" size="xl">
                <Plus className="mr-2 h-5 w-5" />
                Tạo thực đơn ngay
              </Button>
              <Button variant="outline" size="xl">
                Khám phá tính năng
              </Button>
            </div>
          </div>
        </div>
      </section>

      <main className="container py-8 space-y-8">
        {/* Stats Overview */}
        <section>
          <h2 className="text-2xl font-bold mb-6">Tổng quan hôm nay</h2>
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            <StatsCard
              title="Chi tiêu hôm nay"
              value="125,000₫"
              change="↗️ +15% so với hôm qua"
              icon={DollarSign}
            />
            <StatsCard
              title="Calories tiêu thụ"
              value="1,850"
              change="🏃‍♂️ Còn 350 calo"
              icon={Activity}
              variant="healthy"
            />
            <StatsCard
              title="Bữa ăn đã lên kế hoạch"
              value="3/3"
              change="✅ Hoàn thành kế hoạch"
              icon={Calendar}
              variant="healthy"
            />
            <StatsCard
              title="Món trong danh sách mua"
              value="12"
              change="🛒 Cần mua sắm"
              icon={ShoppingCart}
              variant="warning"
            />
          </div>
        </section>

        {/* Today's Menu */}
        <section>
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-bold">Thực đơn hôm nay</h2>
            <Button variant="outline">
              <Calendar className="mr-2 h-4 w-4" />
              Chỉnh sửa
            </Button>
          </div>
          
          <div className="grid gap-4 md:grid-cols-3">
            <Card className="transition-smooth hover:shadow-medium">
              <CardHeader>
                <CardTitle className="text-lg flex items-center gap-2">
                  ☀️ Bữa sáng
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  <p className="font-medium">Phở bò tái</p>
                  <div className="flex items-center gap-4 text-sm text-muted-foreground">
                    <span className="flex items-center gap-1">
                      <Activity className="h-3 w-3" />
                      450 cal
                    </span>
                    <span className="flex items-center gap-1">
                      <DollarSign className="h-3 w-3" />
                      45,000₫
                    </span>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="transition-smooth hover:shadow-medium">
              <CardHeader>
                <CardTitle className="text-lg flex items-center gap-2">
                  🌞 Bữa trưa
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  <p className="font-medium">Cơm tấm sướn nướng</p>
                  <div className="flex items-center gap-4 text-sm text-muted-foreground">
                    <span className="flex items-center gap-1">
                      <Activity className="h-3 w-3" />
                      680 cal
                    </span>
                    <span className="flex items-center gap-1">
                      <DollarSign className="h-3 w-3" />
                      55,000₫
                    </span>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="transition-smooth hover:shadow-medium">
              <CardHeader>
                <CardTitle className="text-lg flex items-center gap-2">
                  🌙 Bữa tối
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  <p className="font-medium">Canh chua cá + Cơm trắng</p>
                  <div className="flex items-center gap-4 text-sm text-muted-foreground">
                    <span className="flex items-center gap-1">
                      <Activity className="h-3 w-3" />
                      520 cal
                    </span>
                    <span className="flex items-center gap-1">
                      <DollarSign className="h-3 w-3" />
                      25,000₫
                    </span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </section>

        {/* Menu Suggestions */}
        <section>
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-bold">Gợi ý thực đơn cho bạn</h2>
            <Button variant="ghost">
              Xem tất cả
            </Button>
          </div>
          
          <div className="grid gap-6 md:grid-cols-2">
            <MenuSuggestion
              title="Thực đơn tuần cho người bận rộn"
              description="7 ngày với các món ăn nhanh, tiết kiệm thời gian"
              dishes={["Phở gà", "Bánh mì", "Cơm rang", "Mì quảng", "Bún chả"]}
              cookTime="15-30 phút"
              cost="40-60k/bữa"
              serves={2}
              difficulty="Dễ"
            />
            
            <MenuSuggestion
              title="Thực đơn tiệc nhỏ tại gia"
              description="Menu hoàn chỉnh cho 3 bàn tiệc (12-15 người)"
              dishes={["Nem nướng", "Chả cá", "Gỏi cuốn", "Bánh xèo", "Chè ba màu"]}
              cookTime="2-3 giờ"
              cost="150-200k/người"
              serves={15}
              difficulty="Trung bình"
            />
          </div>
        </section>

        {/* Quick Actions */}
        <section className="pb-8">
          <h2 className="text-2xl font-bold mb-6">Thao tác nhanh</h2>
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            <Button variant="outline" className="h-auto py-6 flex-col gap-2">
              <ChefHat className="h-8 w-8 text-primary" />
              <span>Tạo món mới</span>
            </Button>
            <Button variant="outline" className="h-auto py-6 flex-col gap-2">
              <Calendar className="h-8 w-8 text-primary" />
              <span>Lập thực đơn tuần</span>
            </Button>
            <Button variant="outline" className="h-auto py-6 flex-col gap-2">
              <ShoppingCart className="h-8 w-8 text-primary" />
              <span>Danh sách mua sắm</span>
            </Button>
            <Button variant="outline" className="h-auto py-6 flex-col gap-2">
              <TrendingUp className="h-8 w-8 text-primary" />
              <span>Báo cáo chi tiêu</span>
            </Button>
          </div>
        </section>
      </main>
    </div>
  );
};

export default Index;