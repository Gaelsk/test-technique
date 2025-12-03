import { StatsCard } from "@/components/dashboard/StatsCard";
import { SalesChart } from "@/components/dashboard/SalesChart";
import { UpcomingEvents } from "@/components/dashboard/UpcomingEvents";
import { TopProducts } from "@/components/dashboard/TopProducts";
import { NotificationsList } from "@/components/dashboard/NotificationsList";
import { NotificationCenter } from "@/components/notifications/NotificationCenter";
import { subDays, format } from "date-fns";

// This would normally fetch from an API
async function getDashboardData() {
  // Simulate API call - in real app, this would fetch from your backend
  const now = new Date();

  // Generate sample sales data for last 30 days
  const salesData = Array.from({ length: 30 }, (_, i) => {
    const date = subDays(now, 29 - i);
    return {
      date: date.toISOString(),
      sales: Math.floor(Math.random() * 5000) + 1000,
      orders: Math.floor(Math.random() * 50) + 10,
    };
  });

  // Sample stats
  const stats = {
    totalSales: 125000,
    totalEvents: 12,
    productsSold: 345,
    totalRevenue: 98750,
  };

  // Sample events
  const events = [
    {
      id: "1",
      title: "Vente Flash - Mode Été",
      startTime: new Date(now.getTime() + 2 * 24 * 60 * 60 * 1000),
      status: "scheduled" as const,
      viewerCount: 0,
    },
    {
      id: "2",
      title: "Lancement Produits Tech",
      startTime: new Date(now.getTime() + 5 * 24 * 60 * 60 * 1000),
      status: "scheduled" as const,
      viewerCount: 0,
    },
    {
      id: "3",
      title: "Vente Flash - Électronique",
      startTime: new Date(now.getTime() - 1 * 24 * 60 * 60 * 1000),
      status: "live" as const,
      viewerCount: 245,
    },
  ];

  // Sample products
  const products = [
    {
      id: "1",
      name: "Smartphone Pro Max",
      sales: 125,
      revenue: 93750,
    },
    {
      id: "2",
      name: "Écouteurs sans fil",
      sales: 89,
      revenue: 8001,
    },
    {
      id: "3",
      name: "Montre connectée",
      sales: 67,
      revenue: 10050,
    },
    {
      id: "4",
      name: 'Tablette 10"',
      sales: 45,
      revenue: 11250,
    },
  ];

  // Sample notifications
  const notifications = [
    {
      id: "1",
      title: "Nouvelle commande reçue",
      message: "La commande #12345 a été passée",
      type: "success" as const,
      timestamp: new Date(now.getTime() - 30 * 60 * 1000),
      read: false,
    },
    {
      id: "2",
      title: "Alerte stock faible",
      message: 'Le produit "Smartphone Pro Max" est en rupture de stock',
      type: "warning" as const,
      timestamp: new Date(now.getTime() - 2 * 60 * 60 * 1000),
      read: false,
    },
    {
      id: "3",
      title: "Événement bientôt",
      message: "La vente flash - Mode Été commence dans 2 jours",
      type: "info" as const,
      timestamp: new Date(now.getTime() - 5 * 60 * 60 * 1000),
      read: true,
    },
  ];

  return {
    stats,
    salesData,
    events,
    products,
    notifications,
  };
}

export default async function SellerDashboardPage() {
  const { stats, salesData, events, products, notifications } =
    await getDashboardData();

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 p-4 md:p-8">
      <div className="max-w-7xl mx-auto">
        <div className="mb-8 flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 dark:text-gray-100">
              Tableau de bord vendeur
            </h1>
            <p className="text-gray-600 dark:text-gray-400 mt-2">
              Vue d'ensemble de vos ventes, événements et performances
            </p>
          </div>
          <NotificationCenter userId={102} />
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <StatsCard
            title="Ventes totales"
            value={`€${stats.totalSales.toLocaleString()}`}
            icon={<span className="text-2xl">💰</span>}
            trend={{ value: 12.5, isPositive: true }}
          />
          <StatsCard
            title="Événements en direct"
            value={stats.totalEvents}
            icon={<span className="text-2xl">📅</span>}
            trend={{ value: 8.3, isPositive: true }}
          />
          <StatsCard
            title="Produits vendus"
            value={stats.productsSold}
            icon={<span className="text-2xl">📦</span>}
            trend={{ value: 15.2, isPositive: true }}
          />
          <StatsCard
            title="Revenus totaux"
            value={`€${stats.totalRevenue.toLocaleString()}`}
            icon={<span className="text-2xl">💵</span>}
            trend={{ value: 9.7, isPositive: true }}
          />
        </div>

        {/* Charts and Data Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
          <SalesChart data={salesData} />
          <UpcomingEvents events={events} />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <TopProducts products={products} />
          <NotificationsList notifications={notifications} />
        </div>
      </div>
    </div>
  );
}
