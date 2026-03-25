import { createApi, fakeBaseQuery } from "@reduxjs/toolkit/query/react";
import {
  mockApi,
  type AchievementsData,
  type AuthSession,
  type CalendarMonthData,
  type ChatChannel,
  type ChatData,
  type DashboardData,
  type LandingContent,
  type LeaderboardPageData,
  type LoginRequest,
  type PaymentsData,
  type ProgressPageData,
  type PublicGroup,
  type QuranPageData,
  type SaveSettingsPayload,
  type SessionResponseStatus,
  type SessionsData,
  type SettingsData,
  type SignUpRequest,
} from "@/lib/mock-api";

type ApiError = {
  status: number;
  data: {
    message: string;
  };
};

function normalizeError(error: unknown): ApiError {
  if (
    error &&
    typeof error === "object" &&
    "status" in error &&
    "message" in error
  ) {
    return {
      status: Number((error as { status: number }).status) || 500,
      data: {
        message: String((error as { message: string }).message),
      },
    };
  }

  return {
    status: 500,
    data: {
      message: "حدث خطأ غير متوقع",
    },
  };
}

export const appApi = createApi({
  reducerPath: "appApi",
  baseQuery: fakeBaseQuery<ApiError>(),
  tagTypes: [
    "Auth",
    "Landing",
    "Groups",
    "Dashboard",
    "Progress",
    "Quran",
    "Sessions",
    "Calendar",
    "Chat",
    "Leaderboard",
    "Achievements",
    "Payments",
    "Settings",
  ],
  endpoints: (builder) => ({
    getLandingContent: builder.query<LandingContent, void>({
      async queryFn() {
        try {
          return { data: await mockApi.getLandingContent() };
        } catch (error) {
          return { error: normalizeError(error) };
        }
      },
      providesTags: ["Landing"],
    }),
    getPublicGroups: builder.query<PublicGroup[], void>({
      async queryFn() {
        try {
          return { data: await mockApi.getPublicGroups() };
        } catch (error) {
          return { error: normalizeError(error) };
        }
      },
      providesTags: ["Groups"],
    }),
    login: builder.mutation<AuthSession, LoginRequest>({
      async queryFn(payload) {
        try {
          return { data: await mockApi.login(payload) };
        } catch (error) {
          return { error: normalizeError(error) };
        }
      },
      invalidatesTags: ["Auth"],
    }),
    signUp: builder.mutation<AuthSession, SignUpRequest>({
      async queryFn(payload) {
        try {
          return { data: await mockApi.signUp(payload) };
        } catch (error) {
          return { error: normalizeError(error) };
        }
      },
      invalidatesTags: ["Auth", "Groups", "Leaderboard"],
    }),
    logout: builder.mutation<{ ok: true }, void>({
      async queryFn() {
        try {
          return { data: await mockApi.logout() };
        } catch (error) {
          return { error: normalizeError(error) };
        }
      },
      invalidatesTags: [
        "Auth",
        "Dashboard",
        "Progress",
        "Quran",
        "Sessions",
        "Calendar",
        "Chat",
        "Leaderboard",
        "Achievements",
        "Payments",
        "Settings",
      ],
    }),
    getDashboard: builder.query<DashboardData, void>({
      async queryFn() {
        try {
          return { data: await mockApi.getDashboard() };
        } catch (error) {
          return { error: normalizeError(error) };
        }
      },
      providesTags: ["Dashboard"],
    }),
    getProgress: builder.query<ProgressPageData, void>({
      async queryFn() {
        try {
          return { data: await mockApi.getProgress() };
        } catch (error) {
          return { error: normalizeError(error) };
        }
      },
      providesTags: ["Progress"],
    }),
    getQuran: builder.query<QuranPageData, void>({
      async queryFn() {
        try {
          return { data: await mockApi.getQuran() };
        } catch (error) {
          return { error: normalizeError(error) };
        }
      },
      providesTags: ["Quran"],
    }),
    getSessions: builder.query<SessionsData, void>({
      async queryFn() {
        try {
          return { data: await mockApi.getSessions() };
        } catch (error) {
          return { error: normalizeError(error) };
        }
      },
      providesTags: ["Sessions"],
    }),
    respondToSession: builder.mutation<
      { status: SessionResponseStatus },
      { status: SessionResponseStatus; eventId?: number }
    >({
      async queryFn(payload) {
        try {
          return {
            data: await mockApi.respondToSession(payload.status, payload.eventId),
          };
        } catch (error) {
          return { error: normalizeError(error) };
        }
      },
      invalidatesTags: ["Dashboard", "Sessions", "Calendar"],
    }),
    getCalendar: builder.query<CalendarMonthData, { month: number; year: number }>({
      async queryFn({ month, year }) {
        try {
          return { data: await mockApi.getCalendar(month, year) };
        } catch (error) {
          return { error: normalizeError(error) };
        }
      },
      providesTags: ["Calendar"],
    }),
    getChat: builder.query<ChatData, void>({
      async queryFn() {
        try {
          return { data: await mockApi.getChat() };
        } catch (error) {
          return { error: normalizeError(error) };
        }
      },
      providesTags: ["Chat"],
    }),
    sendMessage: builder.mutation<{ ok: true }, { channel: ChatChannel; text: string }>({
      async queryFn(payload) {
        try {
          return { data: await mockApi.sendMessage(payload.channel, payload.text) };
        } catch (error) {
          return { error: normalizeError(error) };
        }
      },
      invalidatesTags: ["Chat"],
    }),
    getLeaderboard: builder.query<LeaderboardPageData, void>({
      async queryFn() {
        try {
          return { data: await mockApi.getLeaderboard() };
        } catch (error) {
          return { error: normalizeError(error) };
        }
      },
      providesTags: ["Leaderboard"],
    }),
    getAchievements: builder.query<AchievementsData, void>({
      async queryFn() {
        try {
          return { data: await mockApi.getAchievements() };
        } catch (error) {
          return { error: normalizeError(error) };
        }
      },
      providesTags: ["Achievements"],
    }),
    getPayments: builder.query<PaymentsData, void>({
      async queryFn() {
        try {
          return { data: await mockApi.getPayments() };
        } catch (error) {
          return { error: normalizeError(error) };
        }
      },
      providesTags: ["Payments"],
    }),
    purchasePlan: builder.mutation<{ selectedPlan: string }, string>({
      async queryFn(planId) {
        try {
          return { data: await mockApi.purchasePlan(planId) };
        } catch (error) {
          return { error: normalizeError(error) };
        }
      },
      invalidatesTags: ["Payments"],
    }),
    purchaseSessionPackage: builder.mutation<{ ok: true }, number>({
      async queryFn(sessions) {
        try {
          return { data: await mockApi.purchaseSessionPackage(sessions) };
        } catch (error) {
          return { error: normalizeError(error) };
        }
      },
      invalidatesTags: ["Payments"],
    }),
    submitDonation: builder.mutation<{ amount: number }, number>({
      async queryFn(amount) {
        try {
          return { data: await mockApi.submitDonation(amount) };
        } catch (error) {
          return { error: normalizeError(error) };
        }
      },
      invalidatesTags: ["Payments"],
    }),
    getSettings: builder.query<SettingsData, void>({
      async queryFn() {
        try {
          return { data: await mockApi.getSettings() };
        } catch (error) {
          return { error: normalizeError(error) };
        }
      },
      providesTags: ["Settings"],
    }),
    saveSettings: builder.mutation<SettingsData, SaveSettingsPayload>({
      async queryFn(payload) {
        try {
          return { data: await mockApi.saveSettings(payload) };
        } catch (error) {
          return { error: normalizeError(error) };
        }
      },
      invalidatesTags: ["Settings", "Dashboard", "Leaderboard", "Auth"],
    }),
  }),
});

export const {
  useGetAchievementsQuery,
  useGetCalendarQuery,
  useGetChatQuery,
  useGetDashboardQuery,
  useGetLandingContentQuery,
  useGetLeaderboardQuery,
  useGetPaymentsQuery,
  useGetProgressQuery,
  useGetPublicGroupsQuery,
  useGetQuranQuery,
  useGetSessionsQuery,
  useGetSettingsQuery,
  useLoginMutation,
  useLogoutMutation,
  usePurchasePlanMutation,
  usePurchaseSessionPackageMutation,
  useRespondToSessionMutation,
  useSaveSettingsMutation,
  useSendMessageMutation,
  useSignUpMutation,
  useSubmitDonationMutation,
} = appApi;
