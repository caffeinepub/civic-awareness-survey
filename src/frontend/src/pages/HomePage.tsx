import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Skeleton } from "@/components/ui/skeleton";
import { Textarea } from "@/components/ui/textarea";
import { Link } from "@tanstack/react-router";
import {
  BarChart3,
  CheckCircle2,
  Loader2,
  ShieldCheck,
  Users,
} from "lucide-react";
import { motion } from "motion/react";
import { useState } from "react";
import { toast } from "sonner";
import { useResponseCount, useSubmitResponse } from "../hooks/useQueries";

export default function HomePage() {
  const [form, setForm] = useState({
    email: "",
    isNeighborhoodClean: "",
    reasonForCleanliness: "",
    whoIsResponsible: "",
    isCivicSenseImportant: "",
  });
  const [submitted, setSubmitted] = useState(false);
  const { mutate, isPending } = useSubmitResponse();
  const { data: responseCount, isLoading: isCountLoading } = useResponseCount();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (
      !form.email ||
      !form.isNeighborhoodClean ||
      !form.reasonForCleanliness ||
      !form.whoIsResponsible ||
      !form.isCivicSenseImportant
    ) {
      toast.error("Please answer all questions before submitting.");
      return;
    }
    mutate(form, {
      onSuccess: () => {
        setSubmitted(true);
        toast.success("Thank you! Your response has been recorded.");
      },
      onError: () => {
        toast.error("Submission failed. Please try again.");
      },
    });
  };

  return (
    <>
      {/* Hero Section */}
      <section
        className="relative min-h-[420px] flex items-center overflow-hidden"
        style={{
          backgroundImage:
            "url('/assets/generated/hero-neighborhood.dim_1400x600.jpg')",
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        {/* Overlay */}
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(120deg, oklch(0.88 0.07 168 / 0.88) 0%, oklch(0.96 0.03 168 / 0.75) 60%, oklch(0.99 0.01 168 / 0.6) 100%)",
          }}
        />
        <div className="relative container mx-auto px-4 md:px-8 py-20">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="max-w-2xl"
          >
            <h1 className="font-display font-bold text-4xl md:text-5xl lg:text-6xl text-foreground leading-tight mb-5">
              Shape Your Neighborhood's Future
            </h1>
            <p className="text-lg md:text-xl text-foreground/80 leading-relaxed mb-8 max-w-xl">
              Help us understand civic conditions in your community. Your
              answers drive real change — one neighborhood at a time.
            </p>
            <a href="#survey">
              <Button className="rounded-full bg-primary text-primary-foreground hover:bg-primary/90 font-semibold px-8 py-3 text-base shadow-card">
                Share Your Feedback
              </Button>
            </a>
          </motion.div>
        </div>
      </section>

      {/* About / Stats */}
      <section id="about" className="bg-secondary/50 border-b border-border">
        <div className="container mx-auto px-4 md:px-8 py-12">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            {[
              { icon: Users, label: "Community Voices", value: "1,240+" },
              {
                icon: BarChart3,
                label: "Responses Collected",
                value: "40+",
              },
              { icon: ShieldCheck, label: "Issues Flagged", value: "420+" },
            ].map(({ icon: Icon, label, value }) => (
              <motion.div
                key={label}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4 }}
                className="flex items-center gap-4 bg-card rounded-xl p-5 shadow-xs border border-border"
              >
                <div className="w-11 h-11 rounded-lg bg-primary/10 flex items-center justify-center">
                  <Icon className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <div className="text-2xl font-bold text-foreground">
                    {value}
                  </div>
                  <div className="text-sm text-muted-foreground">{label}</div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Main content: form + sidebar */}
      <section id="survey" className="container mx-auto px-4 md:px-8 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
          {/* Survey Form Card */}
          <motion.div
            className="lg:col-span-2"
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <Card className="shadow-card border-border" data-ocid="survey.card">
              <CardHeader className="pb-4">
                <CardTitle className="font-display text-2xl font-bold text-foreground">
                  Community Feedback Survey
                </CardTitle>
                <CardDescription className="text-muted-foreground">
                  Share your honest views. All responses are anonymous and help
                  improve civic policy.
                </CardDescription>

                {/* Response Counter */}
                <div className="pt-2" data-ocid="survey.response_count.panel">
                  {isCountLoading ? (
                    <Skeleton
                      className="h-7 w-48 rounded-full"
                      data-ocid="survey.response_count.loading_state"
                    />
                  ) : (
                    <motion.div
                      initial={{ opacity: 0, scale: 0.95 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ duration: 0.4 }}
                    >
                      <Badge
                        variant="secondary"
                        className="gap-1.5 py-1 px-3 text-sm font-medium bg-primary/10 text-primary border border-primary/20 rounded-full"
                      >
                        <Users className="w-3.5 h-3.5" />
                        {responseCount !== undefined && responseCount > 0
                          ? `${responseCount} ${responseCount === 1 ? "person has" : "people have"} already responded`
                          : "Be the first to respond!"}
                      </Badge>
                    </motion.div>
                  )}
                </div>
              </CardHeader>
              <CardContent>
                {submitted ? (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="flex flex-col items-center justify-center py-12 gap-4"
                    data-ocid="survey.success_state"
                  >
                    <CheckCircle2 className="w-16 h-16 text-primary" />
                    <h2 className="text-xl font-bold text-foreground">
                      Thank You!
                    </h2>
                    <p className="text-muted-foreground text-center max-w-sm">
                      Your response has been recorded. Together we can build
                      cleaner, safer neighborhoods.
                    </p>
                    <Button
                      variant="outline"
                      className="mt-2 rounded-full border-primary text-primary hover:bg-primary/10"
                      onClick={() => {
                        setSubmitted(false);
                        setForm({
                          email: "",
                          isNeighborhoodClean: "",
                          reasonForCleanliness: "",
                          whoIsResponsible: "",
                          isCivicSenseImportant: "",
                        });
                      }}
                    >
                      Submit Another Response
                    </Button>
                  </motion.div>
                ) : (
                  <form
                    onSubmit={handleSubmit}
                    className="space-y-7"
                    noValidate
                  >
                    {/* Q1 Email */}
                    <div className="space-y-2">
                      <Label
                        htmlFor="email"
                        className="text-xs font-semibold uppercase tracking-widest text-primary"
                      >
                        Question 1
                      </Label>
                      <p className="font-semibold text-foreground">
                        What is your email?
                      </p>
                      <Input
                        id="email"
                        type="email"
                        placeholder="you@example.com"
                        value={form.email}
                        onChange={(e) =>
                          setForm((p) => ({ ...p, email: e.target.value }))
                        }
                        className="border-border focus-visible:ring-primary"
                        data-ocid="survey.email.input"
                      />
                    </div>

                    {/* Q2 Is neighbourhood clean */}
                    <div className="space-y-2">
                      <Label className="text-xs font-semibold uppercase tracking-widest text-primary">
                        Question 2
                      </Label>
                      <p className="font-semibold text-foreground">
                        Is your neighbourhood clean?
                      </p>
                      <RadioGroup
                        value={form.isNeighborhoodClean}
                        onValueChange={(v) =>
                          setForm((p) => ({ ...p, isNeighborhoodClean: v }))
                        }
                        className="flex gap-6 mt-1"
                        data-ocid="survey.neighborhood_clean.radio"
                      >
                        <div className="flex items-center gap-2">
                          <RadioGroupItem
                            value="Yes"
                            id="clean-yes"
                            className="border-primary text-primary"
                          />
                          <Label
                            htmlFor="clean-yes"
                            className="cursor-pointer font-medium"
                          >
                            Yes
                          </Label>
                        </div>
                        <div className="flex items-center gap-2">
                          <RadioGroupItem
                            value="No"
                            id="clean-no"
                            className="border-primary text-primary"
                          />
                          <Label
                            htmlFor="clean-no"
                            className="cursor-pointer font-medium"
                          >
                            No
                          </Label>
                        </div>
                      </RadioGroup>
                    </div>

                    {/* Q3 Reason */}
                    <div className="space-y-2">
                      <Label
                        htmlFor="reason"
                        className="text-xs font-semibold uppercase tracking-widest text-primary"
                      >
                        Question 3
                      </Label>
                      <p className="font-semibold text-foreground">
                        What do you think is the reason for this?
                      </p>
                      <Textarea
                        id="reason"
                        placeholder="Share your thoughts..."
                        value={form.reasonForCleanliness}
                        onChange={(e) =>
                          setForm((p) => ({
                            ...p,
                            reasonForCleanliness: e.target.value,
                          }))
                        }
                        className="border-border focus-visible:ring-primary min-h-[90px] resize-none"
                        data-ocid="survey.reason.textarea"
                      />
                    </div>

                    {/* Q4 Who responsible */}
                    <div className="space-y-2">
                      <Label
                        htmlFor="responsible"
                        className="text-xs font-semibold uppercase tracking-widest text-primary"
                      >
                        Question 4
                      </Label>
                      <p className="font-semibold text-foreground">
                        Who is responsible for this?
                      </p>
                      <Input
                        id="responsible"
                        placeholder="e.g. Local government, residents, corporations..."
                        value={form.whoIsResponsible}
                        onChange={(e) =>
                          setForm((p) => ({
                            ...p,
                            whoIsResponsible: e.target.value,
                          }))
                        }
                        className="border-border focus-visible:ring-primary"
                        data-ocid="survey.responsible.input"
                      />
                    </div>

                    {/* Q5 Civic sense */}
                    <div className="space-y-2">
                      <Label className="text-xs font-semibold uppercase tracking-widest text-primary">
                        Question 5
                      </Label>
                      <p className="font-semibold text-foreground">
                        Do you think civic sense is important?
                      </p>
                      <RadioGroup
                        value={form.isCivicSenseImportant}
                        onValueChange={(v) =>
                          setForm((p) => ({ ...p, isCivicSenseImportant: v }))
                        }
                        className="flex gap-6 mt-1"
                        data-ocid="survey.civic_sense.radio"
                      >
                        {["Yes", "No", "Maybe"].map((opt) => (
                          <div key={opt} className="flex items-center gap-2">
                            <RadioGroupItem
                              value={opt}
                              id={`civic-${opt}`}
                              className="border-primary text-primary"
                            />
                            <Label
                              htmlFor={`civic-${opt}`}
                              className="cursor-pointer font-medium"
                            >
                              {opt}
                            </Label>
                          </div>
                        ))}
                      </RadioGroup>
                    </div>

                    {/* Submit */}
                    <Button
                      type="submit"
                      disabled={isPending}
                      className="w-full rounded-lg bg-primary text-primary-foreground hover:bg-primary/90 font-semibold py-3 text-base shadow-xs"
                      data-ocid="survey.submit_button"
                    >
                      {isPending ? (
                        <>
                          <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                          Submitting...
                        </>
                      ) : (
                        "Submit Your Response"
                      )}
                    </Button>
                  </form>
                )}
              </CardContent>
            </Card>
          </motion.div>

          {/* Sidebar */}
          <aside className="space-y-5">
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.1 }}
            >
              <Card className="shadow-xs border-border">
                <CardHeader className="pb-3">
                  <CardTitle className="text-base font-bold text-foreground flex items-center gap-2">
                    <Users className="w-4 h-4 text-primary" />
                    Community Highlights
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-3 text-sm">
                  <div className="flex items-start gap-2">
                    <span className="mt-1 w-2 h-2 rounded-full bg-primary flex-shrink-0" />
                    <p className="text-muted-foreground">
                      78% of respondents say their locality needs better waste
                      management.
                    </p>
                  </div>
                  <div className="flex items-start gap-2">
                    <span className="mt-1 w-2 h-2 rounded-full bg-primary flex-shrink-0" />
                    <p className="text-muted-foreground">
                      93% believe civic education should be taught in schools.
                    </p>
                  </div>
                  <div className="flex items-start gap-2">
                    <span className="mt-1 w-2 h-2 rounded-full bg-primary flex-shrink-0" />
                    <p className="text-muted-foreground">
                      Local governance cited as the top responsible party by 60%
                      of participants.
                    </p>
                  </div>
                </CardContent>
              </Card>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.2 }}
            >
              <Card className="shadow-xs border-border bg-primary/5">
                <CardHeader className="pb-3">
                  <CardTitle className="text-base font-bold text-foreground flex items-center gap-2">
                    <ShieldCheck className="w-4 h-4 text-primary" />
                    Admin Portal Access
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  <p className="text-sm text-muted-foreground">
                    Authorized administrators can view all survey submissions
                    and analyze community trends.
                  </p>
                  <Link
                    to="/admin/login"
                    data-ocid="sidebar.admin_login.button"
                  >
                    <Button
                      variant="outline"
                      className="w-full rounded-lg border-primary text-primary hover:bg-primary hover:text-primary-foreground transition-colors"
                    >
                      Go to Admin Dashboard
                    </Button>
                  </Link>
                </CardContent>
              </Card>
            </motion.div>
          </aside>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="bg-secondary/30 border-t border-border">
        <div className="container mx-auto px-4 md:px-8 py-10 text-center">
          <h2 className="font-display font-bold text-2xl text-foreground mb-2">
            Get In Touch
          </h2>
          <p className="text-muted-foreground max-w-md mx-auto text-sm">
            Have questions or suggestions? Reach out to the CivicPulse team at{" "}
            <a
              href="mailto:hello@civicpulse.org"
              className="text-primary hover:underline"
            >
              hello@civicpulse.org
            </a>
          </p>
        </div>
      </section>
    </>
  );
}
