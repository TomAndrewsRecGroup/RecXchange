"use client";
import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import Link from 'next/link';
import Image from 'next/image';
import { useParams } from 'next/navigation';

interface BlogPost {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  content: string;
  publishedAt: string;
  category: string;
  author: string;
  imageUrl?: string;
  tags: string[];
}

export default function BlogPostPage() {
  const params = useParams();
  const slug = params?.slug as string;
  
  const [post, setPost] = useState<BlogPost | null>(null);
  const [relatedPosts, setRelatedPosts] = useState<BlogPost[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (slug) {
      fetchPost();
    }
  }, [slug]);

  const fetchPost = async () => {
    setLoading(true);
    try {
      // Fetch all posts
      const response = await fetch('/api/blog');
      const data = await response.json();
      
      // Find the post by slug
      const foundPost = data.posts.find((p: BlogPost) => p.slug === slug);
      setPost(foundPost || null);
      
      // Get related posts (same category, exclude current)
      if (foundPost) {
        const related = data.posts
          .filter((p: BlogPost) => p.category === foundPost.category && p.slug !== slug)
          .slice(0, 3);
        setRelatedPosts(related);
      }
    } catch (error) {
      console.error('Failed to fetch post:', error);
    } finally {
      setLoading(false);
    }
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-GB', {
      day: 'numeric',
      month: 'long',
      year: 'numeric'
    });
  };

  // Generate Article schema for each blog post
  const getArticleSchema = (post: BlogPost) => ({
    "@context": "https://schema.org",
    "@type": "Article",
    "headline": post.title,
    "description": post.excerpt,
    "image": post.imageUrl || "https://haaqtnq6favvrbuh.public.blob.vercel-storage.com/REX-Icon-GW-Small-25.png",
    "datePublished": post.publishedAt,
    "dateModified": post.publishedAt,
    "author": {
      "@type": "Person",
      "name": post.author
    },
    "publisher": {
      "@type": "Organization",
      "name": "RecXchange",
      "logo": {
        "@type": "ImageObject",
        "url": "https://haaqtnq6favvrbuh.public.blob.vercel-storage.com/REX-Icon-GW-Small-25.png",
        "width": 512,
        "height": 512
      }
    },
    "mainEntityOfPage": {
      "@type": "WebPage",
      "@id": `https://recxchange.io/blog/${post.slug}`
    },
    "articleSection": post.category,
    "keywords": post.tags.join(", "),
    "wordCount": post.content.split(' ').length,
    "about": {
      "@type": "Thing",
      "name": "Split Fee Recruitment"
    },
    "mentions": [
      {
        "@type": "SoftwareApplication",
        "name": "RecXchange",
        "url": "https://app.recxchange.io"
      }
    ]
  });

  if (loading) {
    return (
      <div className="min-h-screen py-20 px-6">
        <div className="max-w-[1200px] mx-auto text-center py-20">
          <div className="inline-block w-8 h-8 border-4 border-rx-hairline border-t-rx-petrol rounded-full animate-spin"></div>
          <p className="text-rx-soft mt-4">Loading post...</p>
        </div>
      </div>
    );
  }

  if (!post) {
    return (
      <div className="min-h-screen py-20 px-6">
        <div className="max-w-[1200px] mx-auto">
          <div className="border border-rx-hairline bg-rx-surface p-12 rounded-xl text-center">
            <h1 className="text-3xl font-bold text-rx-ink mb-4">Post Not Found</h1>
            <p className="text-rx-soft mb-8">The blog post you're looking for doesn't exist.</p>
            <Link
              href="/blog"
              className="rx2-btn"
            >
              ← Back to Blog
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(getArticleSchema(post)) }}
      />
      
      <div className="min-h-screen py-20 px-6">
        <article className="max-w-[1200px] mx-auto">
          {/* Back Button */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="mb-8"
          >
            <Link
              href="/blog"
              className="inline-flex items-center gap-2 text-rx-petrol hover:underline transition-colors text-sm font-bold"
            >
              ← Back to Blog
            </Link>
          </motion.div>

          {/* Post Header */}
          <motion.header
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-12"
          >
            <div className="inline-block px-4 py-2 rounded-full bg-rx-mint border border-rx-hairline text-rx-petrol text-xs font-bold mb-6">
              {post.category}
            </div>
            
            <h1 className="text-4xl md:text-5xl font-bold text-rx-ink mb-6 leading-tight">
              {post.title}
            </h1>
            
            <div className="flex items-center gap-4 text-sm text-rx-soft">
              <span className="font-bold text-rx-petrol">{post.author}</span>
              <span>•</span>
              <time dateTime={post.publishedAt}>{formatDate(post.publishedAt)}</time>
            </div>
          </motion.header>

          {/* Featured Image */}
          {post.imageUrl && (
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="mb-12 rounded-xl overflow-hidden"
            >
              <Image
                src={post.imageUrl}
                alt={post.title}
                width={1200}
                height={400}
                className="w-full h-[400px] object-cover"
                priority
              />
            </motion.div>
          )}

          {/* Post Content */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="border border-rx-hairline bg-rx-surface p-10 rounded-xl mb-12"
          >
            <div 
              className="max-w-[70ch] text-lg leading-relaxed text-rx-ink [&_h2]:mb-4 [&_h2]:mt-8 [&_h2]:text-2xl [&_h2]:font-bold [&_h3]:mb-3 [&_h3]:mt-6 [&_h3]:text-xl [&_h3]:font-bold [&_p]:mb-4 [&_a]:text-rx-petrol [&_a]:underline [&_ul]:my-4 [&_ul]:list-disc [&_ul]:pl-6 [&_ol]:my-4 [&_ol]:list-decimal [&_ol]:pl-6 [&_li]:mb-2 [&_blockquote]:border-l-4 [&_blockquote]:border-rx-coral [&_blockquote]:pl-4"
              dangerouslySetInnerHTML={{ __html: post.content }}
            />

            {/* Tags */}
            {post.tags.length > 0 && (
              <div className="mt-8 pt-8 border-t border-rx-hairline">
                <div className="flex flex-wrap gap-2">
                  {post.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-3 py-1 rounded-full bg-rx-mint text-rx-soft text-xs"
                    >
                      #{tag}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </motion.div>

          {/* CTA Section */}
          <motion.section
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="border border-rx-hairline bg-rx-surface p-10 rounded-xl text-center mb-12"
          >
            <h2 className="text-2xl font-bold text-rx-ink mb-4">Ready to Start Earning?</h2>
            <p className="text-rx-soft mb-6 max-w-3xl mx-auto">
              Join 15,000+ recruiters partnering on placements. Split fees up to 70% with zero platform fees.
            </p>
            <div className="flex gap-4 justify-center flex-wrap">
              <Link
                href="/pricing"
                className="rx2-btn"
              >
                View Pricing
              </Link>
              <Link
                href="/faq"
                className="rx2-btn rx2-btn-quiet"
              >
                Learn More
              </Link>
            </div>
          </motion.section>

          {/* Related Posts */}
          {relatedPosts.length > 0 && (
            <motion.section
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="mb-12"
            >
              <h2 className="text-2xl font-bold text-rx-ink mb-8 flex items-center gap-3">
                <span className="w-2 h-2 rounded-full bg-rx-coral" />
                Related Posts
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {relatedPosts.map((relatedPost) => (
                  <Link
                    key={relatedPost.id}
                    href={`/blog/${relatedPost.slug}`}
                    className="border border-rx-hairline bg-rx-surface p-6 rounded-xl hover:border-rx-petrol transition-all group"
                  >
                    <div className="inline-block px-3 py-1 rounded-full bg-rx-mint border border-rx-hairline text-rx-petrol text-[13px] font-bold mb-3">
                      {relatedPost.category}
                    </div>
                    <h3 className="text-lg font-bold text-rx-ink mb-2 group-hover:text-rx-petrol transition-colors">
                      {relatedPost.title}
                    </h3>
                    <p className="text-rx-soft text-sm line-clamp-2">
                      {relatedPost.excerpt}
                    </p>
                  </Link>
                ))}
              </div>
            </motion.section>
          )}
        </article>
      </div>
    </>
  );
}
