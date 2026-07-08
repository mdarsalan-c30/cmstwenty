import Link from "next/link"
import { 
  Home, 
  ShoppingCart, 
  PackageSearch, 
  Factory, 
  Beaker, 
  Microscope, 
  Briefcase, 
  Calculator,
  Settings
} from "lucide-react"

export function Sidebar() {
  return (
    <div className="hidden md:flex md:w-64 md:flex-col md:fixed md:inset-y-0 bg-card border-r border-border">
      <div className="flex flex-col flex-grow pt-5 overflow-y-auto">
        <div className="flex items-center flex-shrink-0 px-4">
          <span className="text-2xl font-bold text-primary tracking-tight">MINIMINES</span>
          <span className="text-sm font-light text-muted-foreground ml-2">ERP</span>
        </div>
        <div className="mt-8 flex-1 flex flex-col">
          <nav className="flex-1 px-2 pb-4 space-y-1">
            <Link
              href="/"
              className="bg-primary/10 text-primary group flex items-center px-2 py-2 text-sm font-medium rounded-md"
            >
              <Home className="mr-3 flex-shrink-0 h-5 w-5 text-primary" />
              Overview
            </Link>
            
            <Link
              href="/purchase"
              className="text-foreground hover:bg-muted group flex items-center px-2 py-2 text-sm font-medium rounded-md"
            >
              <ShoppingCart className="text-muted-foreground group-hover:text-foreground mr-3 flex-shrink-0 h-5 w-5" />
              Purchase & Procurement
            </Link>

            <Link
              href="/stores"
              className="text-foreground hover:bg-muted group flex items-center px-2 py-2 text-sm font-medium rounded-md"
            >
              <PackageSearch className="text-muted-foreground group-hover:text-foreground mr-3 flex-shrink-0 h-5 w-5" />
              Stores & Logistics
            </Link>

            <Link
              href="/spoke"
              className="text-foreground hover:bg-muted group flex items-center px-2 py-2 text-sm font-medium rounded-md"
            >
              <Factory className="text-muted-foreground group-hover:text-foreground mr-3 flex-shrink-0 h-5 w-5" />
              SPOKE (Mechanical)
            </Link>

            <Link
              href="/phub"
              className="text-foreground hover:bg-muted group flex items-center px-2 py-2 text-sm font-medium rounded-md"
            >
              <Beaker className="text-muted-foreground group-hover:text-foreground mr-3 flex-shrink-0 h-5 w-5" />
              P-HUB (Chemical)
            </Link>

            <Link
              href="/qaqc"
              className="text-foreground hover:bg-muted group flex items-center px-2 py-2 text-sm font-medium rounded-md"
            >
              <Microscope className="text-muted-foreground group-hover:text-foreground mr-3 flex-shrink-0 h-5 w-5" />
              QA / QC Lab
            </Link>

            <Link
              href="/sales"
              className="text-foreground hover:bg-muted group flex items-center px-2 py-2 text-sm font-medium rounded-md"
            >
              <Briefcase className="text-muted-foreground group-hover:text-foreground mr-3 flex-shrink-0 h-5 w-5" />
              Sales & Export
            </Link>

            <Link
              href="/accounts"
              className="text-foreground hover:bg-muted group flex items-center px-2 py-2 text-sm font-medium rounded-md"
            >
              <Calculator className="text-muted-foreground group-hover:text-foreground mr-3 flex-shrink-0 h-5 w-5" />
              Accounts & Finance
            </Link>
          </nav>
        </div>
        <div className="flex-shrink-0 flex border-t border-border p-4">
          <Link href="/settings" className="flex-shrink-0 w-full group block">
            <div className="flex items-center">
              <div>
                <Settings className="inline-block h-6 w-6 rounded-full text-muted-foreground" />
              </div>
              <div className="ml-3">
                <p className="text-sm font-medium text-foreground">Settings</p>
              </div>
            </div>
          </Link>
        </div>
      </div>
    </div>
  )
}
