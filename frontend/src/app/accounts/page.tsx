"use client"

import { useState } from "react"
import { FileText, Plus, Truck } from "lucide-react"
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

export default function AccountsPage() {
  const [isSheetOpen, setIsSheetOpen] = useState(false)

  // Mock Data for Accounts
  const invoices = [
    { id: "INV-2026-1044", entity: "BatteryTech Ltd", type: "Sales Invoice", amount: "$45,000", dueDate: "2026-08-15", status: "Unpaid" },
    { id: "PINV-2026-890", entity: "Acid Suppliers Inc", type: "Purchase Invoice", amount: "₹450,000", dueDate: "2026-07-10", status: "Overdue" },
    { id: "TRP-2026-045", entity: "VRL Logistics", type: "Transport PO", amount: "₹85,000", dueDate: "2026-07-20", status: "Paid" },
    { id: "INV-2026-1043", entity: "LocalChem India", type: "Sales Invoice", amount: "₹2,500,000", dueDate: "2026-07-05", status: "Paid" },
  ]

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Accounts & Finance</h1>
          <p className="text-muted-foreground mt-1">Invoices, Transport POs, Landed Costs, and Payment Tracking.</p>
        </div>
        
        <Sheet open={isSheetOpen} onOpenChange={setIsSheetOpen}>
          <SheetTrigger className="inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0 bg-primary text-primary-foreground shadow hover:bg-primary/90 h-9 px-4 py-2">
            <Truck className="mr-2 h-4 w-4" /> Add Transport PO (Landed Cost)
          </SheetTrigger>
          <SheetContent className="sm:max-w-xl overflow-y-auto">
            <SheetHeader>
              <SheetTitle>Log Transport / Freight Cost</SheetTitle>
              <SheetDescription>
                Record freight charges to correctly calculate the total landed cost of materials for a specific Purchase Order or Sales Dispatch.
              </SheetDescription>
            </SheetHeader>
            <div className="grid gap-6 py-6">
              
              <div className="grid gap-2">
                <Label htmlFor="linkedPo">Link to Purchase Order / Sales Order *</Label>
                <Select>
                  <SelectTrigger id="linkedPo">
                    <SelectValue placeholder="Select PO/SO to apply costs to..." />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="po1">PO-2026-001 (Raw Material Intake)</SelectItem>
                    <SelectItem value="po2">PO-2026-002 (Reagent Intake)</SelectItem>
                    <SelectItem value="so1">SO-2026-0089 (Export Dispatch)</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="grid gap-2">
                <Label htmlFor="transporter">Transporter / Logistics Vendor</Label>
                <Select>
                  <SelectTrigger id="transporter">
                    <SelectValue placeholder="Select Transporter..." />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="vrl">VRL Logistics</SelectItem>
                    <SelectItem value="dhl">DHL Freight</SelectItem>
                    <SelectItem value="bluedart">Blue Dart</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-4 p-4 border rounded-lg bg-muted/30">
                <h4 className="font-medium text-sm">Cost Details</h4>
                <div className="grid grid-cols-2 gap-4">
                  <div className="grid gap-2">
                    <Label htmlFor="amount">Freight Amount (₹)</Label>
                    <Input id="amount" type="number" placeholder="0.00" />
                  </div>
                  <div className="grid gap-2">
                    <Label htmlFor="tax">Taxes / GST (₹)</Label>
                    <Input id="tax" type="number" placeholder="0.00" />
                  </div>
                </div>
                <div className="grid gap-2 mt-2">
                  <Label htmlFor="lrNum">LR Number / Waybill</Label>
                  <Input id="lrNum" placeholder="e.g. LR-1029384" />
                </div>
              </div>

              <div className="flex items-center space-x-2 p-4 bg-primary/5 border border-primary/20 rounded-lg">
                <FileText className="h-5 w-5 text-primary" />
                <span className="text-sm font-medium text-primary">This cost will be distributed proportionally to the items in the linked PO to calculate accurate inventory valuation (Landed Cost).</span>
              </div>

            </div>
            <SheetFooter>
              <SheetClose className="inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0 border border-input bg-background shadow-sm hover:bg-accent hover:text-accent-foreground h-9 px-4 py-2">Cancel</SheetClose>
              <Button type="submit" className="bg-primary text-primary-foreground" onClick={() => setIsSheetOpen(false)}>Save Transport Cost</Button>
            </SheetFooter>
          </SheetContent>
        </Sheet>
      </div>

      <div className="grid gap-4 md:grid-cols-3 mb-6">
        <div className="rounded-xl border bg-card text-card-foreground shadow p-6">
          <div className="flex flex-row items-center justify-between space-y-0 pb-2">
            <h3 className="tracking-tight text-sm font-medium">Pending Receivables</h3>
          </div>
          <div className="text-2xl font-bold text-green-600">$45,000 + ₹1.2M</div>
          <p className="text-xs text-muted-foreground mt-1">From Sales Invoices</p>
        </div>
        <div className="rounded-xl border bg-card text-card-foreground shadow p-6">
          <div className="flex flex-row items-center justify-between space-y-0 pb-2">
            <h3 className="tracking-tight text-sm font-medium">Pending Payables</h3>
          </div>
          <div className="text-2xl font-bold text-red-600">₹450,000</div>
          <p className="text-xs text-muted-foreground mt-1">From Purchase Invoices</p>
        </div>
        <div className="rounded-xl border bg-card text-card-foreground shadow p-6">
          <div className="flex flex-row items-center justify-between space-y-0 pb-2">
            <h3 className="tracking-tight text-sm font-medium">Monthly Freight Cost</h3>
          </div>
          <div className="text-2xl font-bold">₹85,000</div>
          <p className="text-xs text-muted-foreground mt-1">Via Transport POs</p>
        </div>
      </div>

      <div className="rounded-md border bg-card text-card-foreground">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Invoice / ID</TableHead>
              <TableHead>Entity / Vendor</TableHead>
              <TableHead>Type</TableHead>
              <TableHead>Amount</TableHead>
              <TableHead>Due Date</TableHead>
              <TableHead>Status</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {invoices.map((inv) => (
              <TableRow key={inv.id}>
                <TableCell className="font-medium">{inv.id}</TableCell>
                <TableCell>{inv.entity}</TableCell>
                <TableCell>{inv.type}</TableCell>
                <TableCell className="font-medium">{inv.amount}</TableCell>
                <TableCell>{inv.dueDate}</TableCell>
                <TableCell>
                  <Badge 
                    variant="outline" 
                    className={
                      inv.status === "Unpaid" ? "bg-yellow-500/10 text-yellow-500 border-yellow-500/20" :
                      inv.status === "Overdue" ? "bg-red-500/10 text-red-500 border-red-500/20" :
                      "bg-green-500/10 text-green-500 border-green-500/20"
                    }
                  >
                    {inv.status}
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
