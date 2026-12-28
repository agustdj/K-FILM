import api from "./axiosClient";

// Get all films
export const getFilms = async (params = {}, signal) => {
  const { data } = await api.get("/films", {
    params,
    signal,
  });

  return data;
};

// Get film by ID
export const getFilmById = async (id, signal) => {
  const { data } = await api.get(`/films/${id}`, { signal });

  return data;
};

// Get film by slug
export const getFilmBySlug = async (slug, signal) => {
  const { data } = await api.get(`/films/slug/${slug}`, {
    signal,
  });

  return data;
};

export const getTrendingFilms = async () => {
  const { data } = await api.get(`/films/`, {
    params: {
      trending: true,
      // limit: 10,
      // page: 1,
    },
  });

  return data;
};

export const getDramaFilms = async () => {
  const { data } = await api.get(`/films/`, {
    params: {
      type: drama,
    },
  });

  return data;
};

export const searchFilms = async (keyword, page = 1, signal) => {
  const response = await api.get("/films", {
    params: {
      search: keyword,
      page,
      limit: 15,
    },
    signal,
  });

  return response.data;
};
