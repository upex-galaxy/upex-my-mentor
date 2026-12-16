import type { SupabaseClient } from '@supabase/supabase-js'
import type { Mentor } from '@/types'
import type { Database } from '@/types/supabase'

type ProfileRow = Database['public']['Tables']['profiles']['Row']

export interface MentorListQuery {
  keyword: string
  skills: string[]
  cursor?: string
  pageSize: number
}

export interface MentorListResult {
  mentors: Mentor[]
  hasNextPage: boolean
  nextCursor?: string
  allSkills: string[]
  hasNoMentorsInSystem: boolean
  hasError: boolean
}

function transformToMentor(profile: ProfileRow): Mentor {
  return {
    id: profile.id,
    email: profile.email ?? '',
    name: profile.name ?? '',
    role: 'mentor',
    photoUrl: profile.photo_url || undefined,
    description: profile.description || undefined,
    createdAt: new Date(profile.created_at ?? Date.now()),
    profile: {
      userId: profile.id,
      specialties: profile.specialties || [],
      hourlyRate: profile.hourly_rate || 0,
      linkedinUrl: profile.linkedin_url || undefined,
      githubUrl: profile.github_url || undefined,
      isVerified: profile.is_verified || false,
      averageRating: profile.average_rating || 0,
      totalReviews: profile.total_reviews || 0,
      yearsOfExperience: profile.years_of_experience || 0,
    },
  }
}

function applyCursorFilter<T extends {
  is: (col: string, val: null) => T
  gt: (col: string, val: string) => T
  or: (filter: string) => T
}>(query: T, cursor?: string): T {
  if (!cursor) return query
  const [cursorRating, cursorId] = cursor.split(':')
  const ratingNum = Number.parseFloat(cursorRating)

  if (Number.isNaN(ratingNum) || cursorRating === 'null') {
    return query.is('average_rating', null).gt('id', cursorId)
  }
  if (ratingNum === 0) {
    return query.or(`and(average_rating.eq.0,id.gt.${cursorId}),average_rating.is.null`)
  }
  return query.or(
    `average_rating.lt.${cursorRating},and(average_rating.eq.${cursorRating},id.gt.${cursorId}),average_rating.is.null`
  )
}

export async function fetchVerifiedMentors(
  supabase: SupabaseClient<Database>,
  input: MentorListQuery
): Promise<MentorListResult> {
  const { keyword, skills, cursor, pageSize } = input

  let mentorsResult
  if (keyword) {
    let searchQuery = supabase.rpc('search_mentors_by_keyword', {
      search_keyword: keyword,
    })
    if (skills.length > 0) {
      searchQuery = searchQuery.contains('specialties', skills)
    }
    searchQuery = applyCursorFilter(searchQuery.limit(pageSize + 1), cursor)
    mentorsResult = await searchQuery
  } else {
    let mentorQuery = supabase
      .from('profiles')
      .select('*')
      .eq('role', 'mentor')
      .eq('is_verified', true)

    if (skills.length > 0) {
      mentorQuery = mentorQuery.contains('specialties', skills)
    }
    mentorQuery = applyCursorFilter(
      mentorQuery
        .order('average_rating', { ascending: false, nullsFirst: false })
        .order('id', { ascending: true })
        .limit(pageSize + 1),
      cursor
    )
    mentorsResult = await mentorQuery
  }

  const [
    { data: skillsData, error: skillsError },
    { count: totalVerifiedMentors, error: countError },
  ] = await Promise.all([
    supabase.rpc('get_all_unique_skills'),
    supabase
      .from('profiles')
      .select('*', { count: 'exact', head: true })
      .eq('role', 'mentor')
      .eq('is_verified', true),
  ])

  const { data: mentorsData, error: mentorsError } = mentorsResult
  const hasError = Boolean(mentorsError || skillsError || countError)

  if (hasError) {
    console.error('Error fetching mentors:', mentorsError || skillsError || countError)
  }

  const allFetchedMentors = (mentorsData || []).map(transformToMentor)
  const hasNextPage = allFetchedMentors.length > pageSize
  const mentors = hasNextPage ? allFetchedMentors.slice(0, pageSize) : allFetchedMentors
  const lastMentor = mentors[mentors.length - 1]
  const nextCursor = lastMentor
    ? `${lastMentor.profile.averageRating}:${lastMentor.id}`
    : undefined

  return {
    mentors,
    hasNextPage,
    nextCursor,
    allSkills: skillsData || [],
    hasNoMentorsInSystem: (totalVerifiedMentors ?? 0) === 0,
    hasError,
  }
}
