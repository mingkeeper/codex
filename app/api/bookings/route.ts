import { NextResponse } from "next/server";
import {
  calculateEstimate,
  formatPrice,
  getServiceLabel,
  isPetType,
  isServiceType,
  isTimeRange,
  isWeightRange,
  type BookingError,
  type BookingRequest,
  type BookingSuccess
} from "@/lib/booking";

function textField(value: unknown) {
  return typeof value === "string" ? value.trim() : "";
}

function badRequest(error: string, field?: keyof BookingRequest) {
  return NextResponse.json<BookingError>(
    { ok: false, error, field },
    { status: 400 }
  );
}

export async function POST(request: Request) {
  const body = (await request.json().catch(() => null)) as
    | Partial<BookingRequest>
    | null;

  if (!body) {
    return badRequest("请求内容不是有效的 JSON。");
  }

  const phone = textField(body.phone);
  const date = textField(body.date);
  const petName = textField(body.petName);
  const petBreed = textField(body.petBreed);

  if (!phone) {
    return badRequest("请填写联系电话。", "phone");
  }

  if (!isPetType(body.petType)) {
    return badRequest("请选择宠物类型。", "petType");
  }

  if (!isWeightRange(body.weight)) {
    return badRequest("请选择体重范围。", "weight");
  }

  if (!isServiceType(body.service)) {
    return badRequest("请选择服务项目。", "service");
  }

  if (!date) {
    return badRequest("请选择希望日期。", "date");
  }

  if (!isTimeRange(body.time)) {
    return badRequest("请选择希望时段。", "time");
  }

  const estimate = calculateEstimate({
    petType: body.petType,
    weight: body.weight,
    service: body.service
  });
  const estimateText = formatPrice(estimate);
  const serviceLabel = getServiceLabel(body.service);
  const displayName = petName || "小朋友";
  const breedText = petBreed ? `（${petBreed}）` : "";
  const bookingId = `booking_${Date.now()}_${crypto.randomUUID().slice(0, 8)}`;

  const response: BookingSuccess = {
    ok: true,
    bookingId,
    estimate,
    estimateText,
    message: `已生成预约意向：${displayName}${breedText}的${serviceLabel}，预估 ${estimateText} 起。门店顾问会尽快联系确认。`
  };

  return NextResponse.json(response, { status: 201 });
}
