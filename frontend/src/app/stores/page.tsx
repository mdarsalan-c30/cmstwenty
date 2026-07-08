"use client"

import { useState } from "react"
import { Truck, Search } from "lucide-react"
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
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"

export default function StoresPage() {
  const [isSheetOpen, setIsSheetOpen] = useState(false)

  // Mock Data for Pre-Arrival / Gate Entries
  const deliveries = [
    { id: "PO-2026-0105", vendor: "ABC Chemicals", item: "H2SO4", expectedQty: "500 Kg", status: "In Transit", eta: "Today" },
    { id: "PO-2026-0106", vendor: "XYZ Batteries", item: "Li-ion Scrap", expectedQty: "10 MT", status: "At Gate", eta: "Arrived" },
    { id: "PO-2026-0107", vendor: "Global Spares", item: "Crusher Blades", expectedQty: "4 Sets", status: "Unloading", eta: "Arrived" },
    { id: "PO-2026-0108", vendor: "SafetyFirst Co.", item: "Safety Gloves", expectedQty: "100 Pairs", status: "GRN Created", eta: "Yesterday" },
  ]

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Stores & Logistics</h1>
          <p className="text-muted-foreground mt-1">Pre-Arrival Tracking, Gate Entry, and GRN Creation.</p>
        </div>
        
        <Sheet open={isSheetOpen} onOpenChange={setIsSheetOpen}>
          <SheetTrigger className="inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0 bg-primary text-primary-foreground shadow hover:bg-primary/90 h-9 px-4 py-2">
            <Truck className="mr-2 h-4 w-4" /> Log Gate Entry
          </SheetTrigger>
          <SheetContent className="sm:max-w-xl overflow-y-auto">
            <SheetHeader>
              <SheetTitle>Log Gate Entry & Weighment</SheetTitle>
              <SheetDescription>
                Record incoming vehicles and capture initial weighbridge data.
              </SheetDescription>
            </SheetHeader>
            <div className="grid gap-6 py-6">
              <div className="grid gap-2">
                <Label htmlFor="poNumber">Linked Purchase Order (Optional)</Label>
                <div className="flex w-full max-w-sm items-center space-x-2">
                  <Input id="poNumber" placeholder="Search PO..." />
                  <Button type="button" variant="outline" size="icon">
                    <Search className="h-4 w-4" />
                  </Button>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="grid gap-2">
                  <Label htmlFor="vehicleNumber">Vehicle Number *</Label>
                  <Input id="vehicleNumber" placeholder="e.g. DL-1P-9876" />
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="transporter">Transporter Name *</Label>
                  <Input id="transporter" placeholder="Logistics Co." />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="grid gap-2">
                  <Label htmlFor="driverName">Driver Name</Label>
                  <Input id="driverName" placeholder="John Doe" />
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="driverPhone">Driver Phone</Label>
                  <Input id="driverPhone" placeholder="+91..." />
                </div>
              </div>

              <div className="grid gap-2">
                <Label htmlFor="itemType">Primary Material Category</Label>
                <Select>
                  <SelectTrigger id="itemType">
                    <SelectValue placeholder="Select material type" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="battery">Battery / Scrap</SelectItem>
                    <SelectItem value="chemical">Chemicals</SelectItem>
                    <SelectItem value="mechanical">Mechanical Spares</SelectItem>
                    <SelectItem value="general">General</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="grid gap-2">
                  <Label htmlFor="grossWeight">Gross Weight (Kg) *</Label>
                  <Input id="grossWeight" type="number" placeholder="0" />
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="tareWeight">Tare Weight (Kg)</Label>
                  <Input id="tareWeight" type="number" placeholder="0" />
                </div>
              </div>

              <div className="grid gap-2">
                <Label htmlFor="remarks">Remarks / Condition on Arrival</Label>
                <Textarea id="remarks" placeholder="Any visible damage? Seals intact?" />
              </div>
            </div>
            <SheetFooter>
              <SheetClose className="inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0 border border-input bg-background shadow-sm hover:bg-accent hover:text-accent-foreground h-9 px-4 py-2">Cancel</SheetClose>
              <Button type="submit" className="bg-primary text-primary-foreground" onClick={() => setIsSheetOpen(false)}>Save Gate Entry</Button>
            </SheetFooter>
          </SheetContent>
        </Sheet>
      </div>

      <div className="rounded-md border bg-card text-card-foreground">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>PO Number</TableHead>
              <TableHead>Vendor</TableHead>
              <TableHead>Item</TableHead>
              <TableHead>Expected Qty</TableHead>
              <TableHead>ETA</TableHead>
              <TableHead>Status</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {deliveries.map((del) => (
              <TableRow key={del.id}>
                <TableCell className="font-medium">{del.id}</TableCell>
                <TableCell>{del.vendor}</TableCell>
                <TableCell>{del.item}</TableCell>
                <TableCell>{del.expectedQty}</TableCell>
                <TableCell>{del.eta}</TableCell>
                <TableCell>
                  <Badge 
                    variant="outline" 
                    className={
                      del.status === "At Gate" ? "bg-yellow-500/10 text-yellow-500 border-yellow-500/20" :
                      del.status === "In Transit" ? "bg-blue-500/10 text-blue-500 border-blue-500/20" :
                      del.status === "GRN Created" ? "bg-green-500/10 text-green-500 border-green-500/20" :
                      "bg-purple-500/10 text-purple-500 border-purple-500/20"
                    }
                  >
                    {del.status}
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
