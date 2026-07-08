"use client"

import { useState } from "react"
import { Beaker, Plus } from "lucide-react"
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

export default function PHubPage() {
  const [isSheetOpen, setIsSheetOpen] = useState(false)

  // Mock Data for Process Batches
  const batches = [
    { id: "PHB-LCH-092", process: "Leaching", input: "Black Mass A", status: "In Process", time: "4 Hrs", yield: "-" },
    { id: "PHB-ACF-091", process: "ACF Removal", input: "Leach Liquor", status: "Completed", time: "Done", yield: "94%" },
    { id: "PHB-SX-088", process: "Manganese SX", input: "PLS Liquid", status: "In Process", time: "2 Hrs", yield: "-" },
    { id: "PHB-CRY-085", process: "Crystallization", input: "Cobalt Sulphate", status: "Completed", time: "Done", yield: "91%" },
  ]

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">P-HUB (Chemical Production)</h1>
          <p className="text-muted-foreground mt-1">Leaching, ACF Removal, SX (Mn, Co, Ni), and Crystallization.</p>
        </div>
        
        <Sheet open={isSheetOpen} onOpenChange={setIsSheetOpen}>
          <SheetTrigger className="inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0 bg-primary text-primary-foreground shadow hover:bg-primary/90 h-9 px-4 py-2">
            <Plus className="mr-2 h-4 w-4" /> Record Chemical Batch
          </SheetTrigger>
          <SheetContent className="sm:max-w-xl overflow-y-auto">
            <SheetHeader>
              <SheetTitle>Log Chemical Process Batch</SheetTitle>
              <SheetDescription>
                Record input materials, reagent consumption, and final outputs/salts for a specific chemical stage.
              </SheetDescription>
            </SheetHeader>
            <div className="grid gap-6 py-6">
              
              <div className="grid gap-2">
                <Label htmlFor="processStage">Process Stage *</Label>
                <Select>
                  <SelectTrigger id="processStage">
                    <SelectValue placeholder="Select Stage" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="leaching">Leaching</SelectItem>
                    <SelectItem value="acf">ACF Removal</SelectItem>
                    <SelectItem value="mn_sx">Manganese SX</SelectItem>
                    <SelectItem value="co_sx">Cobalt SX</SelectItem>
                    <SelectItem value="cryst">Crystallization</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="grid gap-2">
                <Label htmlFor="inputBatch">Input Material / Liquor Batch</Label>
                <Input id="inputBatch" placeholder="e.g. Leach Liquor Batch #89" />
              </div>

              <div className="space-y-4 p-4 border rounded-lg bg-muted/50">
                <h4 className="font-medium text-sm">Reagent Consumption</h4>
                <div className="grid grid-cols-2 gap-4">
                  <div className="grid gap-2">
                    <Label htmlFor="reagentH2SO4">H2SO4 (Liters)</Label>
                    <Input id="reagentH2SO4" type="number" placeholder="0" />
                  </div>
                  <div className="grid gap-2">
                    <Label htmlFor="reagentNaOH">NaOH (Liters)</Label>
                    <Input id="reagentNaOH" type="number" placeholder="0" />
                  </div>
                </div>
              </div>

              <div className="space-y-4 p-4 border rounded-lg border-primary/20 bg-primary/5">
                <h4 className="font-medium text-sm text-primary">Output Generation</h4>
                <div className="grid gap-2">
                  <Label htmlFor="outputSelect">Primary Output Material</Label>
                  <Select>
                    <SelectTrigger id="outputSelect">
                      <SelectValue placeholder="Select Output..." />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="pls">PLS Liquid</SelectItem>
                      <SelectItem value="mnso4">MnSO4 Solution</SelectItem>
                      <SelectItem value="coso4">CoSO4 Crystals (FG)</SelectItem>
                      <SelectItem value="li2co3">Li2CO3 Powder (FG)</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="grid gap-2 mt-2">
                  <Label htmlFor="outputQty">Output Quantity / Volume</Label>
                  <Input id="outputQty" type="number" placeholder="0" />
                </div>
              </div>

            </div>
            <SheetFooter>
              <SheetClose className="inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0 border border-input bg-background shadow-sm hover:bg-accent hover:text-accent-foreground h-9 px-4 py-2">Cancel</SheetClose>
              <Button type="submit" className="bg-primary text-primary-foreground" onClick={() => setIsSheetOpen(false)}>Save Batch Log</Button>
            </SheetFooter>
          </SheetContent>
        </Sheet>
      </div>

      <div className="rounded-md border bg-card text-card-foreground">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Batch ID</TableHead>
              <TableHead>Process</TableHead>
              <TableHead>Input Material</TableHead>
              <TableHead>Time Elapsed</TableHead>
              <TableHead>Yield</TableHead>
              <TableHead>Status</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {batches.map((batch) => (
              <TableRow key={batch.id}>
                <TableCell className="font-medium">{batch.id}</TableCell>
                <TableCell>{batch.process}</TableCell>
                <TableCell>{batch.input}</TableCell>
                <TableCell>{batch.time}</TableCell>
                <TableCell>{batch.yield}</TableCell>
                <TableCell>
                  <Badge 
                    variant="outline" 
                    className={
                      batch.status === "In Process" ? "bg-blue-500/10 text-blue-500 border-blue-500/20" :
                      batch.status === "Completed" ? "bg-green-500/10 text-green-500 border-green-500/20" :
                      "bg-muted text-muted-foreground"
                    }
                  >
                    {batch.status}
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
