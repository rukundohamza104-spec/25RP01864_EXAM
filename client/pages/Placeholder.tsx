import { useNavigate } from "react-router-dom";
import { ChevronLeft, Zap } from "lucide-react";

interface PlaceholderProps {
  title: string;
  description: string;
  featureName: string;
}

export default function Placeholder({
  title,
  description,
  featureName,
}: PlaceholderProps) {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-gradient-to-b from-white via-purple-50 to-white flex flex-col">
      {/* Header */}
      <div className="sticky top-0 z-30 bg-white border-b border-muted">
        <div className="px-4 py-4 flex items-center gap-3 max-w-md mx-auto">
          <button
            onClick={() => navigate(-1)}
            className="p-2 hover:bg-muted rounded-lg transition-colors"
          >
            <ChevronLeft className="w-6 h-6 text-slate-800" />
          </button>
          <h1 className="text-lg font-semibold text-slate-800">{title}</h1>
        </div>
      </div>

      {/* Content */}
      <div className="flex-1 flex items-center justify-center px-4">
        <div className="text-center max-w-md">
          <div className="mb-6 inline-block">
            <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center">
              <Zap className="w-8 h-8 text-primary" />
            </div>
          </div>

          <h2 className="text-2xl font-bold text-slate-800 mb-2">
            {featureName}
          </h2>

          <p className="text-muted-foreground mb-6">{description}</p>

          <div className="bg-blue-50 border-2 border-primary/20 rounded-xl p-4 text-left">
            <p className="text-sm font-semibold text-slate-800 mb-2">
              Ready to generate this?
            </p>
            <p className="text-xs text-muted-foreground mb-4">
              Continue the conversation with more details about what you'd like this page to do, and we'll build it out with the same level of interactivity and polish.
            </p>
            <ul className="text-xs space-y-1 text-slate-700">
              <li>• Describe the key features</li>
              <li>• Any specific interactions?</li>
              <li>• Data you want to show?</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
