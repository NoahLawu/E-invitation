export function GET() {
  const body =
    "name,invite_name,type_guest,invited_to,invited_count,phone\nAndi,Bapak Andi & Ibu Sari,family,both,2,\nSari,,intan_friend,reception,1,\nBudi,,noah_friend,both,1,\nRina,,parents_friend,both,2,\n";
  return new Response(body, {
    headers: {
      "content-type": "text/csv; charset=utf-8",
      "content-disposition": 'attachment; filename="guests-template.csv"',
    },
  });
}
