import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { createSessionRecord } from "@/app/actions"
import Link from "next/link"

export default async function NewSessionPage(props: { searchParams: Promise<{ client_id: string }> }) {
  const searchParams = await props.searchParams;
  const clientId = searchParams.client_id;

  return (
    <div className="max-w-3xl mx-auto flex flex-col gap-6">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold tracking-tight text-slate-900">Log New Session</h1>
        <Link href={`/clients/${clientId}`}>
          <Button variant="outline">Cancel</Button>
        </Link>
      </div>

      <form action={createSessionRecord} className="space-y-6 bg-white p-6 rounded-lg border">
        <input type="hidden" name="client_id" value={clientId} />
        
        <div className="grid grid-cols-2 gap-4">
          <div className="space-y-2">
            <Label htmlFor="session_number">Session Number</Label>
            <Input id="session_number" name="session_number" type="number" min="1" required />
          </div>
          <div className="space-y-2">
            <Label htmlFor="date">Session Date</Label>
            <Input id="date" name="date" type="date" required defaultValue={new Date().toISOString().split('T')[0]} />
          </div>
        </div>

        <div className="space-y-2">
          <Label htmlFor="content">Session Content</Label>
          <Textarea 
            id="content" 
            name="content" 
            required 
            placeholder="Detailed notes on what was discussed..." 
            className="min-h-[150px]" 
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="counselor_opinion">Counselor's Opinion / Evaluation</Label>
          <Textarea 
            id="counselor_opinion" 
            name="counselor_opinion" 
            placeholder="Professional assessment and next steps..." 
            className="min-h-[100px]" 
          />
        </div>

        <Button type="submit" className="w-full">Save Session Record</Button>
      </form>
    </div>
  )
}
