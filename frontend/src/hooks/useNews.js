import { useEffect } from 'react';
import { useNewsStore } from '../store/newsStore';
import { postsAPI, draftsAPI, sourcesAPI, logsAPI } from '../lib/api';

export const useNews = () => {
  const {
    posts,
    setPosts,
    setPostsLoading,
    setPostsError,
    filters,
  } = useNewsStore();

  useEffect(() => {
    const fetchPosts = async () => {
      setPostsLoading(true);
      try {
        const response = await postsAPI.getAll(filters);
        setPosts(response.data.posts || []);
        useNewsStore.setState({ 
          pagination: response.data.pagination || {} 
        });
      } catch (error) {
        setPostsError(error.message);
        console.error('Error fetching posts:', error);
      } finally {
        setPostsLoading(false);
      }
    };

    fetchPosts();
  }, [filters, setPosts, setPostsLoading, setPostsError]);

  return { posts };
};

export const useDrafts = () => {
  const {
    drafts,
    setDrafts,
    setDraftsLoading,
    setDraftsError,
  } = useNewsStore();

  const fetchDrafts = async () => {
    setDraftsLoading(true);
    try {
      const response = await draftsAPI.getAll();
      setDrafts(response.data || []);
    } catch (error) {
      setDraftsError(error.message);
      console.error('Error fetching drafts:', error);
    } finally {
      setDraftsLoading(false);
    }
  };

  useEffect(() => {
    fetchDrafts();
  }, []);

  return { 
    drafts, 
    refetch: fetchDrafts 
  };
};

export const useSources = () => {
  const {
    sources,
    setSources,
    setSourcesLoading,
    setSourcesError,
  } = useNewsStore();

  const fetchSources = async () => {
    setSourcesLoading(true);
    try {
      const response = await sourcesAPI.getAll();
      setSources(response.data || []);
    } catch (error) {
      setSourcesError(error.message);
      console.error('Error fetching sources:', error);
    } finally {
      setSourcesLoading(false);
    }
  };

  useEffect(() => {
    fetchSources();
  }, []);

  return { 
    sources, 
    refetch: fetchSources 
  };
};

export const useLogs = () => {
  const [logs, setLogs] = useNewsStore((state) => [
    state.logs || [],
    (logs) => useNewsStore.setState({ logs })
  ]);

  const fetchLogs = async (filters = {}) => {
    try {
      const response = await logsAPI.getAll(filters);
      setLogs(response.data || []);
      return response.data;
    } catch (error) {
      console.error('Error fetching logs:', error);
      throw error;
    }
  };

  return { logs, fetchLogs };
};
