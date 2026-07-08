"use client"

import { useState } from "react"
import { Plus } from "lucide-react"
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

export default function PurchasePage() {
  const [isSheetOpen, setIsSheetOpen] = useState(false)

  // Mock Data
  const requests = [
    { id: "MAT-MR-2026-00023", dept: "P-HUB", item: "H2SO4 (Sulfuric Acid)", category: "Chemical", qty: "500 Kg", status: "Approved", date: "2026-07-01" },
    { id: "MAT-MR-2026-00024", dept: "SPOKE", item: "Crusher Blades", category: "Mechanical", qty: "4 Sets", status: "Pending", date: "2026-07-02" },
    { id: "MAT-MR-2026-00025", dept: "Stores", item: "Safety Gloves", category: "General", qty: "100 Pairs", status: "PO Created", date: "2026-07-03" },
    { id: "MAT-MR-2026-00026", dept: "Accounts", item: "Printer Toner", category: "Office", qty: "5 Units", status: "Rejected", date: "2026-07-05" },
  ]

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Purchase & Procurement</h1>
          <p className="text-muted-foreground mt-1">Manage Material Requests (MR) and Purchase Orders.</p>
        </div>
        
        <Sheet open={isSheetOpen} onOpenChange={setIsSheetOpen}>
          <SheetTrigger className="inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0 bg-primary text-primary-foreground shadow hover:bg-primary/90 h-9 px-4 py-2">
            <Plus className="mr-2 h-4 w-4" /> New Material Request
          </SheetTrigger>
          <SheetContent className="sm:max-w-xl overflow-y-auto">
            <SheetHeader>
              <SheetTitle>Create Material Request</SheetTitle>
              <SheetDescription>
                Submit a new request for procurement. Required fields are marked with an asterisk (*).
              </SheetDescription>
            </SheetHeader>
            <div className="grid gap-6 py-6">
              <div className="grid gap-2">
                <Label htmlFor="department">Requesting Department *</Label>
                <Select>
                  <SelectTrigger id="department">
                    <SelectValue placeholder="Select department" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="spoke">SPOKE (Mechanical)</SelectItem>
                    <SelectItem value="phub">P-HUB (Chemical)</SelectItem>
                    <SelectItem value="qaqc">QA/QC Lab</SelectItem>
                    <SelectItem value="stores">Stores & Logistics</SelectItem>
                    <SelectItem value="sales">Sales & BD</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="grid gap-2">
                <Label htmlFor="itemGroup">Item Category / Group *</Label>
                <Select>
                  <SelectTrigger id="itemGroup">
                    <SelectValue placeholder="Select item category" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="battery">Battery Materials</SelectItem>
                    <SelectItem value="chemical">Chemicals & Reagents</SelectItem>
                    <SelectItem value="mechanical">Mechanical Spares</SelectItem>
                    <SelectItem value="general">General / Consumables</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="grid gap-2">
                <Label htmlFor="description">Item Description & Specs *</Label>
                <Textarea id="description" placeholder="Provide detailed technical specifications..." />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="grid gap-2">
                  <Label htmlFor="quantity">Quantity *</Label>
                  <Input id="quantity" type="number" placeholder="0" />
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="uom">Unit of Measure (UoM) *</Label>
                  <Select>
                    <SelectTrigger id="uom">
                      <SelectValue placeholder="Select UoM" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="kg">Kilograms (Kg)</SelectItem>
                      <SelectItem value="ton">Metric Tons (MT)</SelectItem>
                      <SelectItem value="ltr">Liters (L)</SelectItem>
                      <SelectItem value="nos">Numbers (Nos)</SelectItem>
                      <SelectItem value="sets">Sets</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className="grid gap-2">
                <Label htmlFor="deliveryDate">Required Delivery Date *</Label>
                <Input id="deliveryDate" type="date" />
              </div>

              <div className="grid gap-2">
                <Label htmlFor="justification">Justification / Reason</Label>
                <Textarea id="justification" placeholder="Why is this purchase required?" />
              </div>
            </div>
            <SheetFooter>
              <SheetClose className="inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0 border border-input bg-background shadow-sm hover:bg-accent hover:text-accent-foreground h-9 px-4 py-2">Cancel</SheetClose>
              <Button type="submit" className="bg-primary text-primary-foreground" onClick={() => setIsSheetOpen(false)}>Submit Request</Button>
            </SheetFooter>
          </SheetContent>
        </Sheet>
      </div>

      <div className="rounded-md border bg-card text-card-foreground">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>MR Number</TableHead>
              <TableHead>Department</TableHead>
              <TableHead>Item</TableHead>
              <TableHead>Category</TableHead>
              <TableHead>Qty</TableHead>
              <TableHead>Date</TableHead>
              <TableHead>Status</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {requests.map((req) => (
              <TableRow key={req.id}>
                <TableCell className="font-medium">{req.id}</TableCell>
                <TableCell>{req.dept}</TableCell>
                <TableCell>{req.item}</TableCell>
                <TableCell>{req.category}</TableCell>
                <TableCell>{req.qty}</TableCell>
                <TableCell>{req.date}</TableCell>
                <TableCell>
                  <Badge 
                    variant="outline" 
                    className={
                      req.status === "Approved" ? "bg-blue-500/10 text-blue-500 border-blue-500/20" :
                      req.status === "Pending" ? "bg-yellow-500/10 text-yellow-500 border-yellow-500/20" :
                      req.status === "PO Created" ? "bg-green-500/10 text-green-500 border-green-500/20" :
                      "bg-red-500/10 text-red-500 border-red-500/20"
                    }
                  >
                    {req.status}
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
