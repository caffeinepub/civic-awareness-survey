import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { useQueryClient } from "@tanstack/react-query";
import { useQuery } from "@tanstack/react-query";
import { useNavigate } from "@tanstack/react-router";
import {
  AlertCircle,
  BarChart3,
  Inbox,
  LogOut,
  RefreshCw,
  Users,
} from "lucide-react";
import { motion } from "motion/react";
import { useEffect, useState } from "react";
import type { SurveyResponse } from "../backend.d";
import { useActor } from "../hooks/useActor";

function formatDate(ts: bigint): string {
  try {
    const ms = Number(ts / 1_000_000n);
    return new Date(ms).toLocaleString();
  } catch {
    return "—";
  }
}

function getRowKey(r: SurveyResponse, i: number): string {
  return `${r.email}-${r.submittedAt}-${i}`;
}

export default function AdminDashboardPage() {
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const { actor } = useActor();
  const [adminEmail, setAdminEmail] = useState("");

  useEffect(() => {
    const stored = localStorage.getItem("adminEmail");
    if (!stored) {
      navigate({ to: "/admin/login" });
    } else {
      setAdminEmail(stored);
    }
  }, [navigate]);

  const {
    data: responses,
    isLoading,
    isError,
    refetch,
  } = useQuery({
    queryKey: ["responsesWithEmail", adminEmail],
    queryFn: async () => {
      if (!actor || !adminEmail) return [];
      return (actor as any).getResponsesWithEmail(adminEmail) as Promise<
        SurveyResponse[]
      >;
    },
    enabled: !!actor && !!adminEmail,
  });

  const handleLogout = () => {
    localStorage.removeItem("adminEmail");
    queryClient.clear();
    navigate({ to: "/" });
  };

  const stats = {
    total: responses?.length ?? 0,
    cleanYes:
      responses?.filter((r) => r.isNeighborhoodClean === "Yes").length ?? 0,
    civicImportant:
      responses?.filter((r) => r.isCivicSenseImportant === "Yes").length ?? 0,
  };

  return (
    <div className="container mx-auto px-4 md:px-8 py-10 space-y-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="font-display font-bold text-2xl md:text-3xl text-foreground">
            Admin Dashboard
          </h1>
          <p className="text-muted-foreground text-sm mt-1">
            View and manage all community survey responses.
          </p>
        </div>
        <div className="flex gap-2">
          <Button
            variant="outline"
            size="sm"
            onClick={() => refetch()}
            className="border-border hover:border-primary text-foreground"
            data-ocid="admin.refresh.button"
          >
            <RefreshCw className="w-4 h-4 mr-1.5" />
            Refresh
          </Button>
          <Button
            variant="outline"
            size="sm"
            onClick={handleLogout}
            className="border-border hover:border-destructive hover:text-destructive text-foreground"
            data-ocid="admin.logout.button"
          >
            <LogOut className="w-4 h-4 mr-1.5" />
            Logout
          </Button>
        </div>
      </div>

      {/* Stat Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
        {[
          {
            icon: Inbox,
            label: "Total Responses",
            value: stats.total,
            color: "text-primary",
          },
          {
            icon: Users,
            label: "Clean Neighbourhood",
            value: `${stats.cleanYes} / ${stats.total}`,
            color: "text-primary",
          },
          {
            icon: BarChart3,
            label: "Civic Sense Important",
            value: `${stats.civicImportant} / ${stats.total}`,
            color: "text-primary",
          },
        ].map(({ icon: Icon, label, value, color }) => (
          <motion.div
            key={label}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
          >
            <Card className="shadow-xs border-border">
              <CardContent className="flex items-center gap-4 pt-5">
                <div className="w-11 h-11 rounded-lg bg-primary/10 flex items-center justify-center">
                  <Icon className={`w-5 h-5 ${color}`} />
                </div>
                <div>
                  <div className="text-2xl font-bold text-foreground">
                    {isLoading ? "—" : value}
                  </div>
                  <div className="text-xs text-muted-foreground">{label}</div>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>

      {/* Responses Table */}
      <Card
        className="shadow-xs border-border"
        data-ocid="admin.responses.table"
      >
        <CardHeader className="pb-4">
          <CardTitle className="font-display text-xl font-bold text-foreground">
            Survey Responses
          </CardTitle>
          <CardDescription className="text-muted-foreground">
            All submitted community feedback entries.
          </CardDescription>
        </CardHeader>
        <CardContent>
          {isLoading ? (
            <div className="space-y-3" data-ocid="admin.loading_state">
              {[1, 2, 3].map((i) => (
                <Skeleton key={i} className="h-12 w-full rounded-lg" />
              ))}
            </div>
          ) : isError ? (
            <div
              className="flex flex-col items-center justify-center py-16 gap-4 text-muted-foreground"
              data-ocid="admin.error_state"
            >
              <div className="w-14 h-14 rounded-full bg-destructive/10 flex items-center justify-center">
                <AlertCircle className="w-7 h-7 text-destructive" />
              </div>
              <div className="text-center">
                <p className="font-semibold text-foreground">
                  Could not load responses
                </p>
                <p className="text-sm mt-1">
                  There was a problem fetching survey data. Please try again.
                </p>
              </div>
              <Button
                variant="outline"
                size="sm"
                onClick={() => refetch()}
                data-ocid="admin.retry.button"
              >
                <RefreshCw className="w-4 h-4 mr-1.5" />
                Retry
              </Button>
            </div>
          ) : !responses || responses.length === 0 ? (
            <div
              className="flex flex-col items-center justify-center py-16 gap-3 text-muted-foreground"
              data-ocid="admin.responses.empty_state"
            >
              <Inbox className="w-10 h-10" />
              <p className="font-medium">No responses yet.</p>
              <p className="text-sm">
                Survey responses will appear here once submitted.
              </p>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow className="border-border">
                    <TableHead className="text-muted-foreground font-semibold">
                      #
                    </TableHead>
                    <TableHead className="text-muted-foreground font-semibold">
                      Email
                    </TableHead>
                    <TableHead className="text-muted-foreground font-semibold">
                      Neighbourhood Clean
                    </TableHead>
                    <TableHead className="text-muted-foreground font-semibold">
                      Reason
                    </TableHead>
                    <TableHead className="text-muted-foreground font-semibold">
                      Responsible
                    </TableHead>
                    <TableHead className="text-muted-foreground font-semibold">
                      Civic Sense
                    </TableHead>
                    <TableHead className="text-muted-foreground font-semibold">
                      Submitted
                    </TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {responses.map((r, i) => (
                    <TableRow
                      key={getRowKey(r, i)}
                      className="border-border hover:bg-secondary/30"
                      data-ocid={`admin.responses.item.${i + 1}`}
                    >
                      <TableCell className="text-muted-foreground text-sm">
                        {i + 1}
                      </TableCell>
                      <TableCell className="font-medium text-foreground text-sm max-w-[160px] truncate">
                        {r.email}
                      </TableCell>
                      <TableCell>
                        <Badge
                          className={`text-xs rounded-full ${
                            r.isNeighborhoodClean === "Yes"
                              ? "bg-primary/15 text-primary border-primary/30"
                              : "bg-destructive/10 text-destructive border-destructive/30"
                          }`}
                          variant="outline"
                        >
                          {r.isNeighborhoodClean}
                        </Badge>
                      </TableCell>
                      <TableCell className="text-sm text-muted-foreground max-w-[200px] truncate">
                        {r.reasonForCleanliness}
                      </TableCell>
                      <TableCell className="text-sm text-muted-foreground max-w-[160px] truncate">
                        {r.whoIsResponsible}
                      </TableCell>
                      <TableCell>
                        <Badge
                          className={`text-xs rounded-full ${
                            r.isCivicSenseImportant === "Yes"
                              ? "bg-primary/15 text-primary border-primary/30"
                              : r.isCivicSenseImportant === "Maybe"
                                ? "bg-accent text-accent-foreground border-border"
                                : "bg-muted text-muted-foreground border-border"
                          }`}
                          variant="outline"
                        >
                          {r.isCivicSenseImportant}
                        </Badge>
                      </TableCell>
                      <TableCell className="text-xs text-muted-foreground whitespace-nowrap">
                        {formatDate(r.submittedAt)}
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
