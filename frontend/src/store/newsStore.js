import { create } from 'zustand';

export const useNewsStore = create((set, get) => ({
  // Posts state
  posts: [],
  savedPosts: [],
  currentPost: null,
  postsLoading: false,
  postsError: null,

  // Drafts state
  drafts: [],
  draftsLoading: false,
  draftsError: null,

  // Sources state
  sources: [],
  sourcesLoading: false,
  sourcesError: null,

  // Filters
  filters: {
    search: '',
    source: '',
    startDate: '',
    endDate: '',
    page: 1,
    limit: 20,
  },

  // Pagination
  pagination: {
    total: 0,
    page: 1,
    limit: 20,
    pages: 0,
  },

  // UI State
  isModalOpen: false,
  isDarkMode: localStorage.getItem('darkMode') === 'true',
  selectedTab: 'home',

  // Actions
  setPosts: (posts) => set({ posts }),
  setSavedPosts: (posts) => set({ savedPosts: posts }),
  setCurrentPost: (post) => set({ currentPost: post }),
  setPostsLoading: (loading) => set({ postsLoading: loading }),
  setPostsError: (error) => set({ postsError: error }),

  setDrafts: (drafts) => set({ drafts }),
  setDraftsLoading: (loading) => set({ draftsLoading: loading }),
  setDraftsError: (error) => set({ draftsError: error }),

  setSources: (sources) => set({ sources }),
  setSourcesLoading: (loading) => set({ sourcesLoading: loading }),
  setSourcesError: (error) => set({ sourcesError: error }),

  setFilters: (filters) => set((state) => ({
    filters: { ...state.filters, ...filters, page: 1 }
  })),

  resetFilters: () => set({
    filters: {
      search: '',
      source: '',
      startDate: '',
      endDate: '',
      page: 1,
      limit: 20,
    }
  }),

  setPagination: (pagination) => set({ pagination }),

  setIsModalOpen: (open) => set({ isModalOpen: open }),

  toggleDarkMode: () => {
    const newDarkMode = !get().isDarkMode;
    localStorage.setItem('darkMode', newDarkMode);
    set({ isDarkMode: newDarkMode });
  },

  setSelectedTab: (tab) => set({ selectedTab: tab }),

  addSavedPost: (post) => set((state) => ({
    savedPosts: [...state.savedPosts, post]
  })),

  removeSavedPost: (postId) => set((state) => ({
    savedPosts: state.savedPosts.filter(p => p.id !== postId)
  })),

  isSavedPost: (postId) => {
    const { savedPosts } = get();
    return savedPosts.some(p => p.id === postId);
  },
}));
