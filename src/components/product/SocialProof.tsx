import { Star, Users, Flame } from "lucide-react";

export function SocialProof() {
  return (
    <div className="flex flex-wrap items-center justify-center gap-3 sm:gap-5 py-2 text-xs sm:text-sm text-muted-foreground">
      {/* Rating */}
      <div className="flex items-center gap-1.5">
        <Star size={14} className="text-yellow-500 fill-yellow-500" />
        <span className="font-medium text-foreground">4,8</span>
        <span>/5</span>
      </div>
      
      {/* Reviews count */}
      <div className="flex items-center gap-1.5">
        <Users size={14} className="text-muted-foreground" />
        <span>+1.200 avaliações</span>
      </div>
      
      {/* Units sold */}
      <div className="flex items-center gap-1.5">
        <Flame size={14} className="text-muted-foreground" />
        <span>+3.500 vendidos</span>
      </div>
    </div>
  );
}
