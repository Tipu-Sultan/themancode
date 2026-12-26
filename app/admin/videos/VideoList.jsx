'use client';

import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { useToast } from '@/hooks/use-toast';
import { Trash2, Edit, Loader2 } from 'lucide-react';
import Link from 'next/link';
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

export default function VideoList() {
  const [videos, setVideos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [deletingId, setDeletingId] = useState(null);
  const [videoToDelete, setVideoToDelete] = useState(null);
  const { toast } = useToast();

  useEffect(() => {
    const fetchVideos = async () => {
      try {
        const res = await fetch('/api/admin/videos');
        const data = await res.json();
        if (res.ok) {
          setVideos(data.videos);
        } else {
          toast({ title: 'Error', description: data.message || 'Failed to fetch videos', variant: 'destructive' });
        }
      } catch (error) {
        toast({ title: 'Error', description: 'An error occurred while fetching videos', variant: 'destructive' });
      } finally {
        setLoading(false);
      }
    };
    fetchVideos();
  }, [toast]);

  const handleDelete = async (videoId) => {
    setDeletingId(videoId);
    try {
      const res = await fetch(`/api/admin/videos/${videoId}`, {
        method: 'DELETE',
      });
      const data = await res.json();
      if (res.ok) {
        setVideos((prev) => prev.filter((video) => video._id !== videoId));
        toast({ title: 'Success', description: 'Video deleted successfully!' });
      } else {
        toast({ title: 'Error', description: data.message || 'Failed to delete video', variant: 'destructive' });
      }
    } catch (error) {
      toast({ title: 'Error', description: 'An error occurred while deleting the video', variant: 'destructive' });
    } finally {
      setDeletingId(null);
    }
  };

  if (loading) {
    return <div>Loading...</div>;
  }

  return (
    <div className="grid grid-cols-1 gap-6">
      {videos.map((video) => (
        <div key={video._id} className="p-4 bg-muted/20 rounded-lg shadow-sm flex justify-between items-center gap-4">
          <div className="min-w-0 break-words">
            <h3 className="text-lg font-semibold">{video.title}</h3>
            <p className="text-sm text-muted-foreground">{video.category}</p>
          </div>
          <div className="flex shrink-0 gap-2">
            <Button variant="outline" size="sm" asChild>
              <Link href={`/admin/videos/${video._id}`}>
                <Edit className="w-4 h-4 mr-1" /> Edit
              </Link>
            </Button>
            <Button
              variant="destructive"
              size="sm"
              onClick={() => setVideoToDelete(video)}
              disabled={deletingId === video._id}
              aria-label={`Delete video: ${video.title}`}
            >
              {deletingId === video._id ? (
                <Loader2 className="w-4 h-4 mr-1 animate-spin" />
              ) : (
                <Trash2 className="w-4 h-4 mr-1" />
              )}{' '}
              Delete
            </Button>
          </div>
        </div>
      ))}
      {videos.length === 0 && <p className="text-center text-muted-foreground">No videos found.</p>}

      <AlertDialog
        open={!!videoToDelete}
        onOpenChange={(open) => {
          if (!open) setVideoToDelete(null);
        }}
      >
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Delete this video?</AlertDialogTitle>
            <AlertDialogDescription>
              &ldquo;{videoToDelete?.title}&rdquo; will be permanently deleted. This
              action cannot be undone.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction
              onClick={() => {
                const videoId = videoToDelete?._id;
                setVideoToDelete(null);
                if (videoId) handleDelete(videoId);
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