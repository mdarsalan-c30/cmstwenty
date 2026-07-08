"use client"

import { useState } from "react"
import { Factory, Scale } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
  SheetFooter,
  SheetClose,
} from "@/components/ui/sheet"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"

export default function SpokePage() {
  const [isSheetOpen, setIsSheetOpen] = useState(false)
  const [inputWeight, setInputWeight] = useState(0)
  const [outputWeight, setOutputWeight] = useState(0)

  // Mock Data for Job Cards
  const jobs = [
    { id: "JC-SPK-2026-041", operation: "Dismantling", inputItem: "NMC Packs", inputQty: "1200 Kg", status: "In Progress", operator: "Shift A" },
    { id: "JC-SPK-2026-042", operation: "Crushing", inputItem: "Dried Cells", inputQty: "850 Kg", status: "Pending Yield", operator: "Shift B" },
    { id: "JC-SPK-2026-043", operation: "Segregation", inputItem: "Mixed Cells", inputQty: "2000 Kg", status: "Completed", operator: "Shift A" },
    { id: "JC-SPK-2026-044", operation: "Discharging", inputItem: "EOL Cells", inputQty: "500 Kg", status: "Discharging", operator: "Shift C" },
  ]

  const handleOutputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    // In a real app, this would sum all outputs. For mock, we just use one generic output total.
    setOutputWeight(Number(e.target.value))
  }

  const massBalanceDiff = outputWeight - inputWeight
  const diffPercentage = inputWeight > 0 ? (massBalanceDiff / inputWeight) * 100 : 0
  const isBalanceValid = Math.abs(diffPercentage) <= 5

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">SPOKE (Mechanical Production)</h1>
          <p className="text-muted-foreground mt-1">Dismantling, Segregation, Discharging, Drying, and Crushing.</p>
        </div>
        
        <Sheet open={isSheetOpen} onOpenChange={setIsSheetOpen}>
          <SheetTrigger className="inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0 bg-primary text-primary-foreground shadow hover:bg-primary/90 h-9 px-4 py-2">
            <Scale className="mr-2 h-4 w-4" /> Capture Yield & Mass Balance
          </SheetTrigger>
          <SheetContent className="sm:max-w-xl overflow-y-auto">
            <SheetHeader>
              <SheetTitle>Log Yield & Validate Mass Balance</SheetTitle>
              <SheetDescription>
                Record the output components from Crushing or Dismantling. The ERP requires Inputs = Outputs +/- 5% tolerance.
              </SheetDescription>
            </SheetHeader>
            <div className="grid gap-6 py-6">
              <div className="grid gap-2">
                <Label htmlFor="jobCard">Select Active Job Card *</Label>
                <Select>
                  <SelectTrigger id="jobCard">
                    <SelectValue placeholder="Search Job Cards..." />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="JC-SPK-2026-041">JC-SPK-2026-041 (Dismantling)</SelectItem>
                    <SelectItem value="JC-SPK-2026-042">JC-SPK-2026-042 (Crushing)</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="grid gap-2 p-4 bg-muted rounded-lg">
                <Label htmlFor="inputQty" className="font-semibold">Input Quantity (Kg)</Label>
                <Input id="inputQty" type="number" value={inputWeight} onChange={(e) => setInputWeight(Number(e.target.value))} placeholder="e.g. 1000" />
              </div>

              <div className="space-y-4">
                <h4 className="font-medium text-sm border-b pb-2">Output Components (Kg)</h4>
                
                <div className="grid grid-cols-2 gap-4">
                  <div className="grid gap-2">
                    <Label htmlFor="outBM">Black Mass A/B</Label>
                    <Input id="outBM" type="number" placeholder="0" onChange={handleOutputChange} />
                  </div>
                  <div className="grid gap-2">
                    <Label htmlFor="outFe">Iron (Fe)</Label>
                    <Input id="outFe" type="number" placeholder="0" />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="grid gap-2">
                    <Label htmlFor="outAlCu">Al & Cu Mixture</Label>
                    <Input id="outAlCu" type="number" placeholder="0" />
                  </div>
                  <div className="grid gap-2">
                    <Label htmlFor="outPlastic">Plastic / Casing</Label>
                    <Input id="outPlastic" type="number" placeholder="0" />
                  </div>
                </div>
              </div>

              <div className={`p-4 rounded-lg border ${isBalanceValid ? 'bg-green-500/10 border-green-500/20 text-green-700 dark:text-green-400' : 'bg-red-500/10 border-red-500/20 text-red-700 dark:text-red-400'}`}>
                <h4 className="font-semibold mb-2">Mass Balance Check</h4>
                <div className="flex justify-between text-sm">
                  <span>Total Input: {inputWeight} Kg</span>
                  <span>Total Output: {outputWeight} Kg</span>
                </div>
                <div className="flex justify-between text-sm font-medium mt-1">
                  <span>Difference: {massBalanceDiff} Kg ({diffPercentage.toFixed(2)}%)</span>
                  <span>{isBalanceValid ? '✅ Passed (Within 5%)' : '❌ Failed (Tolerance Exceeded)'}</span>
                </div>
              </div>

            </div>
            <SheetFooter>
              <SheetClose className="inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0 border border-input bg-background shadow-sm hover:bg-accent hover:text-accent-foreground h-9 px-4 py-2">Cancel</SheetClose>
              <Button type="submit" disabled={!isBalanceValid && inputWeight > 0} className="bg-primary text-primary-foreground" onClick={() => setIsSheetOpen(false)}>Save Yield & Close Batch</Button>
            </SheetFooter>
          </SheetContent>
        </Sheet>
      </div>

      <div className="rounded-md border bg-card text-card-foreground">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Job Card</TableHead>
              <TableHead>Operation</TableHead>
              <TableHead>Input Material</TableHead>
              <TableHead>Input Qty</TableHead>
              <TableHead>Operator</TableHead>
              <TableHead>Status</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {jobs.map((job) => (
              <TableRow key={job.id}>
                <TableCell className="font-medium">{job.id}</TableCell>
                <TableCell>{job.operation}</TableCell>
                <TableCell>{job.inputItem}</TableCell>
                <TableCell>{job.inputQty}</TableCell>
                <TableCell>{job.operator}</TableCell>
                <TableCell>
                  <Badge 
                    variant="outline" 
                    className={
                      job.status === "In Progress" || job.status === "Discharging" ? "bg-blue-500/10 text-blue-500 border-blue-500/20" :
                      job.status === "Pending Yield" ? "bg-yellow-500/10 text-yellow-500 border-yellow-500/20" :
                      job.status === "Completed" ? "bg-green-500/10 text-green-500 border-green-500/20" :
                      "bg-muted text-muted-foreground"
                    }
                  >
                    {job.status}
                  </Badge>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </div>
  )
}
