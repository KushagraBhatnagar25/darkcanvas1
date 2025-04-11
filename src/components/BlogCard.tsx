import { Link } from "react-router-dom";
import { Calendar, Eye, FileText } from "lucide-react";
import { formatDistanceToNow } from "date-fns";

type BlogCardProps = {
  id: string;
  title: string;
  excerpt: string;
  featured_image: string | null;
  published_at: string | null;
  slug: string;
  views?: number;
};

export function BlogCard({
  id,
  title,
  excerpt,
  featured_image,
  published_at,
  slug,
  views = 0
}: BlogCardProps) {
  return (
    <Link to={`/blog/${id}`} className="group">
      <div className="bg-dark-200 border border-olive/10 rounded-lg overflow-hidden hover:border-olive/20 transition-all duration-300 h-full">
        <div className="aspect-video relative overflow-hidden">
          {featured_image ? (
            <img
              src={featured_image}
              alt={title}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
            />
          ) : (
            <div className="w-full h-full bg-dark-300 flex items-center justify-center">
              <FileText className="w-12 h-12 text-olive/30" />
            </div>
          )}
        </div>
        <div className="p-6">
          <h3 className="text-xl font-semibold text-white mb-3 group-hover:text-olive transition-colors">
            {title}
          </h3>
          <p className="text-olive-light text-sm mb-4 line-clamp-2">
            {excerpt}
          </p>
          <div className="flex items-center justify-between text-xs text-olive-light/70">
            <div className="flex items-center gap-2">
              <Calendar size={14} />
              <span>
                {published_at
                  ? formatDistanceToNow(new Date(published_at), { addSuffix: true })
                  : "Draft"}
              </span>
            </div>
            <div className="flex items-center gap-2">
              <Eye size={14} />
              <span>{views} views</span>
            </div>
          </div>
        </div>
      </div>
    </Link>
  );
} 