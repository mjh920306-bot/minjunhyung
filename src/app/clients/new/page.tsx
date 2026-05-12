import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { createClientRecord } from "@/app/actions"
import Link from "next/link"

export default function NewClientPage() {
  return (
    <div className="max-w-2xl mx-auto flex flex-col gap-6">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold tracking-tight text-slate-900">Add New Client</h1>
        <Link href="/clients">
          <Button variant="outline">Cancel</Button>
        </Link>
      </div>

      <form action={createClientRecord} className="space-y-6 bg-white p-6 rounded-lg border">
        <div className="space-y-2">
          <Label htmlFor="name">Name</Label>
          <Input id="name" name="name" required />
        </div>
        
        <div className="grid grid-cols-2 gap-4">
          <div className="space-y-2">
            <Label htmlFor="phone">Phone Number</Label>
            <Input id="phone" name="phone" />
          </div>
          <div className="space-y-2">
            <Label htmlFor="birth_date">Birth Date</Label>
            <Input id="birth_date" name="birth_date" type="date" />
          </div>
        </div>

        <div className="space-y-2">
          <Label htmlFor="notes">Notes / Special Traits</Label>
          <Textarea id="notes" name="notes" placeholder="Any specific details..." className="min-h-[100px]" />
        </div>

        <Button type="submit" className="w-full">Create Client</Button>
      </form>
    </div>
  )
}
