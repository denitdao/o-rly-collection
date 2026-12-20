// Local builds and preview deployments also use production mode.
export const analyticsEnabled =
  process.env.NODE_ENV === "production" &&
  typeof window !== "undefined" &&
  window.location.origin === "https://orlybooks.com";

export const postHogProjectToken =
  "phc_It6hrs9PiItQC8zjLEVJrBvi61otMNFaNpImnxAtkMa";
