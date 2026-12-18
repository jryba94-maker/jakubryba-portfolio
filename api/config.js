module.exports = async (_req, res) => {
  const nonProduction = ["preview", "development"].includes(process.env.VERCEL_ENV);
  const publishableKey = nonProduction ? process.env.NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY : process.env.NEXT_PUBLIC_PORTFOLIO_CLERK_PUBLISHABLE_KEY;
  const secretKey = nonProduction ? process.env.CLERK_SECRET_KEY : process.env.PORTFOLIO_CLERK_SECRET_KEY;
  res.setHeader("Cache-Control", "no-store");
  if (!publishableKey || !secretKey) return res.status(503).json({ error: "Authentication is not configured yet" });
  return res.status(200).json({ publishableKey });
};
