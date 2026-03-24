import { NextRequest, NextResponse } from "next/server";
import { supabase } from "@/lib/supabase";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const {
      name,
      business_stage,
      missing_element,
      concern,
      ideal_future,
      monthly_goals,
      main_activity,
      note_to_risa,
    } = body;

    if (!name || !business_stage || !missing_element || !concern || !ideal_future || !monthly_goals || !main_activity) {
      return NextResponse.json(
        { error: "必須項目をすべて入力してください" },
        { status: 400 }
      );
    }

    const { data, error } = await supabase
      .from("students")
      .insert({
        name,
        business_stage,
        missing_element,
        concern,
        ideal_future,
        monthly_goals,
        main_activity,
        note_to_risa: note_to_risa || "",
      })
      .select()
      .single();

    if (error) {
      console.error("Supabase error:", error);
      return NextResponse.json(
        { error: "データの保存に失敗しました" },
        { status: 500 }
      );
    }

    return NextResponse.json({ success: true, student: data });
  } catch (error) {
    console.error("Survey submission error:", error);
    return NextResponse.json(
      { error: "処理中にエラーが発生しました" },
      { status: 500 }
    );
  }
}
