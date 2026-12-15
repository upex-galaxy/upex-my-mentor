import type { SupabaseClient } from '@supabase/supabase-js'
import type { Database } from '@/types/supabase'
import { fetchVerifiedMentors, type MentorListQuery, type MentorListResult } from '@/adapters/supabase/mentors'

export async function listMentors(
  supabase: SupabaseClient<Database>,
  query: MentorListQuery
): Promise<MentorListResult> {
  return fetchVerifiedMentors(supabase, query)
}

export type { MentorListQuery, MentorListResult }
