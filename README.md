# Vibly · 바이블리

**An AI date planner for couples, built with React Native, Expo and TypeScript.**

Two people have picked lunch and a café. Then it starts raining. In Vibly, they can ask for an indoor activity between the two stops, review the revised itinerary, and save it to their shared calendar.

바이블리는 두 사람의 취향과 저장한 장소를 바탕으로 데이트 코스를 제안합니다. 비가 오면 오후 산책만 실내 활동으로 바꿔 달라고 요청하고, 마음에 드는 일정 하나 또는 하루 코스 전체를 둘만의 캘린더에 저장할 수 있습니다.

## Try the itinerary example

Run this from the repository root with Node.js 22.23.3. The example works offline without a login, API key or package installation.

```sh
node examples/itinerary.cjs
```

The [example](examples/itinerary.cjs) uses fictional places and a fixed response for the rainy-day change. It runs the [same conversion function](src/utils/datePlan.ts) as the mobile screen and checks the saved date, activity order and notes for both save modes.

| Time | Original plan | After the request |
| --- | --- | --- |
| 13:00 | Lunch at a noodle shop | Lunch at a noodle shop |
| 15:00 | Riverside walk | **Gallery visit** |
| 17:00 | Coffee | Coffee |

## Follow the mobile flow

1. **Find a place.** [Mood search](src/hooks/useMoodSearch.ts) handles a natural-language request. The [map](src/components/features/map/MapContainer.tsx) and [place cards](src/components/features/place/PlaceCard.tsx) let users explore the results.
2. **Plan together.** The [couple lounge](app/couple-lounge.tsx) brings plans and shared memories together. The [itinerary screen](app/couple/ai-analysis.tsx) requests a recommendation and renders each stop.
3. **Change one stop.** The client sends the selected index, feedback and current timeline through the [couple service](src/services/couple.service.ts). The screen displays the revised timeline for review before saving.
4. **Keep the plan.** The [plan form](app/couple/date-plan-form.tsx) and [saved plan card](src/components/features/couple/DatePlanCard.tsx) let the couple revisit their plans.

## Implementation

| Layer | Technology and code |
| --- | --- |
| Mobile UI | React Native 0.81, Expo SDK 54, [Expo Router](app/_layout.tsx) |
| State | [Zustand stores](src/stores) for partner, chat and place data |
| Network | [Axios client](src/services/api.ts) with session refresh and retry handling |
| Recommendations | The mobile client requests suggestions from a separate API. The server handles model calls and place lookup. |

This repository contains the mobile client and the offline example. Sign-in, live recommendations, chat and synchronization require a compatible backend. Backend code, account data, signing material and deployment settings are private.

이 저장소에는 모바일 클라이언트와 오프라인 예제가 들어 있습니다. 예제는 가상의 장소와 미리 준비한 응답을 사용합니다. 실제 로그인, AI 추천, 채팅과 일정 동기화에는 별도 서버가 필요합니다.

[Mobile development notes](LOCAL_SETUP.md)
