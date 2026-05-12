"use server"

import { revalidatePath } from "next/cache"
import { createClient } from "@/utils/supabase/server"
import { redirect } from "next/navigation"

export async function createClientRecord(formData: FormData) {
  const supabase = await createClient()
  
  const name = formData.get("name") as string
  const phone = formData.get("phone") as string
  const birth_date = formData.get("birth_date") as string
  const notes = formData.get("notes") as string
  
  const { data, error } = await supabase
    .from("clients")
    .insert([
      { name, phone, birth_date, notes }
    ])
    .select()
    
  if (error) {
    console.error(error)
    throw new Error("Failed to create client")
  }

  revalidatePath("/clients")
  redirect("/clients")
}

export async function createSessionRecord(formData: FormData) {
  const supabase = await createClient()
  
  const client_id = formData.get("client_id") as string
  const session_number = parseInt(formData.get("session_number") as string)
  const content = formData.get("content") as string
  const counselor_opinion = formData.get("counselor_opinion") as string
  const date = formData.get("date") as string
  
  const { data, error } = await supabase
    .from("sessions")
    .insert([
      { client_id, session_number, content, counselor_opinion, date }
    ])
    .select()
    
  if (error) {
    console.error(error)
    throw new Error("Failed to create session")
  }

  revalidatePath(`/clients/${client_id}`)
  redirect(`/clients/${client_id}`)
}
