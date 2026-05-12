import { createClient } from "@/utils/supabase/server"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { notFound } from "next/navigation"

export default async function ClientDetailPage(props: { params: Promise<{ id: string }> }) {
  const params = await props.params;
  const supabase = await createClient()
  
  const { data: client, error: clientError } = await supabase
    .from("clients")
    .select("*")
    .eq("id", params.id)
    .single()

  if (clientError || !client) {
    notFound()
  }

  const { data: sessions } = await supabase
    .from("sessions")
    .select("*")
    .eq("client_id", params.id)
    .order("session_number", { ascending: false })

  return (
    <div className="flex flex-col gap-6 max-w-5xl mx-auto">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-slate-900">{client.name}</h1>
          <p className="text-muted-foreground mt-2">Client Details & Session History</p>
        </div>
        <div className="flex gap-2">
          <Link href="/clients">
            <Button variant="outline">Back to List</Button>
          </Link>
          <Link href={`/sessions/new?client_id=${client.id}`}>
            <Button>Add Session</Button>
          </Link>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card className="md:col-span-1 h-fit">
          <CardHeader>
            <CardTitle>Client Info</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <p className="text-sm font-medium text-muted-foreground">Phone</p>
              <p>{client.phone || "N/A"}</p>
            </div>
            <div>
              <p className="text-sm font-medium text-muted-foreground">Birth Date</p>
              <p>{client.birth_date || "N/A"}</p>
            </div>
            <div>
              <p className="text-sm font-medium text-muted-foreground">Notes</p>
              <p className="whitespace-pre-wrap text-sm">{client.notes || "None"}</p>
            </div>
          </CardContent>
        </Card>

        <div className="md:col-span-2 space-y-4">
          <h2 className="text-xl font-semibold">Sessions ({sessions?.length || 0})</h2>
          
          {sessions?.length ? (
            sessions.map((session) => (
              <Card key={session.id}>
                <CardHeader>
                  <div className="flex justify-between items-start">
                    <div>
                      <CardTitle>Session #{session.session_number}</CardTitle>
                      <CardDescription>{session.date}</CardDescription>
                    </div>
                  </div>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <h4 className="text-sm font-semibold mb-1">Content</h4>
                    <p className="text-sm whitespace-pre-wrap">{session.content}</p>
                  </div>
                  {session.counselor_opinion && (
                    <div className="bg-blue-50 p-4 rounded-md">
                      <h4 className="text-sm font-semibold mb-1 text-blue-900">Counselor's Opinion</h4>
                      <p className="text-sm whitespace-pre-wrap text-blue-800">{session.counselor_opinion}</p>
                    </div>
                  )}
                </CardContent>
              </Card>
            ))
          ) : (
            <Card>
              <CardContent className="py-8 text-center text-muted-foreground">
                No sessions recorded yet.
              </CardContent>
            </Card>
          )}
        </div>
      </div>
    </div>
  )
}
