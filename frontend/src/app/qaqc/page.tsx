"use client"

import { useState } from "react"
import { Microscope, FileCheck } from "lucide-react"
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

export default function QaQcPage() {
  const [isSheetOpen, setIsSheetOpen] = useState(false)

  // Mock Data for QA/QC Samples
  const samples = [
    { id: "SPL-2026-901", type: "Black Mass A", source: "SPOKE Crushing", parameter: "ICP Base", status: "Pending Test", priority: "High" },
    { id: "SPL-2026-902", type: "H2SO4", source: "Vendor Delivery", parameter: "Purity Check", status: "Testing", priority: "Medium" },
    { id: "SPL-2026-903", type: "CoSO4 Crystals", source: "P-HUB Cryst.", parameter: "Final Quality", status: "Passed", priority: "High" },
    { id: "SPL-2026-904", type: "Black Mass B", source: "SPOKE Crushing", parameter: "ICP Base", status: "Failed", priority: "Low" },
  ]

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">QA / QC Lab</h1>
          <p className="text-muted-foreground mt-1">Sampling, ICP Testing, COA Generation, and Quality Approvals.</p>
        </div>
        
        <Sheet open={isSheetOpen} onOpenChange={setIsSheetOpen}>
          <SheetTrigger className="inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0 bg-primary text-primary-foreground shadow hover:bg-primary/90 h-9 px-4 py-2">
            <Microscope className="mr-2 h-4 w-4" /> Log ICP Test Results
          </SheetTrigger>
          <SheetContent className="sm:max-w-xl overflow-y-auto">
            <SheetHeader>
              <SheetTitle>Log ICP Parameters & Generate COA</SheetTitle>
              <SheetDescription>
                Enter the tested parameters for the selected sample. The system will auto-evaluate Pass/Fail based on configured item specifications.
              </SheetDescription>
            </SheetHeader>
            <div className="grid gap-6 py-6">
              
              <div className="grid gap-2">
                <Label htmlFor="sampleId">Sample ID / Barcode *</Label>
                <Input id="sampleId" placeholder="e.g. SPL-2026-901" />
              </div>

              <div className="space-y-4 p-4 border rounded-lg bg-muted/30">
                <h4 className="font-medium text-sm">Key Element Parameters (%)</h4>
                <div className="grid grid-cols-2 gap-4">
                  <div className="grid gap-2">
                    <Label htmlFor="coPercent">Cobalt (Co) %</Label>
                    <Input id="coPercent" type="number" step="0.01" placeholder="0.00" />
                  </div>
                  <div className="grid gap-2">
                    <Label htmlFor="niPercent">Nickel (Ni) %</Label>
                    <Input id="niPercent" type="number" step="0.01" placeholder="0.00" />
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="grid gap-2">
                    <Label htmlFor="liPercent">Lithium (Li) %</Label>
                    <Input id="liPercent" type="number" step="0.01" placeholder="0.00" />
                  </div>
                  <div className="grid gap-2">
                    <Label htmlFor="mnPercent">Manganese (Mn) %</Label>
                    <Input id="mnPercent" type="number" step="0.01" placeholder="0.00" />
                  </div>
                </div>
              </div>

              <div className="space-y-4 p-4 border rounded-lg bg-muted/30">
                <h4 className="font-medium text-sm">Physical Parameters</h4>
                <div className="grid grid-cols-2 gap-4">
                  <div className="grid gap-2">
                    <Label htmlFor="moisture">Moisture %</Label>
                    <Input id="moisture" type="number" step="0.1" placeholder="0.0" />
                  </div>
                  <div className="grid gap-2">
                    <Label htmlFor="impurities">Impurities (ppm)</Label>
                    <Input id="impurities" type="number" placeholder="0" />
                  </div>
                </div>
              </div>

              <div className="flex items-center space-x-2 p-4 bg-yellow-500/10 border border-yellow-500/20 rounded-lg">
                <FileCheck className="h-5 w-5 text-yellow-600" />
                <span className="text-sm font-medium text-yellow-700 dark:text-yellow-500">Upon save, if parameters pass limits, a Certificate of Analysis (COA) will be automatically generated and material status will update to 'Approved'.</span>
              </div>

            </div>
            <SheetFooter>
              <SheetClose className="inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0 border border-input bg-background shadow-sm hover:bg-accent hover:text-accent-foreground h-9 px-4 py-2">Cancel</SheetClose>
              <Button type="submit" className="bg-primary text-primary-foreground" onClick={() => setIsSheetOpen(false)}>Save Results & Evaluate</Button>
            </SheetFooter>
          </SheetContent>
        </Sheet>
      </div>

      <div className="rounded-md border bg-card text-card-foreground">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Sample ID</TableHead>
              <TableHead>Material Type</TableHead>
              <TableHead>Source</TableHead>
              <TableHead>Test Parameter</TableHead>
              <TableHead>Priority</TableHead>
              <TableHead>Status</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {samples.map((sample) => (
              <TableRow key={sample.id}>
                <TableCell className="font-medium">{sample.id}</TableCell>
                <TableCell>{sample.type}</TableCell>
                <TableCell>{sample.source}</TableCell>
                <TableCell>{sample.parameter}</TableCell>
                <TableCell>
                  <span className={`text-xs px-2 py-1 rounded-full ${sample.priority === 'High' ? 'bg-red-100 text-red-700' : sample.priority === 'Medium' ? 'bg-yellow-100 text-yellow-700' : 'bg-gray-100 text-gray-700'}`}>
                    {sample.priority}
                  </span>
                </TableCell>
                <TableCell>
                  <Badge 
                    variant="outline" 
                    className={
                      sample.status === "Pending Test" ? "bg-yellow-500/10 text-yellow-500 border-yellow-500/20" :
                      sample.status === "Testing" ? "bg-blue-500/10 text-blue-500 border-blue-500/20" :
                      sample.status === "Passed" ? "bg-green-500/10 text-green-500 border-green-500/20" :
                      "bg-red-500/10 text-red-500 border-red-500/20"
                    }
                  >
                    {sample.status}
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
