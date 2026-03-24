import { NextRequest, NextResponse } from "next/server";
import { supabase } from "@/lib/supabase";

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ name: string }> }
) {
  const { name } = await params;
  const decodedName = decodeURIComponent(name);

  const { data: student, error } = await supabase
    .from("students")
    .select("*")
    .eq("name", decodedName)
    .order("created_at", { ascending: false })
    .limit(1)
    .single();

  if (error || !student) {
    return NextResponse.json(
      { error: "受講生が見つかりませんでした。先にアンケートを提出してください。" },
      { status: 404 }
    );
  }

  return NextResponse.json({ student });
}
