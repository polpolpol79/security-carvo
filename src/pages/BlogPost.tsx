import { useParams, Navigate, Link } from 'react-router-dom';
import { blogPosts } from '../data/blogPosts';
import { motion } from 'framer-motion';
import { ArrowLeft, Calendar, Clock, Share2 } from 'lucide-react';
import { Button } from '../components/ui/Button';

export function BlogPost() {
    const { id } = useParams();
    const post = blogPosts.find(p => p.id === id);

    if (!post) {
        return <Navigate to="/" replace />;
    }

    return (
        <article className="min-h-screen pt-24 pb-20 relative overflow-hidden">
            {/* Background Effects */}
            <div className="absolute inset-0 z-0">
                <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-neon-blue/10 rounded-full blur-[120px] -translate-y-1/2 translate-x-1/2"></div>
                <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-purple-500/10 rounded-full blur-[120px] translate-y-1/2 -translate-x-1/2"></div>
            </div>

            <div className="container max-w-4xl px-4 relative z-10">
                {/* Header */}
                <div className="mb-12">
                    <Link to="/" className="inline-flex items-center text-slate-400 hover:text-neon-blue transition-colors mb-8 group">
                        <ArrowLeft className="h-4 w-4 ml-2 group-hover:-translate-x-1 transition-transform" />
                        חזרה לדף הבית
                    </Link>

                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6 }}
                    >
                        <div className="flex items-center gap-6 text-sm text-slate-400 font-mono mb-4">
                            <span className="flex items-center gap-2">
                                <Calendar className="h-4 w-4 text-neon-blue" />
                                {post.date}
                            </span>
                            <span className="flex items-center gap-2">
                                <Clock className="h-4 w-4 text-purple-400" />
                                {post.readTime}
                            </span>
                        </div>

                        <h1 className="text-4xl md:text-5xl font-bold text-white mb-6 leading-tight">
                            {post.title}
                        </h1>

                        <p className="text-xl text-slate-300 leading-relaxed border-r-4 border-neon-blue pr-6 max-w-3xl">
                            {post.excerpt}
                        </p>
                    </motion.div>
                </div>

                {/* Content */}
                <motion.div
                    className="prose prose-invert prose-lg max-w-none 
                    prose-headings:text-white prose-headings:font-bold prose-h2:text-2xl prose-h2:mt-12 prose-h2:mb-6 prose-h2:text-neon-blue/90
                    prose-p:text-slate-300 prose-p:leading-relaxed prose-p:text-lg
                    prose-strong:text-white prose-strong:font-bold
                    prose-ul:list-disc prose-ul:pr-6 prose-li:text-slate-300 prose-li:marker:text-neon-blue
                    prose-ol:list-decimal prose-ol:pr-6 
                    glass-card p-8 md:p-12 rounded-2xl"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.2 }}
                    dangerouslySetInnerHTML={{ __html: post.content }}
                />

                {/* CTA Section */}
                <div className="mt-16 bg-gradient-to-br from-cyber-dark to-navy-900 border border-white/10 rounded-2xl p-8 md:p-12 text-center relative overflow-hidden">
                    <div className="absolute inset-0 bg-neon-blue/5"></div>
                    <div className="relative z-10">
                        <h2 className="text-3xl font-bold text-white mb-4">צריכים עזרה מקצועית?</h2>
                        <p className="text-slate-300 text-lg mb-8 max-w-2xl mx-auto">
                            הצוות של CarvoDefense זמין עבורכם לשיחת ייעוץ דיסקרטית. אל תתמודדו עם זה לבד.
                        </p>
                        <Button
                            variant="primary"
                            size="lg"
                            onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
                            className="text-lg px-10"
                        >
                            <Share2 className="ml-2 h-5 w-5" />
                            תאמו שיחת ייעוץ אישית
                        </Button>
                    </div>
                </div>
            </div>
        </article>
    );
}
