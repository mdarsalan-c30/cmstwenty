"use client"

import { useState } from "react"
import { Plane, Plus } from "lucide-react"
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
import { Textarea } from "@/components/ui/textarea"

export default function SalesPage() {
  const [isSheetOpen, setIsSheetOpen] = useState(false)
  const [orderType, setOrderType] = useState("domestic")

  // Mock Data for Sales Orders
  const orders = [
    { id: "SO-2026-0089", customer: "BatteryTech Ltd", item: "CoSO4 Crystals", qty: "5 MT", type: "Export", status: "Production", value: "$45,000" },
    { id: "SO-2026-0088", customer: "LocalChem India", item: "Li2CO3 Powder", qty: "2 MT", type: "Domestic", status: "Ready for Dispatch", value: "₹2,500,000" },
    { id: "SO-2026-0087", customer: "EuroMetals GmbH", item: "Black Mass A", qty: "20 MT", type: "Export", status: "Dispatched", value: "€120,000" },
    { id: "SO-2026-0086", customer: "GreenRecycle Co", item: "MnSO4 Solution", qty: "10 MT", type: "Domestic", status: "Quotation", value: "₹1,200,000" },
  ]

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Sales & Export</h1>
          <p className="text-muted-foreground mt-1">Quotations, Sales Orders, Dispatch Tracking, and Export Documentation.</p>
        </div>
        
        <Sheet open={isSheetOpen} onOpenChange={setIsSheetOpen}>
          <SheetTrigger className="inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0 bg-primary text-primary-foreground shadow hover:bg-primary/90 h-9 px-4 py-2">
            <Plus className="mr-2 h-4 w-4" /> New Sales Order
          </SheetTrigger>
          <SheetContent className="sm:max-w-xl overflow-y-auto">
            <SheetHeader>
              <SheetTitle>Create Sales Order</SheetTitle>
              <SheetDescription>
                Log a new confirmed order. For export orders, ensure currency and shipping terms are accurate.
              </SheetDescription>
            </SheetHeader>
            <div className="grid gap-6 py-6">
              
              <div className="grid grid-cols-2 gap-4">
                <div className="grid gap-2">
                  <Label htmlFor="customer">Customer *</Label>
                  <Select>
                    <SelectTrigger id="customer">
                      <SelectValue placeholder="Select Customer" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="c1">BatteryTech Ltd</SelectItem>
                      <SelectItem value="c2">EuroMetals GmbH</SelectItem>
                      <SelectItem value="c3">LocalChem India</SelectItem>
                      <SelectItem value="new">+ Add New Customer</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="orderType">Order Type</Label>
                  <Select value={orderType} onValueChange={(v) => { if (v) setOrderType(v) }}>
                    <SelectTrigger id="orderType">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="domestic">Domestic Sale</SelectItem>
                      <SelectItem value="export">International Export</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className="space-y-4 p-4 border rounded-lg bg-muted/30">
                <h4 className="font-medium text-sm">Line Items</h4>
                <div className="grid gap-4">
                  <div className="grid gap-2">
                    <Label htmlFor="itemSelect">Finished Good (FG) / Material</Label>
                    <Select>
                      <SelectTrigger id="itemSelect">
                        <SelectValue placeholder="Select Product..." />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="co">CoSO4 Crystals</SelectItem>
                        <SelectItem value="li">Li2CO3 Powder</SelectItem>
                        <SelectItem value="mn">MnSO4 Solution</SelectItem>
                        <SelectItem value="bm">Black Mass A</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="grid gap-2">
                      <Label htmlFor="qty">Quantity (MT)</Label>
                      <Input id="qty" type="number" placeholder="0" />
                    </div>
                    <div className="grid gap-2">
                      <Label htmlFor="rate">Rate per MT</Label>
                      <Input id="rate" type="number" placeholder="0" />
                    </div>
                  </div>
                </div>
              </div>

              {orderType === "export" && (
                <div className="space-y-4 p-4 border border-blue-500/20 bg-blue-500/5 rounded-lg">
                  <div className="flex items-center gap-2 mb-2">
                    <Plane className="h-4 w-4 text-blue-600" />
                    <h4 className="font-medium text-sm text-blue-700">Export Details</h4>
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="grid gap-2">
                      <Label htmlFor="currency">Currency</Label>
                      <Select defaultValue="usd">
                        <SelectTrigger id="currency">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="usd">USD ($)</SelectItem>
                          <SelectItem value="eur">EUR (€)</SelectItem>
                          <SelectItem value="gbp">GBP (£)</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="grid gap-2">
                      <Label htmlFor="incoterms">Incoterms</Label>
                      <Select defaultValue="fob">
                        <SelectTrigger id="incoterms">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="fob">FOB (Free on Board)</SelectItem>
                          <SelectItem value="cif">CIF (Cost, Ins., Freight)</SelectItem>
                          <SelectItem value="exw">EXW (Ex Works)</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>
                  <div className="grid gap-2">
                    <Label htmlFor="port">Port of Loading / Destination</Label>
                    <Input id="port" placeholder="e.g. Mundra -> Rotterdam" />
                  </div>
                </div>
              )}

              <div className="grid gap-2">
                <Label htmlFor="notes">Special Instructions</Label>
                <Textarea id="notes" placeholder="Any specific packing or quality requirements..." />
              </div>

            </div>
            <SheetFooter>
              <SheetClose className="inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0 border border-input bg-background shadow-sm hover:bg-accent hover:text-accent-foreground h-9 px-4 py-2">Cancel</SheetClose>
              <Button type="submit" className="bg-primary text-primary-foreground" onClick={() => setIsSheetOpen(false)}>Create Sales Order</Button>
            </SheetFooter>
          </SheetContent>
        </Sheet>
      </div>

      <div className="rounded-md border bg-card text-card-foreground">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Order ID</TableHead>
              <TableHead>Customer</TableHead>
              <TableHead>Product</TableHead>
              <TableHead>Qty</TableHead>
              <TableHead>Type</TableHead>
              <TableHead>Value</TableHead>
              <TableHead>Status</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {orders.map((order) => (
              <TableRow key={order.id}>
                <TableCell className="font-medium text-primary hover:underline cursor-pointer">{order.id}</TableCell>
                <TableCell>{order.customer}</TableCell>
                <TableCell>{order.item}</TableCell>
                <TableCell>{order.qty}</TableCell>
                <TableCell>
                  <span className={`text-xs px-2 py-1 rounded-full ${order.type === 'Export' ? 'bg-blue-100 text-blue-700' : 'bg-gray-100 text-gray-700'}`}>
                    {order.type}
                  </span>
                </TableCell>
                <TableCell className="font-medium">{order.value}</TableCell>
                <TableCell>
                  <Badge 
                    variant="outline" 
                    className={
                      order.status === "Quotation" ? "bg-gray-500/10 text-gray-500 border-gray-500/20" :
                      order.status === "Production" ? "bg-yellow-500/10 text-yellow-500 border-yellow-500/20" :
                      order.status === "Ready for Dispatch" ? "bg-blue-500/10 text-blue-500 border-blue-500/20" :
                      "bg-green-500/10 text-green-500 border-green-500/20"
                    }
                  >
                    {order.status}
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
