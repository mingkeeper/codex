import Image from "next/image";
import {
  CalendarDays,
  Check,
  Droplets,
  List,
  Scissors,
  ShieldCheck,
  Sprout
} from "lucide-react";
import { BookingForm } from "@/components/BookingForm";
import { Header } from "@/components/Header";
import { StoreMap } from "@/components/StoreMap";

const buttonBase =
  "inline-flex min-h-12 items-center justify-center gap-2 rounded-lg px-4 py-3 font-black outline-none transition hover:-translate-y-px focus-visible:-translate-y-px motion-reduce:transition-none motion-reduce:hover:translate-y-0 max-sm:w-full";

const services = [
  {
    title: "幼宠适应洗护",
    text: "低水压、短吹风、分段奖励，让第一次洗护少一点紧张。",
    price: "¥128 起",
    duration: "45-70 分钟",
    icon: Sprout,
    color: "bg-[#2d8c7e]"
  },
  {
    title: "标准香波浴",
    text: "温和清洁、耳眼清理、脚底毛修整、指甲护理和全身吹干。",
    price: "¥158 起",
    duration: "60-90 分钟",
    icon: Droplets,
    color: "bg-[#eb826e]"
  },
  {
    title: "造型修剪",
    text: "保留品种线条，也照顾日常打理难度，脸型和四肢更清爽。",
    price: "¥238 起",
    duration: "90-150 分钟",
    icon: Scissors,
    color: "bg-[#7ea5d8]"
  },
  {
    title: "皮毛调理",
    text: "针对掉毛、打结、干燥和敏感状态，搭配护理浴与梳理方案。",
    price: "¥198 起",
    duration: "70-120 分钟",
    icon: ShieldCheck,
    color: "bg-[#e9b45e]"
  }
];

const priceRows = [
  {
    title: "小型犬标准洗护",
    detail: "10kg 以下，含基础清洁与吹整",
    price: "¥158 起"
  },
  {
    title: "中大型犬洗护",
    detail: "10kg 以上按体重和毛量加收",
    price: "¥228 起"
  },
  {
    title: "猫咪安抚洗护",
    detail: "独立时段，低噪吹干，适合稳定猫咪",
    price: "¥268 起"
  },
  {
    title: "全身造型修剪",
    detail: "含洗护、修剪、脸型与脚型整理",
    price: "¥238 起"
  }
];

const steps = [
  {
    num: "STEP 01",
    title: "到店观察",
    text: "先看皮肤、毛结、耳眼状态和情绪反应，再确定今天的水温、香波和吹风强度。",
    color: "border-[#eb826e]"
  },
  {
    num: "STEP 02",
    title: "分段洗护",
    text: "清洁、冲洗、护理、吹干分段完成，中途给胆小宠物安抚和短暂停顿。",
    color: "border-[#2d8c7e]"
  },
  {
    num: "STEP 03",
    title: "复查交付",
    text: "交付前检查脚底、腹部、耳后和毛根干燥度，并同步居家梳理建议。",
    color: "border-[#e9b45e]"
  }
];

const reviews = [
  {
    text: "家里的比熊以前一吹风就发抖，这次护理师一直分段安抚，回家蓬松又没有香精味。",
    name: "豆豆家长",
    pet: "比熊 · 标准香波浴"
  },
  {
    text: "长毛猫打结处理得很细，没有直接推光，还教了我们每天怎么梳，挺专业。",
    name: "奶盖家长",
    pet: "布偶猫 · 皮毛调理"
  },
  {
    text: "店里味道很干净，洗完会发护理记录。价格提前说清楚，这点很加分。",
    name: "可乐家长",
    pet: "柯基 · 标准洗护"
  },
  {
    text: "我家小狗第一次到店很紧张，护理师没有急着开洗，先陪它闻环境，最后状态比想象中稳定很多。",
    name: "栗子家长",
    pet: "幼犬 · 适应洗护"
  },
  {
    text: "换季掉毛最严重的时候来做护理，回家后沙发上的浮毛明显少了，梳理建议也很实用。",
    name: "团团家长",
    pet: "柴犬 · 换季调理"
  },
  {
    text: "修剪不是一刀切成模板，会先问平时好不好打理。脸型留得自然，脚底也清爽。",
    name: "花卷家长",
    pet: "贵宾 · 造型修剪"
  },
  {
    text: "猫咪洗护安排在独立时段，吹风声音控制得很低。接回家没有躲起来，说明过程真的温和。",
    name: "乌梅家长",
    pet: "英短 · 安抚洗护"
  },
  {
    text: "每次都会检查耳朵和脚垫，发现小问题会提醒我们观察，不只是把毛洗干净。",
    name: "毛毛家长",
    pet: "雪纳瑞 · 全身护理"
  },
  {
    text: "预约沟通很顺，进店前就知道大概时长和费用。忙的时候也没有让宠物一直等。",
    name: "啵啵家长",
    pet: "边牧 · 深层洗护"
  }
];

