import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Slider } from "@/components/ui/slider";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";
import { useState } from "react";
import { motion } from "framer-motion";
import { AlertTriangle, CheckCircle2, RefreshCw } from "lucide-react";

export default function Scenarios() {
  const [tariff, setTariff] = useState([1.5]);
  const [nrw, setNrw] = useState([35]);
  const [investment, setInvestment] = useState([10]);
  const [droughtMode, setDroughtMode] = useState(false);

  // Simple simulation logic
  const revenue = (tariff[0] * 1000 * (1 - nrw[0] / 100)).toFixed(1);
  const cost = (800 + investment[0] * 50 + (droughtMode ? 200 : 0)).toFixed(1);
  const sustainability = Math.min(100, Math.max(0, 50 + (investment[0] * 2) - (nrw[0] / 2) - (droughtMode ? 20 : 0)));
  const publicAcceptance = Math.min(100, Math.max(0, 80 - (tariff[0] * 10) + (investment[0] / 2) - (droughtMode ? 15 : 0)));

  return (
    <div className="container py-12">
      <div className="max-w-4xl mx-auto">
        <div className="mb-12 text-center">
          <h1 className="font-display font-bold text-4xl md:text-5xl text-primary mb-4">Strategic Scenario Planner</h1>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Adjust key variables to see how strategic decisions impact financial sustainability, operational efficiency, and public trust.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Controls Panel */}
          <div className="lg:col-span-7 space-y-6">
            <Card className="border-border shadow-sm rounded-none">
              <CardHeader className="bg-muted/30 border-b border-border">
                <CardTitle className="font-display text-xl text-primary">Decision Variables</CardTitle>
                <CardDescription>Adjust policy levers</CardDescription>
              </CardHeader>
              <CardContent className="space-y-8 pt-8">
                {/* Tariff Slider */}
                <div className="space-y-4">
                  <div className="flex justify-between items-center">
                    <Label className="text-base font-medium">Average Tariff ($/m³)</Label>
                    <span className="font-mono font-bold text-primary bg-primary/10 px-2 py-1">${tariff[0].toFixed(2)}</span>
                  </div>
                  <Slider 
                    value={tariff} 
                    onValueChange={setTariff} 
                    min={0.5} 
                    max={5.0} 
                    step={0.1} 
                    className="py-2"
                  />
                  <p className="text-xs text-muted-foreground">Higher tariffs increase revenue but may reduce public acceptance.</p>
                </div>

                {/* NRW Slider */}
                <div className="space-y-4">
                  <div className="flex justify-between items-center">
                    <Label className="text-base font-medium">Non-Revenue Water Target (%)</Label>
                    <span className="font-mono font-bold text-primary bg-primary/10 px-2 py-1">{nrw[0]}%</span>
                  </div>
                  <Slider 
                    value={nrw} 
                    onValueChange={setNrw} 
                    min={5} 
                    max={60} 
                    step={1} 
                    className="py-2"
                  />
                  <p className="text-xs text-muted-foreground">Reducing NRW requires investment but improves efficiency.</p>
                </div>

                {/* Investment Slider */}
                <div className="space-y-4">
                  <div className="flex justify-between items-center">
                    <Label className="text-base font-medium">CAPEX Investment ($M/year)</Label>
                    <span className="font-mono font-bold text-primary bg-primary/10 px-2 py-1">${investment[0]}M</span>
                  </div>
                  <Slider 
                    value={investment} 
                    onValueChange={setInvestment} 
                    min={0} 
                    max={50} 
                    step={1} 
                    className="py-2"
                  />
                  <p className="text-xs text-muted-foreground">Infrastructure renewal ensures long-term sustainability.</p>
                </div>

                {/* Drought Toggle */}
                <div className="flex items-center justify-between pt-4 border-t border-border">
                  <div className="space-y-1">
                    <Label className="text-base font-medium">Drought Conditions</Label>
                    <p className="text-xs text-muted-foreground">Simulate water scarcity scenario</p>
                  </div>
                  <Switch checked={droughtMode} onCheckedChange={setDroughtMode} />
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Results Panel */}
          <div className="lg:col-span-5 space-y-6">
            <Card className="border-border shadow-md rounded-none bg-primary text-primary-foreground h-full relative overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-b from-transparent to-black/20 pointer-events-none" />
              
              <CardHeader className="border-b border-white/10">
                <CardTitle className="font-display text-xl text-white">Projected Outcomes</CardTitle>
              </CardHeader>
              <CardContent className="pt-8 space-y-8 relative z-10">
                {/* Financial Health */}
                <div className="space-y-2">
                  <div className="flex justify-between text-sm font-medium text-white/80">
                    <span>Financial Balance</span>
                    <span>{Number(revenue) > Number(cost) ? "Surplus" : "Deficit"}</span>
                  </div>
                  <div className="flex items-end gap-2">
                    <span className="text-4xl font-display font-bold text-white">
                      ${(Number(revenue) - Number(cost)).toFixed(1)}M
                    </span>
                    <span className="text-sm text-white/60 mb-1">/ year</span>
                  </div>
                  <div className="w-full bg-black/30 h-2 rounded-full overflow-hidden">
                    <motion.div 
                      className={`h-full ${Number(revenue) > Number(cost) ? "bg-secondary" : "bg-destructive"}`}
                      initial={{ width: 0 }}
                      animate={{ width: `${Math.min(100, Math.abs(Number(revenue) - Number(cost)) / 5)}%` }}
                    />
                  </div>
                </div>

                {/* Sustainability Score */}
                <div className="space-y-2">
                  <div className="flex justify-between text-sm font-medium text-white/80">
                    <span>Sustainability Index</span>
                    <span>{sustainability.toFixed(0)}/100</span>
                  </div>
                  <div className="w-full bg-black/30 h-4 rounded-full overflow-hidden">
                    <motion.div 
                      className="h-full bg-gradient-to-r from-destructive via-yellow-400 to-green-500"
                      animate={{ width: `${sustainability}%` }}
                    />
                  </div>
                </div>

                {/* Public Acceptance */}
                <div className="space-y-2">
                  <div className="flex justify-between text-sm font-medium text-white/80">
                    <span>Public Acceptance</span>
                    <span>{publicAcceptance.toFixed(0)}%</span>
                  </div>
                  <div className="w-full bg-black/30 h-4 rounded-full overflow-hidden">
                    <motion.div 
                      className="h-full bg-secondary"
                      animate={{ width: `${publicAcceptance}%` }}
                    />
                  </div>
                </div>

                {/* Status Message */}
                <div className={`p-4 rounded border ${sustainability > 70 && Number(revenue) > Number(cost) ? "bg-green-500/20 border-green-500/50" : "bg-destructive/20 border-destructive/50"} flex items-start gap-3`}>
                  {sustainability > 70 && Number(revenue) > Number(cost) ? (
                    <CheckCircle2 className="h-5 w-5 text-green-400 shrink-0 mt-0.5" />
                  ) : (
                    <AlertTriangle className="h-5 w-5 text-destructive-foreground shrink-0 mt-0.5" />
                  )}
                  <p className="text-sm leading-tight">
                    {sustainability > 70 && Number(revenue) > Number(cost) 
                      ? "Strategy is sustainable and financially viable. Good leadership!" 
                      : "Warning: Current strategy faces significant risks. Adjust variables to improve resilience."}
                  </p>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
