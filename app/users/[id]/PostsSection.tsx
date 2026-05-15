import { fetchUserPosts } from '@/lib/api';
import { Post } from '@/types/post';

function PostCard({ post }: { post: Post }) {
  return (
    <article className="p-4 rounded-lg border border-gray-100 bg-gray-50 hover:bg-white hover:border-gray-200 transition-colors">
      <h3 className="text-sm font-semibold text-gray-800 capitalize line-clamp-1">{post.title}</h3>
      <p className="mt-1 text-xs text-gray-500 line-clamp-3 leading-relaxed">{post.body}</p>
    </article>
  );
}

export default async function PostsSection({ userId }: { userId: string }) {
  let posts: Post[] = [];
  try {
    posts = await fetchUserPosts(userId);
  } catch {
    return (
      <section className="mt-6">
        <h2 className="text-sm font-bold uppercase tracking-widest text-gray-400 mb-3">Posts</h2>
        <p className="text-sm text-red-400 bg-red-50 border border-red-100 rounded-lg p-4">Could not load posts.</p>
      </section>
    );
  }

  return (
    <section className="mt-6">
      <div className="flex items-center gap-2 mb-3">
        <h2 className="text-sm font-bold uppercase tracking-widest text-gray-400">Posts</h2>
        <span className="px-2 py-0.5 bg-gray-100 text-gray-600 rounded-full text-xs font-medium">{posts.length}</span>
      </div>
      {posts.length === 0 ? (
        <p className="text-sm text-gray-400 italic">No posts yet.</p>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {posts.map((post) => <PostCard key={post.id} post={post} />)}
        </div>
      )}
    </section>
  );
}