import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Heart, DollarSign, CreditCard, ShieldCheck, ArrowRight } from "lucide-react";
import ScrollReveal from "@/components/ScrollReveal";

const givingOptions = [
  { id: "tithe", label: "Tithe", description: "10% of your income as unto the Lord" },
  { id: "offering", label: "Offering", description: "Free-will offering for God's work" },
  { id: "missions", label: "Missions", description: "Support global missionary work" },
  { id: "building", label: "Building Fund", description: "Help expand our facilities" },
  { id: "welfare", label: "Welfare", description: "Support those in need" },
];

const presetAmounts = [25, 50, 100, 250, 500, 1000];

const Give = () => {
  const [selectedType, setSelectedType] = useState("tithe");
  const [selectedAmount, setSelectedAmount] = useState<number | null>(100);
  const [customAmount, setCustomAmount] = useState("");
  const [currency, setCurrency] = useState("USD");

  const handleAmountSelect = (amount: number) => {
    setSelectedAmount(amount);
    setCustomAmount("");
  };

  const handleCustomAmount = (value: string) => {
    setCustomAmount(value);
    setSelectedAmount(null);
  };

  const displayAmount = selectedAmount || (customAmount ? Number(customAmount) : 0);

  return (
    <div>
      {/* Hero */}
      <section className="relative pt-52 pb-20 gradient-warm overflow-hidden">
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDAiIGhlaWdodD0iNDAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGNpcmNsZSBjeD0iMjAiIGN5PSIyMCIgcj0iMSIgZmlsbD0icmdiYSgyNTUsMjU1LDI1NSwwLjA1KSIvPjwvc3ZnPg==')] opacity-50" />
        <div className="relative container-church mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="w-20 h-20 rounded-full bg-accent-foreground/10 flex items-center justify-center mx-auto mb-6">
            <Heart className="h-10 w-10 text-accent-foreground" />
          </div>
          <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold text-accent-foreground mb-6">
            Give Generously
          </h1>
          <p className="text-accent-foreground/80 text-lg max-w-2xl mx-auto">
            "Each of you should give what you have decided in your heart to give, not reluctantly or
            under compulsion, for God loves a cheerful giver." — 2 Corinthians 9:7
          </p>
        </div>
      </section>

      {/* Giving Form */}
      <section className="section-padding bg-background">
        <div className="container-church mx-auto max-w-4xl">
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-12">
            {/* Form */}
            <div className="lg:col-span-3">
              <ScrollReveal>
                <div className="bg-card rounded-3xl p-8 sm:p-10 shadow-lg border border-border/50">
                  {/* Giving Type */}
                  <div className="mb-8">
                    <h3 className="font-display text-lg font-bold text-foreground mb-4">
                      Select Giving Type
                    </h3>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      {givingOptions.map((option) => (
                        <button
                          key={option.id}
                          onClick={() => setSelectedType(option.id)}
                          className={`p-4 rounded-2xl text-left transition-all duration-300 border-2 ${
                            selectedType === option.id
                              ? "border-primary bg-primary/5"
                              : "border-border hover:border-primary/30"
                          }`}
                        >
                          <p className={`font-semibold text-sm ${selectedType === option.id ? "text-primary" : "text-foreground"}`}>
                            {option.label}
                          </p>
                          <p className="text-xs text-muted-foreground mt-1">{option.description}</p>
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Currency */}
                  <div className="mb-8">
                    <h3 className="font-display text-lg font-bold text-foreground mb-4">Currency</h3>
                    <div className="flex gap-3">
                      {["USD", "NGN", "GBP", "EUR"].map((curr) => (
                        <button
                          key={curr}
                          onClick={() => setCurrency(curr)}
                          className={`px-5 py-2.5 rounded-full text-sm font-medium transition-all duration-300 ${
                            currency === curr
                              ? "bg-primary text-primary-foreground"
                              : "bg-muted text-muted-foreground hover:bg-primary/10"
                          }`}
                        >
                          {curr}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Amount */}
                  <div className="mb-8">
                    <h3 className="font-display text-lg font-bold text-foreground mb-4">
                      Select Amount
                    </h3>
                    <div className="grid grid-cols-3 gap-3 mb-4">
                      {presetAmounts.map((amount) => (
                        <button
                          key={amount}
                          onClick={() => handleAmountSelect(amount)}
                          className={`py-4 rounded-2xl font-semibold text-lg transition-all duration-300 border-2 ${
                            selectedAmount === amount
                              ? "border-primary bg-primary text-primary-foreground shadow-lg"
                              : "border-border text-foreground hover:border-primary/30 hover:bg-primary/5"
                          }`}
                        >
                          {currency === "NGN" ? "₦" : currency === "GBP" ? "£" : currency === "EUR" ? "€" : "$"}
                          {amount.toLocaleString()}
                        </button>
                      ))}
                    </div>
                    <div className="relative">
                      <DollarSign className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                      <input
                        type="number"
                        placeholder="Enter custom amount"
                        value={customAmount}
                        onChange={(e) => handleCustomAmount(e.target.value)}
                        className="w-full pl-12 pr-4 py-4 rounded-2xl border-2 border-border bg-background text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary transition-all"
                      />
                    </div>
                  </div>

                  {/* Submit */}
                  <Button
                    className="w-full bg-accent text-accent-foreground hover:bg-accent/90 py-6 text-lg rounded-2xl font-semibold shadow-xl transition-all duration-300 hover:scale-[1.02]"
                    disabled={!displayAmount}
                  >
                    <CreditCard className="mr-2 h-5 w-5" />
                    Give {currency === "NGN" ? "₦" : currency === "GBP" ? "£" : currency === "EUR" ? "€" : "$"}
                    {displayAmount.toLocaleString()} {currency}
                    <ArrowRight className="ml-2 h-5 w-5" />
                  </Button>

                  <div className="flex items-center justify-center gap-2 mt-6 text-sm text-muted-foreground">
                    <ShieldCheck className="h-4 w-4 text-church-green" />
                    <span>Secure, encrypted payment powered by Stripe</span>
                  </div>
                </div>
              </ScrollReveal>
            </div>

            {/* Sidebar */}
            <div className="lg:col-span-2">
              <ScrollReveal delay={200}>
                <div className="space-y-8">
                  <div className="bg-muted rounded-3xl p-8">
                    <h3 className="font-display text-xl font-bold text-foreground mb-4">
                      Why Give?
                    </h3>
                    <ul className="space-y-4 text-muted-foreground text-sm">
                      <li className="flex items-start gap-3">
                        <Heart className="h-5 w-5 text-accent shrink-0 mt-0.5" />
                        <span>Support the spread of the Gospel across nations</span>
                      </li>
                      <li className="flex items-start gap-3">
                        <Heart className="h-5 w-5 text-accent shrink-0 mt-0.5" />
                        <span>Fund community outreach and welfare programs</span>
                      </li>
                      <li className="flex items-start gap-3">
                        <Heart className="h-5 w-5 text-accent shrink-0 mt-0.5" />
                        <span>Maintain and expand church facilities</span>
                      </li>
                      <li className="flex items-start gap-3">
                        <Heart className="h-5 w-5 text-accent shrink-0 mt-0.5" />
                        <span>Support ministers and missionaries worldwide</span>
                      </li>
                    </ul>
                  </div>

                  <div className="bg-secondary text-secondary-foreground rounded-3xl p-8">
                    <h3 className="font-display text-xl font-bold mb-4">
                      Other Ways to Give
                    </h3>
                    <div className="space-y-4 text-sm">
                      <div>
                        <p className="font-semibold mb-1">Bank Transfer</p>
                        <p className="text-secondary-foreground/70">Contact the church office for account details</p>
                      </div>
                      <div>
                        <p className="font-semibold mb-1">In-Person</p>
                        <p className="text-secondary-foreground/70">During any of our church services</p>
                      </div>
                      <div>
                        <p className="font-semibold mb-1">Mobile Money</p>
                        <p className="text-secondary-foreground/70">Available for select regions</p>
                      </div>
                    </div>
                  </div>
                </div>
              </ScrollReveal>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Give;
