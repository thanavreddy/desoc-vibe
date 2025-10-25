export default function PostCard({post}){
  return (
    <div className="bg-white p-4 rounded shadow-sm">
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 bg-gray-200 rounded-full" />
        <div>
          <div className="font-semibold">{post.authorName}</div>
          <div className="text-xs text-gray-500">@{post.authorHandle}</div>
        </div>
      </div>
      <p className="mt-3 text-gray-800">{post.content}</p>
      <div className="mt-3 flex items-center justify-between text-sm text-gray-600">
        <div className="flex items-center gap-4">
          <button className="px-2 py-1 rounded hover:bg-gray-100">Like ({post.likes})</button>
          <button className="px-2 py-1 rounded hover:bg-gray-100">Share</button>
        </div>
        <div className="text-xs">Token reward: <span className="font-semibold">{post.reward || 0}</span></div>
      </div>
    </div>
  )
}
