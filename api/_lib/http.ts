import type { VercelRequest, VercelResponse } from "@vercel/node";

export function setCors(res: VercelResponse) {
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader("Access-Control-Allow-Methods", "GET,POST,PATCH,OPTIONS");
  res.setHeader("Access-Control-Allow-Headers", "Content-Type, Authorization");
}

export function ok(res: VercelResponse, body: unknown, status = 200) {
  setCors(res);
  return res.status(status).json(body);
}

export function fail(res: VercelResponse, status: number, error: string) {
  setCors(res);
  return res.status(status).json({ error });
}

export function readJson<T>(req: VercelRequest): T {
  const body = req.body;
  if (body == null || body === "") return {} as T;
  if (typeof body === "string") {
    try {
      return JSON.parse(body) as T;
    } catch {
      return {} as T;
    }
  }
  if (Buffer.isBuffer(body)) {
    try {
      return JSON.parse(body.toString("utf8") || "{}") as T;
    } catch {
      return {} as T;
    }
  }
  return body as T;
}

export function requireAdmin(req: VercelRequest, res: VercelResponse): boolean {
  const secret = process.env.ADMIN_SECRET;
  if (!secret) {
    fail(res, 500, "ADMIN_SECRET is not configured");
    return false;
  }
  const header = req.headers.authorization ?? "";
  const token = header.startsWith("Bearer ") ? header.slice(7) : "";
  if (token !== secret) {
    fail(res, 401, "Unauthorized");
    return false;
  }
  return true;
}
