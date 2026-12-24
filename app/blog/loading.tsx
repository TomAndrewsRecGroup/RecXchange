export default function BlogLoading() {
  return (
    <div className="py-20 px-6">
      <div className="max-w-[1200px] mx-auto">
        {/* Header skeleton */}
        <div className="text-center mb-16 animate-pulse">
          <div className="h-12 bg-rx-mint rounded-lg w-3/4 mx-auto mb-4"></div>
          <div className="h-6 bg-rx-mint rounded-lg w-1/2 mx-auto"></div>
        </div>

        {/* Category filter skeleton */}
        <div className="flex gap-3 mb-12 justify-center animate-pulse">
          {[...Array(5)].map((_, i) => (
            <div key={i} className="h-10 w-32 bg-rx-mint rounded-xl"></div>
          ))}
        </div>

        {/* Posts skeleton */}
        <div className="space-y-6">
          {[...Array(3)].map((_, i) => (
            <div key={i} className="border border-rx-hairline bg-rx-surface p-8 rounded-xl animate-pulse">
              {/* Platform badge */}
              <div className="h-6 w-24 bg-rx-mint rounded-full mb-4"></div>
              
              {/* Content */}
              <div className="space-y-3 mb-4">
                <div className="h-4 bg-rx-mint rounded w-full"></div>
                <div className="h-4 bg-rx-mint rounded w-11/12"></div>
                <div className="h-4 bg-rx-mint rounded w-10/12"></div>
                <div className="h-4 bg-rx-mint rounded w-9/12"></div>
              </div>

              {/* Tags */}
              <div className="flex gap-2 mb-4">
                {[...Array(3)].map((_, j) => (
                  <div key={j} className="h-6 w-20 bg-rx-mint rounded-full"></div>
                ))}
              </div>

              {/* Date */}
              <div className="h-4 w-32 bg-rx-mint rounded"></div>
            </div>
          ))}
        </div>

        {/* Loading indicator */}
        <div className="mt-12 text-center">
          <div className="inline-flex items-center gap-3 text-rx-soft">
            <div className="w-5 h-5 border-2 border-rx-petrol border-t-transparent rounded-full animate-spin"></div>
            <span className="text-sm">Loading posts...</span>
          </div>
        </div>
      </div>
    </div>
  );
}
