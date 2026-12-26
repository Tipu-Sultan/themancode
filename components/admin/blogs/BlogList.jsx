'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Skeleton } from '@/components/ui/skeleton';
import Link from 'next/link';
import { useToast } from '@/hooks/use-toast';
import { Trash2, Loader2 } from 'lucide-react';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from '@/components/ui/alert-dialog';

const fadeInUp = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.5, ease: 'easeOut' }
};

export default function BlogList() {
  const [blogs, setBlogs] = useState([]); // Changed to `blogs`
  const [loading, setLoading] = useState(true);
  const [deletingId, setDeletingId] = useState(null); // Renamed for clarity
  const [blogToDelete, setBlogToDelete] = useState(null);
  const { toast } = useToast();

  useEffect(() => {
    const fetchBlogs = async () => { // Changed to `fetchBlogs`
      try {
        const res = await fetch('/api/admin/blog'); // Corrected endpoint to `/blogs`
        const data = await res.json();
        if (res.ok) {
          setBlogs(data);
        } else {
          toast({ title: 'Error', description: data.message || 'Failed to fetch blogs', variant: 'destructive' });
        }
      } catch (error) {
        toast({ title: 'Error', description: 'An error occurred while fetching blogs', variant: 'destructive' });
      } finally {
        setLoading(false);
      }
    };
    fetchBlogs();
  }, [toast]);

  const handleDelete = async (blogId) => {

    setDeletingId(blogId);
    try {
      const res = await fetch(`/api/admin/blog/${blogId}`, { // Corrected endpoint to `/blogs`
        method: 'DELETE',
      });
      const data = await res.json();

      if (res.ok) {
        setBlogs((prev) => prev.filter(blog => blog._id !== blogId));
        toast({ title: 'Success', description: 'Blog deleted successfully!' });
      } else {
        toast({ title: 'Error', description: data.message || 'Failed to delete blog', variant: 'destructive' });
      }
    } catch (error) {
      toast({ title: 'Error', description: 'An error occurred while deleting the blog', variant: 'destructive' });
    } finally {
      setDeletingId(null);
    }
  };

  if (loading) {
    return (
      <div className="space-y-6">
        {[...Array(3)].map((_, index) => (
          <Skeleton key={index} className="h-24 w-full" />
        ))}
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {blogs.length === 0 ? (
        <motion.p variants={fadeInUp} initial="initial" animate="animate" className="text-muted-foreground">
          No blogs found. Start by creating one!
        </motion.p>
      ) : (
        blogs.map((blog, index) => ( // Changed to `blogs`
          <motion.div
            key={blog._id}
            variants={fadeInUp}
            initial="initial"
            animate="animate"
            transition={{ delay: index * 0.1 }}
          >
            <Card>
              <CardContent className="p-6">
                <div className="flex justify-between items-center gap-4">
                  <div className="min-w-0 break-words">
                    <h2 className="text-xl font-semibold">{blog.title}</h2>
                    <p className="text-muted-foreground">{blog.excerpt.slice(0, 47) + "..."}</p> {/* Changed `description` to `excerpt` */}
                    <p className="text-sm text-muted-foreground">Category: {blog.category}</p>
                  </div>
                  <div className="flex shrink-0 gap-2">
                    <Link href={`/admin/blogs/${blog._id}`}> {/* Corrected edit path */}
                      <Button variant="outline">Edit</Button>
                    </Link>
                    <Button
                      variant="outline"
                      size="icon"
                      onClick={() => setBlogToDelete(blog)}
                      disabled={deletingId === blog._id}
                      aria-label={`Delete blog: ${blog.title}`}
                    >
                      {deletingId === blog._id ? (
                        <Loader2 className="h-4 w-4 animate-spin" />
                      ) : (
                        <Trash2 className="h-4 w-4" />
                      )}
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        ))
      )}

      <AlertDialog
        open={!!blogToDelete}
        onOpenChange={(open) => {
          if (!open) setBlogToDelete(null);
        }}
      >
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Delete this blog?</AlertDialogTitle>
            <AlertDialogDescription>
              &ldquo;{blogToDelete?.title}&rdquo; will be permanently deleted. This
              action cannot be undone.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction
              onClick={() => {
                const blogId = blogToDelete?._id;
                setBlogToDelete(null);
                if (blogId) handleDelete(blogId);
              }}
              className="bg-red-600 hover:bg-red-700"
            >
              Delete
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}