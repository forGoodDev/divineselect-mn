# [1.3] Connect QPay and eBarimt — DIVINE Select

> **Төлөв:** `manual` — erxes 3.0 админ холболт болон QPay/eBarimt-ийн амьд merchant эрх байхгүй тул энэ алхмыг erxes админаар гараар гүйцэтгэнэ. Веб дэлгүүрийн `DemoCheckoutModal` нь зөвхөн урьдчилсан **DEMO / СИМУЛЯЦИ** горим юм.

## 1. QPay төлбөрийн суваг холбох
1. erxes 3.0 админ руу нэвтэрч **Settings → Payments → Payment Methods → QPay** хэсэгт орно.
2. DIVINE Select-ийн QPay v2 merchant мэдээллийг оруулна:
   - `Username` / `Password` (QPay merchant portal-аас авсан)
   - `Invoice Code`
   - Webhook / Callback URL (erxes Payments сервисийн автоматаар үүсгэсэн URL)
3. Төлбөрийн нөхцөл: **Урьдчилан 100% төлснөөр захиалга баталгаажна** (DIVINE Select-ийн бодлого).
4. **Test Connection / Save** дарж холболтыг шалгана.

## 2. eBarimt холбох (POS ба Deal Stage)
1. **eBarimt → POS in eBarimt config** хэсэгт орж DIVINE Select-ийн `PosAPI 3.0` (эсвэл НӨАТ-ын регистр, салбарын код — `TARA Center · 1st Floor`) тохиргоог бүртгэнэ.
2. **eBarimt → Stage in eBarimt config** хэсэгт орж захиалгын Deal pipeline-ийн **Төлбөр баталгаажсан (Paid)** үе шат руу шилжихэд eBarimt автоматаар үүсэхээр холбоно.
3. Хувь хүн (`individual`) болон байгууллага (`organization` + Регистрийн дугаар) гэсэн хоёр төрлийн баримт дэмжигдэж байгааг шалгана.

## 3. Шалгах шалгуур
- [ ] QPay QR болон банкны deep link амжилттай үүсэж байгаа эсэх
- [ ] QPay webhook ирмэгц захиалга `Paid` төлөвт автоматаар шилжих
- [ ] `Paid` үе шатанд eBarimt сугалааны дугаар / QR баримт хэвлэгдэх
