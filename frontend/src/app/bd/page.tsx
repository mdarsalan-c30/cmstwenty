import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"

export default function BDPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-foreground">Business Development</h1>
        <p className="text-muted-foreground">Manage target accounts, early prospects, and samples.</p>
      </div>
      
      <div className="grid gap-4 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Target Accounts</CardTitle>
            <CardDescription>Companies to prospect this quarter</CardDescription>
          </CardHeader>
          <CardContent className="space-y-2">
            {["Stark Industries", "Wayne Enterprises", "Oscorp"].map((company) => (
              <div key={company} className="flex justify-between items-center p-4 bg-muted rounded border border-border">
                <span className="font-medium">{company}</span>
                <span className="text-xs bg-primary/20 text-primary px-2 py-1 rounded">Not Contacted</span>
              </div>
            ))}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Sample Tracking</CardTitle>
            <CardDescription>Recent material samples sent out</CardDescription>
          </CardHeader>
          <CardContent className="space-y-2">
            <div className="flex justify-between items-center p-4 bg-muted rounded border border-border">
              <div>
                <p className="font-medium">Sample Pack Alpha</p>
                <p className="text-xs text-muted-foreground">Sent to Stark Industries</p>
              </div>
              <span className="text-xs bg-green-500/20 text-green-500 px-2 py-1 rounded">Delivered</span>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
