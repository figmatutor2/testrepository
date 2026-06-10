import type { HTMLAttributes } from "react";
import {
  Benefit,
  BenefitFill,
  Desktop,
  KLogoRedFill,
  KtLogo,
  KtLogoFill,
  Menu,
  Mobile,
  ShopperBag,
  ShopperBagFill,
} from "../components/icons";
import { CardBanner } from "../components/ui/Banner";
import {
  BannerGroup,
  CardContents,
  ChipGroup,
  ListTextGroup,
  Main,
} from "../components/ui/Card/Contents";
import {
  BottomCombi,
  type BottomNavigationItemData,
} from "../components/ui/BottomNavigation";
import { Subtitle } from "../components/ui/Subtitle";
import { TopArea } from "../components/ui/TopArea";

function cn(...classes: (string | false | null | undefined)[]) {
  return classes.filter(Boolean).join(" ");
}

// Figma 원본: 5개 아이템. 혜택 중심 홈이므로 2번째(인덱스 1) "혜택"이 선택 상태(Bold).
// 아이콘은 Figma export 자산(아이콘 라이브러리)을 재사용 — 임의 변경 없음.
const BOTTOM_NAV_ITEMS: BottomNavigationItemData[] = [
  { label: "메뉴", icon: <Menu /> },
  { label: "혜택", icon: <Benefit />, activeIcon: <BenefitFill /> },
  { label: "마이케이티", icon: <KtLogo />, activeIcon: <KtLogoFill /> },
  { label: "샵", icon: <ShopperBag />, activeIcon: <ShopperBagFill /> },
  { label: "마이K", icon: <KLogoRedFill /> },
];

export interface HomeBenefitProps extends HTMLAttributes<HTMLDivElement> {}

/**
 * KT 홈 화면 — 멤버십·혜택 중심 베리언트(`Home.tsx` 기반, 장기 고객 시나리오).
 * 기존 디자인 시스템 컴포넌트와 레이아웃을 그대로 유지하고,
 * 텍스트·데이터·하단 탭 활성 상태만 교체한다. 새 컴포넌트/토큰 없음.
 * 고정 상단(TopArea) → 스크롤 컨테이너(섹션들) → 고정 하단(BottomCombi, 혜택 탭 활성).
 * 뷰포트 360×780, 본문은 스크롤 가능.
 */
export function HomeBenefit({ className, ...props }: HomeBenefitProps) {
  return (
    <div
      className={cn(
        "mx-auto flex h-[780px] w-[360px] flex-col bg-surface-primary-02 font-sans",
        className
      )}
      {...props}
    >
      {/* 고정 상단 — StatusBar + TopNavigation(menu default) */}
      <TopArea className="shrink-0" />

      {/* 스크롤 영역 */}
      <div className="flex flex-1 flex-col items-center gap-3 overflow-y-auto pb-6">
        {/* 1. Subtitle — VIP 멤버십 인사 */}
        <Subtitle line1="박케이티님" line2="VIP 멤버십 혜택을 확인하세요" />

        {/* 2. 모바일 계정 정보 — labelType */}
        {/* Subtitle과의 간격 40px: 컨테이너 gap-3(12px) + margin-top 28px = var(--space-40) */}
        <CardContents
          style={{
            marginTop: "calc(var(--space-40, 40px) - var(--space-12, 12px))",
          }}
          titleArea={{
            type: "labelType",
            typeLabel: "모바일",
            label: "010-****-1234",
          }}
        />

        {/* 3. 나의 통신요금 — 멤버십 할인 행 포함 */}
        <CardContents
          titleArea={{
            type: "labelText",
            title: "나의 통신요금",
            date: "26.05.01~26.05.31",
            description: "이번 달 납부하실 금액이에요",
          }}
          contentsArea={
            <Main
              totalAmount="89,900"
              rows={[
                { label: "휴대폰", amount: "109,900" },
                { label: "멤버십 할인", amount: "-20,000", negative: true },
              ]}
              buttonArea={{
                primaryLabel: "즉시납부",
                secondaryLabel: "납부방법 변경",
              }}
            />
          }
        />

        {/* 4. 프로모션 배너 (CardBanner/lg) — VIP 멤버십 혜택 */}
        <CardBanner
          size="lg"
          alt="VIP 멤버십 영화 예매 무료 혜택"
          title={
            <>
              <p>VIP 멤버십</p>
              <p>영화 예매 무료</p>
            </>
          }
          description="매월 1회 제공"
        />

        {/* 5. 멤버십 포인트 — labelText + Main(포인트 잔액, 버튼 없음) */}
        <CardContents
          titleArea={{
            type: "labelText",
            title: "멤버십 포인트",
            description: "사용 가능한 포인트예요",
          }}
          contentsArea={
            <Main
              totalAmount="12,500"
              totalUnit="P"
              rows={[
                { label: "이번 달 적립", amount: "1,200", unit: "P" },
                {
                  label: "소멸 예정",
                  amount: "-500",
                  unit: "P",
                  negative: true,
                },
              ]}
            />
          }
        />

        {/* 6. 인기 메뉴 — 혜택 관련 칩 */}
        <CardContents
          titleArea={{
            type: "labelIcon",
            title: "인기 메뉴",
            titleIcon: false,
            description: "혜택 많은 서비스",
          }}
          contentsArea={
            <ChipGroup
              chips={[
                { label: "#멤버십 등급조회" },
                { label: "#제휴 할인" },
                { label: "#쿠폰함" },
                { label: "#이벤트 응모" },
              ]}
            />
          }
        />

        {/* 7. 무엇을 도와드릴까요? — labelTextBtn(더보기) + BannerGroup (유지) */}
        <CardContents
          titleArea={{
            type: "labelTextBtn",
            title: "무엇을 도와드릴까요?",
            buttonLabel: "더보기",
          }}
          contentsArea={
            <BannerGroup
              banners={[
                {
                  title: "고장진단케어",
                  description: "인터넷, tv, 인터넷 전화에 문제가 있나요?",
                },
                {
                  title: "고장진단케어",
                  description: "인터넷, tv, 인터넷 전화에 문제가 있나요?",
                },
                {
                  title: "고장진단케어",
                  description: "인터넷, tv, 인터넷 전화에 문제가 있나요?",
                },
              ]}
            />
          }
        />

        {/* 8. KT의 이런 상품 어떠세요? — labelText + ListTextGroup (유지) */}
        <CardContents
          titleArea={{ type: "labelText", title: "KT의 이런 상품 어떠세요?" }}
          contentsArea={
            <ListTextGroup
              items={[
                {
                  icon: <Mobile size="xsmall" />,
                  text: "모바일 추천 상품보기",
                },
                { icon: <Desktop size="xsmall" />, text: "TV 추천 상품보기" },
              ]}
            />
          }
        />
      </div>

      {/* 고정 하단 — BottomNavigation + HomeIndicator, "혜택" 탭 활성 */}
      <BottomCombi
        className="shrink-0"
        items={BOTTOM_NAV_ITEMS}
        activeIndex={1}
      />
    </div>
  );
}
