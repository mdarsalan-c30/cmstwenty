"use client"

import { Settings, Users, Database, Shield, Bell } from "lucide-react"

export default function SettingsPage() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">System Settings</h1>
          <p className="text-muted-foreground mt-1">Manage ERP preferences, users, and API integrations.</p>
        </div>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        <div className="rounded-xl border bg-card text-card-foreground shadow">
          <div className="flex items-center gap-4 border-b p-6">
            <div className="p-2 bg-primary/10 rounded-full">
              <Database className="h-6 w-6 text-primary" />
            </div>
            <div>
              <h3 className="font-semibold text-lg">ERPNext Integration</h3>
              <p className="text-sm text-muted-foreground">Manage Frappe cloud database connection.</p>
            </div>
          </div>
          <div className="p-6 space-y-4">
            <div className="space-y-1">
              <p className="text-sm font-medium">API Base URL</p>
              <p className="text-sm text-muted-foreground bg-muted p-2 rounded border font-mono">https://minimines.frappe.cloud</p>
            </div>
            <div className="flex justify-between items-center text-sm">
              <span className="font-medium">Connection Status</span>
              <span className="px-2 py-1 bg-yellow-100 text-yellow-700 rounded-full text-xs font-semibold">Pending API Keys</span>
            </div>
          </div>
        </div>

        <div className="rounded-xl border bg-card text-card-foreground shadow">
          <div className="flex items-center gap-4 border-b p-6">
            <div className="p-2 bg-primary/10 rounded-full">
              <Users className="h-6 w-6 text-primary" />
            </div>
            <div>
              <h3 className="font-semibold text-lg">User Management</h3>
              <p className="text-sm text-muted-foreground">Roles and permissions across departments.</p>
            </div>
          </div>
          <div className="p-6 space-y-4">
            <div className="flex justify-between items-center text-sm border-b pb-2">
              <span className="font-medium">Admin / Finance</span>
              <span className="text-muted-foreground">2 Users</span>
            </div>
            <div className="flex justify-between items-center text-sm border-b pb-2">
              <span className="font-medium">Production (SPOKE/PHUB)</span>
              <span className="text-muted-foreground">14 Users</span>
            </div>
            <div className="flex justify-between items-center text-sm border-b pb-2">
              <span className="font-medium">QA / QC Lab</span>
              <span className="text-muted-foreground">3 Users</span>
            </div>
          </div>
        </div>

        <div className="rounded-xl border bg-card text-card-foreground shadow">
          <div className="flex items-center gap-4 border-b p-6">
            <div className="p-2 bg-primary/10 rounded-full">
              <Shield className="h-6 w-6 text-primary" />
            </div>
            <div>
              <h3 className="font-semibold text-lg">Security & Access</h3>
              <p className="text-sm text-muted-foreground">Manage Two-Factor Authentication and session limits.</p>
            </div>
          </div>
          <div className="p-6">
            <p className="text-sm text-muted-foreground">Coming soon in phase 6.</p>
          </div>
        </div>
      </div>
    </div>
  )
}
