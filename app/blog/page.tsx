import Link from 'next/link';
import { getPosts } from '@/lib/api';
import { formatDate } from '@/lib/utils';
import { Calendar, Tag } from 'lucide-react';
import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Travel Blog & Insights',
  description: 'Tips, guides, and insights for corporate travel and incentive programs.',
};

export const revalidate = 60;

export default async function BlogPage() {
  const posts = await getPosts();

  return (
    <div className="min-h-screen bg-slate-50">
      <section className="bg-gradient-to-r from-primary to-secondary text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Blog & Insights</h1>
          <p className="text-xl opacity-90">Tips and guides for successful corporate travel</p>
        </div>
      </section>

      <section className="py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {posts.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {posts.map((post) => (
                <Link key={post.id} href={`/blog/${post.slug}`} className="group bg-white rounded-xl shadow-md overflow-hidden hover:shadow-xl transition-shadow">
                  {post.featured_image && (
                    <div className="relative h-48 bg-slate-200">
                      <img src={post.featured_image} alt={post.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" />
                    </div>
                  )}
                  <div className="p-6">
                    <div className="flex items-center gap-2 text-sm text-slate-500 mb-3">
                      <Calendar className="h-4 w-4" />
                      <span>{formatDate(post.created_at)}</span>
                    </div>
                    <h3 className="text-xl font-bold text-slate-900 mb-2 group-hover:text-primary">{post.title}</h3>
                    {post.tags && post.tags.length > 0 && (
                      <div className="flex items-center gap-2 flex-wrap mt-3">
                        <Tag className="h-4 w-4 text-slate-400" />
                        {post.tags.slice(0, 3).map((tag, idx) => (
                          <span key={idx} className="text-xs bg-slate-100 text-slate-600 px-2 py-1 rounded">{tag}</span>
                        ))}
                      </div>
                    )}
                  </div>
                </Link>
              ))}
            </div>
          ) : (
            <div className="text-center py-16">
              <p className="text-slate-600">No blog posts available yet.</p>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}

