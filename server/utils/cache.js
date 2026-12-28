import NodeCache from "node-cache";

const cache = new NodeCache({
  stdTTL: 300,
  checkperiod: 60,
  useClones: false,
});

export const cacheMiddleware = (ttl = 300) => {
  return (req, res, next) => {
    const key = req.originalUrl;

    const cachedData = cache.get(key);

    if (cachedData) {
      res.set("X-Cache", "HIT");

      return res.status(cachedData.statusCode).json(cachedData.body);
    }

    const originalJson = res.json.bind(res);

    res.json = (body) => {
      if (res.statusCode === 200 && body?.success !== false) {
        cache.set(
          key,
          {
            statusCode: res.statusCode,
            body,
          },
          ttl,
        );
      }

      res.set("X-Cache", "MISS");

      return originalJson(body);
    };

    next();
  };
};

export default cache;
