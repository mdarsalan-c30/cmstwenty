import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { ArrowUpRight, ArrowDownRight, Package, Truck, Factory, Activity, CheckCircle, AlertTriangle } from "lucide-react"

export default function ERPDashboard() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold tracking-tight">Enterprise Overview</h1>
        <div className="flex items-center space-x-2 text-sm text-muted-foreground">
          <span className="flex h-2 w-2 rounded-full bg-green-500"></span>
          <span>System Status: Online</span>
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Pending GRNs (Stores)</CardTitle>
            <Truck className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">12</div>
            <p className="text-xs text-muted-foreground">
              Awaiting QA/QC clearance
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">SPOKE Active Batches</CardTitle>
            <Factory className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">4</div>
            <p className="text-xs text-muted-foreground flex items-center text-green-500">
              <Activity className="mr-1 h-3 w-3" />
              Processing smoothly
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">P-HUB Target Yield</CardTitle>
            <BeakerIcon className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">92.4%</div>
            <p className="text-xs text-muted-foreground flex items-center text-red-500">
              <ArrowDownRight className="mr-1 h-3 w-3" />
              -1.2% from yesterday
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Ready for Dispatch</CardTitle>
            <Package className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">28 MT</div>
            <p className="text-xs text-muted-foreground">
              Awaiting transport allocation
            </p>
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-7">
        <Card className="col-span-4">
          <CardHeader>
            <CardTitle>Value Chain Progress</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-8">
              <div className="flex items-center">
                <div className="flex flex-col items-center mr-4">
                  <div className="h-4 w-4 rounded-full bg-primary mb-1"></div>
                  <div className="h-full w-0.5 bg-border"></div>
                </div>
                <div className="pb-8">
                  <p className="text-sm font-medium">Vendor Inbound</p>
                  <p className="text-sm text-muted-foreground">3 trucks at weighbridge</p>
                </div>
              </div>
              <div className="flex items-center">
                <div className="flex flex-col items-center mr-4">
                  <div className="h-4 w-4 rounded-full bg-yellow-500 mb-1"></div>
                  <div className="h-full w-0.5 bg-border"></div>
                </div>
                <div className="pb-8">
                  <p className="text-sm font-medium">QA / QC Sampling</p>
                  <p className="text-sm text-muted-foreground">Sample #2041 testing in progress</p>
                </div>
              </div>
              <div className="flex items-center">
                <div className="flex flex-col items-center mr-4">
                  <div className="h-4 w-4 rounded-full bg-border mb-1"></div>
                  <div className="h-full w-0.5 bg-border"></div>
                </div>
                <div className="pb-8">
                  <p className="text-sm font-medium">Production (SPOKE)</p>
                  <p className="text-sm text-muted-foreground">Pending Black Mass transfer</p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card className="col-span-3">
          <CardHeader>
            <CardTitle>Critical Alerts</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="flex items-center p-3 rounded-lg border border-red-500/20 bg-red-500/10">
                <AlertTriangle className="h-5 w-5 text-red-500 mr-3" />
                <div>
                  <p className="text-sm font-medium text-red-500">Reagent Stock Low</p>
                  <p className="text-xs text-red-500/80">Sulfuric acid below 10% safety margin</p>
                </div>
              </div>
              <div className="flex items-center p-3 rounded-lg border border-yellow-500/20 bg-yellow-500/10">
                <AlertTriangle className="h-5 w-5 text-yellow-500 mr-3" />
                <div>
                  <p className="text-sm font-medium text-yellow-500">Dispatch Delayed</p>
                  <p className="text-xs text-yellow-500/80">Vehicle DL1PC9382 awaiting e-Way bill</p>
                </div>
              </div>
              <div className="flex items-center p-3 rounded-lg border border-green-500/20 bg-green-500/10">
                <CheckCircle className="h-5 w-5 text-green-500 mr-3" />
                <div>
                  <p className="text-sm font-medium text-green-500">P-HUB Batch Complete</p>
                  <p className="text-xs text-green-500/80">Batch #PH-892 ready for crystallization</p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}

function BeakerIcon(props: any) {
  return (
    <svg
      {...props}
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M4.5 3h15" />
      <path d="M6 3v16a2 2 0 0 0 2 2h8a2 2 0 0 0 2-2V3" />
      <path d="M6 14h12" />
    </svg>
  )
}