const reviewLoop = [...reviews, ...reviews];

const trustItems = [
  ["4.9/5", "顾客洗护评分"],
  ["32 项", "到店状态观察"],
  ["7 天", "皮毛护理回访"],
  ["1 对 1", "独立洗护时段"]
];

function SectionHeader({
  kicker,
  title,
  titleId,
  children
}: {
  kicker: string;
  title: string;
  titleId?: string;
  children: React.ReactNode;
}) {
  return (
    <div className="mb-8 grid items-end gap-6 lg:grid-cols-[minmax(0,0.85fr)_minmax(260px,0.5fr)] lg:gap-10">
      <div>
        <p className="mb-2.5 text-[13px] font-black text-[#eb826e]">
          {kicker}
        </p>
        <h2
          className="m-0 text-[27px] leading-[1.16] font-black text-[#26302f] sm:text-[31px] lg:text-[38px]"
          id={titleId}
        >
          {title}
        </h2>
      </div>
      <p className="m-0 text-base text-[#66716e]">{children}</p>
    </div>
  );
}

export default function Home() {
  return (
    <>
      <Header />
      <main id="top">
        <section
          className="relative grid min-h-[70svh] items-center overflow-hidden border-b border-[#e7d9ca] sm:min-h-[72svh] lg:min-h-[76svh]"
          aria-labelledby="hero-title"
        >
          <Image
            src="/hero-pet-spa.png"
            alt=""
            fill
            priority
            sizes="100vw"
            className="object-cover object-[62%_center] sm:object-[61%_center] lg:object-center"
          />
          <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(255,248,239,0.96)_0%,rgba(255,248,239,0.88)_48%,rgba(255,248,239,0.38)_100%)] sm:bg-[linear-gradient(90deg,rgba(255,248,239,0.98)_0%,rgba(255,248,239,0.94)_34%,rgba(255,248,239,0.56)_56%,rgba(255,248,239,0.14)_100%)]" />
          <div className="relative mx-auto flex w-full max-w-[1180px] items-center px-4 py-12 sm:px-5 sm:py-16 lg:py-20">
            <div className="max-w-[610px]">
              <p className="mb-4 inline-flex items-center gap-2 text-sm font-black text-[#2d8c7e] before:h-[3px] before:w-[34px] before:rounded before:bg-[#eb826e] before:content-['']">
                低压洗护 · 精细造型 · 皮毛调理
              </p>
              <h1
                className="mb-5 max-w-[590px] text-[34px] leading-[1.04] font-black text-[#26302f] sm:text-[42px] lg:text-[58px]"
                id="hero-title"
              >
                毛球研究所 Pet Spa
              </h1>
              <p className="mb-7 max-w-[560px] text-[17px] text-[#44514e] lg:text-[19px]">
                给猫狗准备更安静、更干净、更有耐心的洗护体验。每次到店先做皮毛观察，再匹配水温、香波和吹风节奏。
              </p>
              <div className="mb-7 flex flex-wrap gap-3">
                <a
                  className={`${buttonBase} bg-[#eb826e] text-white shadow-[0_14px_30px_rgba(235,130,110,0.26)] hover:bg-[#db705e] focus-visible:bg-[#db705e]`}
                  href="#booking"
                >
                  <CalendarDays size={18} strokeWidth={2.2} aria-hidden="true" />
                  预约洗护
                </a>
                <a
                  className={`${buttonBase} border border-[#e7d9ca] bg-white text-[#26302f] hover:shadow-[0_12px_28px_rgba(46,40,34,0.1)] focus-visible:shadow-[0_12px_28px_rgba(46,40,34,0.1)]`}
                  href="#pricing"
                >
                  <List size={18} strokeWidth={2.2} aria-hidden="true" />
                  查看价目
                </a>
              </div>
              <div
                className="grid gap-2.5 sm:flex sm:flex-wrap"
                aria-label="门店亮点"
              >
                {["单宠消毒台位", "可视化洗护区", "敏感宠慢速吹干"].map(
                  (item) => (
                    <span
                      className="rounded-lg border border-[#2d8c7e]/25 bg-white/70 px-2.5 py-2 text-sm font-extrabold text-[#394946]"
                      key={item}
                    >
                      {item}
                    </span>
                  )
                )}
              </div>
            </div>
          </div>
        </section>

        <section className="border-b border-[#e7d9ca] bg-white" aria-label="门店数据">
          <div className="mx-auto grid max-w-[1180px] grid-cols-1 gap-px bg-[#e7d9ca] px-0 sm:grid-cols-2 lg:grid-cols-4">
            {trustItems.map(([value, label]) => (
              <div className="min-h-28 bg-white px-5 py-6" key={label}>
                <strong className="mb-1.5 block text-[26px] leading-tight text-[#26302f]">
                  {value}
                </strong>
                <span className="text-sm font-bold text-[#66716e]">
                  {label}
                </span>
              </div>
            ))}
          </div>
        </section>

        <section
          className="scroll-mt-[88px] bg-white py-16 lg:py-[88px]"
          id="services"
        >
          <div className="mx-auto max-w-[1180px] px-4 sm:px-5">
            <SectionHeader kicker="SERVICES" title="按宠物状态，而不是按流程模板。">
              从幼宠适应到换季皮毛调理，每个服务都保留观察、安抚、清洁、吹整和复查五个环节。
            </SectionHeader>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {services.map((service) => {
                const Icon = service.icon;

                return (
                  <article
                    className="flex min-h-[292px] flex-col rounded-lg border border-[#e7d9ca] bg-white p-[22px] shadow-[0_10px_28px_rgba(55,44,34,0.06)]"
                    key={service.title}
                  >
                    <span
                      className={`mb-[18px] grid size-12 place-items-center rounded-lg text-white ${service.color}`}
                      aria-hidden="true"
                    >
                      <Icon size={26} strokeWidth={2.1} />
                    </span>
                    <h3 className="mb-2.5 text-[21px] leading-[1.28] font-black text-[#26302f]">
                      {service.title}
                    </h3>
                    <p className="mb-[18px] text-[15px] text-[#66716e]">
                      {service.text}
                    </p>
                    <div className="mt-auto flex items-center justify-between gap-2.5 border-t border-[#e7d9ca] pt-4 text-sm font-black">
                      <span className="text-[#2d8c7e]">{service.price}</span>
                      <b>{service.duration}</b>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        <section
          className="scroll-mt-[88px] bg-[#edf7f4] py-16 lg:py-[88px]"
          id="pricing"
        >
          <div className="mx-auto max-w-[1180px] px-4 sm:px-5">
            <SectionHeader kicker="PRICING" title="价格透明，进店前就有预估。">
              最终价格会根据体重、毛量、打结程度和情绪配合度微调，护理师会在开洗前确认。
            </SectionHeader>

            <div className="grid items-stretch gap-6 lg:grid-cols-[minmax(0,0.72fr)_minmax(0,1fr)]">
              <aside className="flex min-h-[280px] flex-col justify-between rounded-lg bg-[#26302f] p-[30px] text-white shadow-[0_18px_50px_rgba(55,44,34,0.12)]">
                <div>
                  <h3 className="mb-3.5 text-[30px] leading-[1.18] font-black">
                    首次到店送基础皮毛评估
                  </h3>
                  <p className="mb-[22px] text-white/80">
                    包含毛根油脂、皮肤可见状态、耳道清洁度、脚垫状态和居家护理建议。
                  </p>
                </div>
                <div className="flex flex-wrap gap-2.5">
                  {["无推销卡项", "开洗前确认", "护理记录可带走"].map((tag) => (
                    <span
                      className="rounded-lg border border-white/20 bg-white/10 px-2.5 py-2 font-extrabold"
                      key={tag}
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </aside>

              <div
                className="overflow-hidden rounded-lg border border-[#e7d9ca] bg-white"
                aria-label="服务价目"
              >
                {priceRows.map((row, index) => (
                  <div
                    className={`grid min-h-[88px] grid-cols-1 items-start gap-2 px-5 py-5 sm:grid-cols-[minmax(0,1fr)_auto] sm:items-center sm:gap-5 ${
                      index === priceRows.length - 1
                        ? ""
                        : "border-b border-[#e7d9ca]"
                    }`}
                    key={row.title}
                  >
                    <div>
                      <strong className="mb-1 block text-lg text-[#26302f]">
                        {row.title}
                      </strong>
                      <span className="text-sm text-[#66716e]">{row.detail}</span>
                    </div>
                    <b className="text-2xl whitespace-nowrap text-[#2d8c7e]">
                      {row.price}
                    </b>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section
          className="scroll-mt-[88px] bg-white py-16 lg:py-[88px]"
          id="process"
        >
          <div className="mx-auto max-w-[1180px] px-4 sm:px-5">
            <SectionHeader kicker="PROCESS" title="从进门到回家，都让宠物有缓冲。">
              我们把洗护节奏拆得更细，减少突然刺激，也让主人知道每一步为什么做。
            </SectionHeader>

            <div className="grid grid-cols-1 gap-[18px] md:grid-cols-3">
              {steps.map((step) => (
                <article
                  className={`border-l-4 bg-white/70 px-[22px] py-6 ${step.color}`}
                  key={step.num}
                >
                  <div className="mb-3 text-[13px] font-black text-[#66716e]">
                    {step.num}
                  </div>
                  <h3 className="mb-2.5 text-[21px] font-black text-[#26302f]">
                    {step.title}
                  </h3>
                  <p className="m-0 text-[#66716e]">{step.text}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section
          className="bg-[#edf7f4] py-16 lg:py-[88px]"
          aria-labelledby="reviews-title"
        >
          <div className="mx-auto max-w-[1180px] px-4 sm:px-5">
            <SectionHeader
              kicker="REVIEWS"
              title="主人放心，宠物也能放松。"
              titleId="reviews-title"
            >
              口碑来自附近社区的日常复购，尤其是胆小犬、长毛猫和换季掉毛家庭。
            </SectionHeader>

            <div
              className="review-carousel overflow-hidden"
              aria-label="客户评价轮播"
            >
              <div className="review-track flex w-max gap-4">
                {reviewLoop.map((review, index) => (
                  <article
                    className="flex min-h-[238px] w-[min(82vw,350px)] flex-col rounded-lg border border-[#e7d9ca] bg-white p-[22px] shadow-[0_12px_28px_rgba(55,44,34,0.07)] sm:w-[360px]"
                    key={`${review.name}-${index}`}
                  >
                    <div className="mb-4 flex items-center justify-between gap-4">
                      <span className="rounded-lg bg-[#edf7f4] px-2.5 py-1.5 text-xs font-black text-[#2d8c7e]">
                        {review.pet}
                      </span>
                      <span
                        className="whitespace-nowrap text-sm text-[#e9b45e]"
                        aria-label="五星评价"
                      >
                        ★★★★★
                      </span>
                    </div>
                    <p className="mb-[22px] text-[15px] text-[#3c4845]">
                      “{review.text}”
                    </p>
                    <div className="mt-auto border-t border-[#e7d9ca] pt-4 text-sm font-extrabold text-[#66716e]">
                      {review.name}
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section
          className="scroll-mt-[88px] bg-white py-16 lg:py-[88px]"
          id="booking"
        >
          <div className="mx-auto max-w-[1180px] px-4 sm:px-5">
            <div className="grid items-start gap-8 lg:grid-cols-[minmax(0,0.68fr)_minmax(0,1fr)]">
              <div className="pt-2">
                <p className="mb-2.5 text-[13px] font-black text-[#eb826e]">
                  BOOKING
                </p>
                <h2 className="mb-[18px] text-[27px] leading-[1.16] font-black text-[#26302f] sm:text-[31px] lg:text-[38px]">
                  先填一个意向，我们帮你留合适时段。
                </h2>
                <p className="mb-[22px] text-[17px] text-[#66716e]">
                  提交后会生成价格预估。真实到店前，护理师会再电话确认宠物状态和注意事项。
                </p>
                <ul className="grid list-none gap-3 p-0">
                  {[
                    "猫咪和胆小犬建议预约上午独立时段。",
                    "严重打结或皮肤异常会先建议就医或局部护理。",
                    "洗护完成后可发送护理记录和照片。"
                  ].map((item) => (
                    <li
                      className="flex items-start gap-2.5 font-bold text-[#44514e]"
                      key={item}
                    >
                      <span className="mt-0.5 grid size-[22px] flex-none place-items-center rounded-full bg-[#6aa27d] text-white">
                        <Check size={14} strokeWidth={2.4} aria-hidden="true" />
                      </span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <BookingForm />
            </div>
          </div>
        </section>

        <section
          className="scroll-mt-[88px] bg-[#edf7f4] py-16 lg:py-[88px]"
          id="store"
        >
          <div className="mx-auto max-w-[1180px] px-4 sm:px-5">
            <SectionHeader kicker="STORE" title="社区门店，透明洗护区。">
              建议提前预约，减少宠物在店等待。到店前可先拍照发送皮毛状态，方便护理师预留时长。
            </SectionHeader>

            <div className="grid grid-cols-[minmax(128px,0.48fr)_minmax(0,1fr)] items-stretch gap-3 sm:grid-cols-[minmax(240px,0.5fr)_minmax(0,1fr)] sm:gap-5 lg:gap-6 lg:grid-cols-[minmax(310px,0.52fr)_minmax(0,1fr)]">
              <aside className="flex h-full flex-col rounded-lg border border-[#e7d9ca] bg-white p-3 sm:p-6">
                <h3 className="mb-3 text-base leading-tight font-black text-[#26302f] sm:mb-[18px] sm:text-2xl">
                  毛球研究所 Pet Spa
                </h3>
                <dl className="grid flex-1 content-start gap-3 sm:gap-4">
                  {[
                    ["地址", "上海市宜川路街道陕西北路 1620 号"],
                    ["营业时间", "周二至周日 10:00-20:00"],
                    ["电话", "400-618-0928"],
                    [
                      "到店提示",
                      "门店靠近长寿健康主题公园北侧，请携带牵引绳或航空箱，疫苗期和生理期宠物建议改期。"
                    ]
                  ].map(([term, detail]) => (
                    <div className="grid gap-0.5" key={term}>
                      <dt className="text-[11px] font-black text-[#66716e] sm:text-[13px]">
                        {term}
                      </dt>
                      <dd className="m-0 [overflow-wrap:anywhere] text-[12px] leading-snug font-extrabold text-[#26302f] sm:text-base sm:leading-normal">
                        {term === "电话" ? (
                          <a href="tel:400-618-0928">{detail}</a>
                        ) : (
                          detail
                        )}
                      </dd>
                    </div>
                  ))}
                </dl>
              </aside>
              <StoreMap />
            </div>
          </div>
        </section>
      </main>

      <footer className="bg-[#26302f] py-[30px] text-white/80">
        <div className="mx-auto grid max-w-[1180px] gap-4 px-4 text-sm font-bold sm:flex sm:items-center sm:justify-between sm:px-5">
          <span>© 2026 毛球研究所 Pet Spa</span>
          <a className="font-black text-white" href="#booking">
            预约下一次洗护
          </a>
        </div>
      </footer>
    </>
  );
}
