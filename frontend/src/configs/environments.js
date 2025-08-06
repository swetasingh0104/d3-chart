// environments.js
const environments = {
  baseurl: import.meta.env.VITE_API_URL,

  themeName: import.meta.env.VITE_THEME || 'default',
  vSignVideoUrl: import.meta.env.VITE_VIDEO_URL,
};

export default environments;
