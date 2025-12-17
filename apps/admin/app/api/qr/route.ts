import { NextResponse } from "next/server";

const BACKEND = process.env.API_URL!;

export async function POST(req: Request) {
  console.log(req.body ,"hii")
  const res = await fetch(`${BACKEND}/qr/generate`, {
    method: "POST",
    headers: req.headers,
    body: req.body as any,
    ...(req.body ? ({ duplex: "half" } as any) : {}),
  });

  return new NextResponse(res.body, { status: res.status });
}