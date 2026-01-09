import { notFound } from 'next/navigation';
import { getPostBySlug, getPosts } from '@/lib/api';
import { formatDate } from '@/lib/utils';
import { Calendar, Tag } from 'lucide-react';
import type { Metadata } from 'next';
import Breadcrumb from '@/components/ui/Breadcrumb';

export const revalidate = 60;

export async function generateStaticParams() {
  const posts = await getPosts();
  return posts.filter(p => p.is_published).map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: { params: { slug: string } }): Promise<Metadata> {
  const post = await getPostBySlug(params.slug);
  if (!post) return { title: 'Post Not Found' };
  return {
    title: post.meta_title || post.title,
    description: post.meta_description || post.title,
  };
}

export default async function BlogPostPage({ params }: { params: { slug: string } }) {
  const post = await getPostBySlug(params.slug);
  if (!post) notFound();

  // Breadcrumb items
  const breadcrumbItems = [
    { label: 'บทความ', href: '/blog' },
    { label: post.title },
  ];

  return (
    <div className="min-h-screen bg-slate-50">
      <article className="max-w-4xl mx-auto px-4 py-12">
        {/* Breadcrumb */}
        <Breadcrumb items={breadcrumbItems} />

        <div className="bg-white rounded-xl shadow-md p-8 md:p-12">
          <div className="flex items-center gap-2 text-sm text-slate-500 mb-4">
            <Calendar className="h-4 w-4" />
            <span>{formatDate(post.created_at)}</span>
          </div>

          <h1 className="text-4xl md:text-5xl font-bold text-slate-900 mb-6">{post.title}</h1>

          {post.featured_image && (
            <div className="mb-8 -mx-8 md:-mx-12">
              <img src={post.featured_image} alt={post.title} className="w-full h-[400px] object-cover" />
            </div>
          )}

          {post.tags && post.tags.length > 0 && (
            <div className="flex items-center gap-2 flex-wrap mb-8">
              <Tag className="h-4 w-4 text-slate-400" />
              {post.tags.map((tag, idx) => (
                <span key={idx} className="text-sm bg-primary/20 text-primary px-3 py-1 rounded-full">{tag}</span>
              ))}
            </div>
          )}

          <div className="prose prose-lg max-w-none prose-headings:text-slate-900 prose-p:text-slate-700 prose-a:text-primary"
            dangerouslySetInnerHTML={{ __html: post.content }} />
        </div>
      </article>
    </div>
  );
}

