"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { Mentor } from "@/types";
import { Card, CardContent, CardFooter } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Star } from "lucide-react";
import { formatSkillLabel } from "@/features/mentor-discovery";

interface MentorCardProps {
  mentor: Mentor;
}

function isSvgUrl(url: string): boolean {
  return url.includes(".svg") || url.includes("/svg") || url.includes("dicebear.com");
}

function formatReviewsCount(totalReviews: number): string {
  if (totalReviews <= 0) return "Sin reseñas";
  if (totalReviews === 1) return "1 reseña";
  return `${totalReviews} reseñas`;
}

export function MentorCard({ mentor }: MentorCardProps) {
  const { profile } = mentor;
  const [imageError, setImageError] = useState(false);

  return (
    <Card
      data-testid="mentorCard"
      className="flex h-full flex-col overflow-hidden hover:shadow-lg transition-shadow"
    >
      <CardContent className="flex flex-1 flex-col p-5">
        <div className="flex items-start gap-4 mb-4">
          {mentor.photoUrl && !imageError ? (
            <div
              data-testid="avatar_image"
              className="relative h-14 w-14 shrink-0 rounded-full overflow-hidden bg-muted"
            >
              <Image
                src={mentor.photoUrl}
                alt={mentor.name}
                fill
                className="object-cover"
                unoptimized={isSvgUrl(mentor.photoUrl)}
                onError={() => setImageError(true)}
              />
            </div>
          ) : (
            <div
              data-testid="avatar_fallback"
              className="h-14 w-14 shrink-0 rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center text-white text-xl font-bold"
            >
              {mentor.name.charAt(0)}
            </div>
          )}

          <div className="flex-1 min-w-0">
            <h3
              data-testid="name_text"
              title={mentor.name}
              className="font-semibold text-base sm:text-lg truncate"
            >
              {mentor.name}
            </h3>
            <div
              data-testid="rating_display"
              className="flex items-center mt-1 text-sm text-muted-foreground"
            >
              <Star className="h-4 w-4 fill-yellow-400 text-yellow-400 mr-1 shrink-0" />
              <span className="font-medium text-foreground">
                {profile.averageRating > 0 ? profile.averageRating.toFixed(1) : "—"}
              </span>
              <span className="mx-1.5">•</span>
              <span data-testid="reviews_count" className="truncate">
                {formatReviewsCount(profile.totalReviews)}
              </span>
            </div>
          </div>
        </div>

        <p
          data-testid="description_text"
          className="text-sm text-muted-foreground line-clamp-3 mb-4"
        >
          {mentor.description || "Mentor verificado disponible para sesiones 1-a-1."}
        </p>

        <div data-testid="skills_container" className="flex flex-wrap gap-1.5 mb-4">
          {profile.specialties.slice(0, 3).map((skill) => {
            const label = formatSkillLabel(skill);
            return (
              <Badge
                key={skill}
                variant="secondary"
                data-testid="skill_badge"
                title={label}
                className="max-w-[150px] truncate"
              >
                {label}
              </Badge>
            );
          })}
          {profile.specialties.length > 3 && (
            <Badge variant="outline" data-testid="skill_badge">
              +{profile.specialties.length - 3}
            </Badge>
          )}
        </div>

        <div className="mt-auto pt-3 border-t border-border/60 flex items-center justify-between text-sm">
          <span data-testid="experience_text" className="text-muted-foreground">
            {profile.yearsOfExperience
              ? `${profile.yearsOfExperience} años exp.`
              : "Mentor verificado"}
          </span>
          <span
            data-testid="hourly_rate_text"
            className="font-bold text-lg text-link whitespace-nowrap"
          >
            ${profile.hourlyRate}/hr
          </span>
        </div>
      </CardContent>

      <CardFooter className="p-5 pt-0">
        <Button asChild className="w-full">
          <Link href={`/mentors/${mentor.id}`} data-testid="view_profile_button">
            Ver Perfil
          </Link>
        </Button>
      </CardFooter>
    </Card>
  );
}
